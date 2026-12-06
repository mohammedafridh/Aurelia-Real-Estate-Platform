"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import { Sparkles, PanelLeft, SquarePen } from "lucide-react";
import { motion } from "motion/react";
import type {
  Conversation,
  ChatMessage,
  FeedbackValue,
  WorkspaceViewState,
} from "@/types/chat";
import {
  SUGGESTED_QUESTIONS,
  sendAskAiMessage,
} from "@/lib/ask-ai-service";
import ChatSidebar from "./ChatSidebar";
import WelcomeState from "./WelcomeState";
import MessageBubble from "./MessageBubble";
import ThinkingBubble from "./ThinkingBubble";
import ChatComposer from "./ChatComposer";

const STORAGE_KEY = "aurelia_ask_ai_conversations_v1";

function createMessageId(prefix: string): string {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

function deriveConversationTitle(question: string): string {
  const cleaned = question.trim().replace(/[?!.]+$/, "");
  if (cleaned.length <= 44) return cleaned;
  return `${cleaned.slice(0, 42).trimEnd()}...`;
}

interface AskAiWorkspaceProps {
  initialQuery?: string;
}

const INITIAL_QUERY_CONV_ID = "conv-initial-query";

export default function AskAiWorkspace({ initialQuery }: AskAiWorkspaceProps) {
  const trimmedInitialQuery = initialQuery?.trim() || "";
  const startingConvId = trimmedInitialQuery
    ? INITIAL_QUERY_CONV_ID
    : "conv-purchase-costs";

  const [conversations, setConversations] = useState<Conversation[]>(() => {
    if (trimmedInitialQuery) {
      return [
        {
          id: INITIAL_QUERY_CONV_ID,
          title: deriveConversationTitle(trimmedInitialQuery),
          updatedAt: "2026-12-04T16:30:00Z",
          messages: [
            {
              id: "user-initial-query",
              role: "user",
              content: trimmedInitialQuery,
              createdAt: "2026-12-04T16:30:00Z",
            },
          ],
        },
      ];
    }
    return [];
  });

  const [activeConversationId, setActiveConversationId] =
    useState<string>(startingConvId);
  const [viewState, setViewState] = useState<WorkspaceViewState>("active");
  const [inputValue, setInputValue] = useState("");
  const [isGenerating, setIsGenerating] = useState<boolean>(
    Boolean(trimmedInitialQuery)
  );
  const [pendingQuestion, setPendingQuestion] = useState<string | null>(
    trimmedInitialQuery || null
  );
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);

  const hydratedRef = useRef(false);
  const chatScrollRef = useRef<HTMLDivElement | null>(null);
  const initialFetchStartedRef = useRef(false);

  // Restore saved conversations after hydration (via rAF callback so React Compiler / hooks lint stays clean)
  useEffect(() => {
    const frameId = window.requestAnimationFrame(() => {
      try {
        const saved = window.localStorage.getItem(STORAGE_KEY);
        if (saved && !trimmedInitialQuery) {
          const parsed = JSON.parse(saved) as Conversation[];
          if (Array.isArray(parsed) && parsed.length > 0) {
            setConversations(parsed);
            setActiveConversationId(parsed[parsed.length - 1].id);
          }
        }
      } catch {
        // Ignore malformed localStorage
      } finally {
        hydratedRef.current = true;
      }
    });

    return () => window.cancelAnimationFrame(frameId);
  }, [trimmedInitialQuery]);

  // Persist conversations on update
  useEffect(() => {
    if (!hydratedRef.current) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(conversations));
    } catch {
      // Ignore storage quota errors
    }
  }, [conversations]);

  // Execute initialQuery if launched from a companion page (?q=...)
  useEffect(() => {
    if (!trimmedInitialQuery || initialFetchStartedRef.current) return;
    initialFetchStartedRef.current = true;

    const targetConvId = INITIAL_QUERY_CONV_ID;

    (async () => {
      try {
        const result = await sendAskAiMessage({
          question: trimmedInitialQuery,
          history: [],
        });

        const assistantMsg: ChatMessage = {
          id: createMessageId("ai"),
          role: "assistant",
          content: result.answer,
          sources: result.sources,
          note: result.note,
          createdAt: new Date().toISOString(),
          feedback: null,
        };

        setConversations((prev) =>
          prev.map((c) =>
            c.id === targetConvId
              ? {
                ...c,
                updatedAt: assistantMsg.createdAt,
                messages: [...c.messages, assistantMsg],
              }
              : c
          )
        );
      } catch (err) {
        const errorText =
          err instanceof Error
            ? err.message
            : "Unable to connect to AURELIA Intelligence. Please try again.";
        const errorMsg: ChatMessage = {
          id: createMessageId("err"),
          role: "assistant",
          content: errorText,
          createdAt: new Date().toISOString(),
          isError: true,
        };
        setConversations((prev) =>
          prev.map((c) =>
            c.id === targetConvId
              ? { ...c, messages: [...c.messages, errorMsg] }
              : c
          )
        );
      } finally {
        setIsGenerating(false);
        setPendingQuestion(null);
      }
    })();
  }, [trimmedInitialQuery]);

  const activeConversation =
    conversations.find((c) => c.id === activeConversationId) ?? conversations[0];

  const scrollToBottom = useCallback(() => {
    if (!chatScrollRef.current) return;
    chatScrollRef.current.scrollTo({
      top: chatScrollRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, []);

  useEffect(() => {
    if (viewState === "active" || isGenerating) {
      scrollToBottom();
    }
  }, [activeConversation?.messages.length, isGenerating, viewState, scrollToBottom]);

  const submitQuestion = useCallback(
    async (rawQuestion: string, options?: { startFresh?: boolean }) => {
      const question = rawQuestion.trim();
      if (!question || isGenerating) return;

      const nowIso = new Date().toISOString();
      const userMsg: ChatMessage = {
        id: createMessageId("user"),
        role: "user",
        content: question,
        createdAt: nowIso,
      };

      let targetConvId = activeConversationId;
      let priorHistory: Array<{ role: "user" | "assistant"; content: string }> =
        [];

      const shouldCreateNew =
        options?.startFresh || viewState === "welcome" || !activeConversation;

      if (shouldCreateNew) {
        const newId = createMessageId("conv");
        const newConv: Conversation = {
          id: newId,
          title: deriveConversationTitle(question),
          updatedAt: nowIso,
          messages: [userMsg],
        };
        targetConvId = newId;
        setConversations((prev) => [...prev, newConv]);
        setActiveConversationId(newId);
      } else {
        priorHistory = activeConversation.messages
          .filter((m) => !m.isError)
          .map((m) => ({ role: m.role, content: m.content }));

        setConversations((prev) =>
          prev.map((c) =>
            c.id === targetConvId
              ? {
                ...c,
                title:
                  c.messages.length === 0
                    ? deriveConversationTitle(question)
                    : c.title,
                updatedAt: nowIso,
                messages: [...c.messages, userMsg],
              }
              : c
          )
        );
      }

      setInputValue("");
      setPendingQuestion(question);
      setIsGenerating(true);
      setViewState("active");

      try {
        const result = await sendAskAiMessage({
          question,
          history: priorHistory,
        });

        const assistantMsg: ChatMessage = {
          id: createMessageId("ai"),
          role: "assistant",
          content: result.answer,
          sources: result.sources,
          note: result.note,
          createdAt: new Date().toISOString(),
          feedback: null,
        };

        setConversations((prev) =>
          prev.map((c) =>
            c.id === targetConvId
              ? {
                ...c,
                updatedAt: assistantMsg.createdAt,
                messages: [...c.messages, assistantMsg],
              }
              : c
          )
        );
      } catch (err) {
        const errorText =
          err instanceof Error
            ? err.message
            : "Unable to connect to AURELIA Intelligence. Please try again.";
        const errorMsg: ChatMessage = {
          id: createMessageId("err"),
          role: "assistant",
          content: errorText,
          createdAt: new Date().toISOString(),
          isError: true,
        };
        setConversations((prev) =>
          prev.map((c) =>
            c.id === targetConvId
              ? { ...c, messages: [...c.messages, errorMsg] }
              : c
          )
        );
      } finally {
        setIsGenerating(false);
        setPendingQuestion(null);
      }
    },
    [activeConversation, activeConversationId, isGenerating, viewState]
  );

  const handleNewChat = () => {
    if (isGenerating) return;
    setViewState("welcome");
    setInputValue("");
  };

  const handleSelectConversation = (id: string) => {
    if (isGenerating) return;
    setActiveConversationId(id);
    setViewState("active");
  };

  const handleDeleteConversation = (id: string) => {
    if (isGenerating) return;
    setConversations((prev) => {
      const filtered = prev.filter((c) => c.id !== id);
      if (filtered.length === 0) return [];
      if (id === activeConversationId) {
        setActiveConversationId(filtered[filtered.length - 1].id);
      }
      return filtered;
    });
  };

  const handleRegenerateForMessage = async (assistantMessageId: string) => {
    if (isGenerating || !activeConversation) return;
    const msgIndex = activeConversation.messages.findIndex(
      (m) => m.id === assistantMessageId
    );
    if (msgIndex <= 0) return;

    let userIndex = msgIndex - 1;
    while (userIndex >= 0 && activeConversation.messages[userIndex].role !== "user") {
      userIndex -= 1;
    }
    if (userIndex < 0) return;

    const targetQuestion = activeConversation.messages[userIndex].content;
    const priorHistory = activeConversation.messages
      .slice(0, userIndex)
      .filter((m) => !m.isError)
      .map((m) => ({ role: m.role, content: m.content }));

    const targetConvId = activeConversation.id;

    setConversations((prev) =>
      prev.map((c) =>
        c.id === targetConvId
          ? { ...c, messages: c.messages.slice(0, userIndex + 1) }
          : c
      )
    );

    setIsGenerating(true);
    setPendingQuestion(targetQuestion);

    try {
      const result = await sendAskAiMessage({
        question: targetQuestion,
        history: priorHistory,
      });

      const regenerated: ChatMessage = {
        id: createMessageId("ai"),
        role: "assistant",
        content: result.answer,
        sources: result.sources,
        note: result.note,
        createdAt: new Date().toISOString(),
        feedback: null,
      };

      setConversations((prev) =>
        prev.map((c) =>
          c.id === targetConvId
            ? {
              ...c,
              updatedAt: regenerated.createdAt,
              messages: [...c.messages, regenerated],
            }
            : c
        )
      );
    } catch (err) {
      const errorText =
        err instanceof Error
          ? err.message
          : "Unable to regenerate response. Please try again.";
      const errorMsg: ChatMessage = {
        id: createMessageId("err"),
        role: "assistant",
        content: errorText,
        createdAt: new Date().toISOString(),
        isError: true,
      };
      setConversations((prev) =>
        prev.map((c) =>
          c.id === targetConvId
            ? { ...c, messages: [...c.messages, errorMsg] }
            : c
        )
      );
    } finally {
      setIsGenerating(false);
      setPendingQuestion(null);
    }
  };

  const handleFeedback = (messageId: string, value: FeedbackValue) => {
    if (!activeConversation) return;
    setConversations((prev) =>
      prev.map((c) =>
        c.id === activeConversation.id
          ? {
            ...c,
            messages: c.messages.map((m) =>
              m.id === messageId ? { ...m, feedback: value } : m
            ),
          }
          : c
      )
    );
  };

  const headerTitle =
    viewState === "welcome"
      ? "New Conversation"
      : activeConversation?.title ?? "Property Purchase Costs";

  const lastUserMessage = activeConversation?.messages
    .filter((m) => m.role === "user")
    .at(-1)?.content;

  return (
    <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-10 flex flex-col gap-6">
      <section className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="flex flex-col gap-2 max-w-3xl">
          <div className="inline-flex items-center gap-2">
            <span className="w-6 h-6 rounded bg-primary text-accent flex items-center justify-center">
              <Sparkles className="w-3.5 h-3.5" />
            </span>
            <span className="text-xs leading-4 tracking-[0.8px] font-semibold uppercase text-accent-dark">
              AURELIA INTELLIGENCE
            </span>
          </div>
          <h1 className="font-headline text-[28px] leading-[34px] md:text-[40px] md:leading-[48px] tracking-[-0.3px] font-semibold text-primary text-balance">
            Your Intelligent Guide to UAE Real Estate
          </h1>
          <p className="text-sm leading-[22px] text-text-subtle text-pretty max-w-2xl">
            From understanding property ownership to exploring investment opportunities, get clear answers to your UAE real estate questions.
          </p>
        </div>

        {/* View State Switcher */}
        <div
          role="tablist"
          aria-label="Workspace view state"
          className="inline-flex p-1 rounded bg-surface border border-border-soft self-start md:self-auto shrink-0"
        >
          {(
            [
              { id: "active", label: "Conversation" },
              { id: "welcome", label: "Welcome" },
              { id: "thinking", label: "Thinking" },
            ] as const
          ).map((tab) => {
            const isSelected =
              isGenerating ? tab.id === "thinking" : viewState === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                disabled={isGenerating}
                onClick={() => setViewState(tab.id)}
                className={`px-3 py-1.5 rounded-sm text-xs leading-4 tracking-[0.5px] font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 ${isSelected
                    ? "bg-primary text-on-primary"
                    : "text-text-charcoal hover:text-primary"
                  }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </section>

      {/* B. Main AI Assistant Workspace */}
      <motion.section
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
        aria-label="AURELIA AI Chat Workspace"
        className="bg-surface border border-border-soft rounded-lg overflow-hidden workspace-shadow grid grid-cols-1 lg:grid-cols-12 min-h-[680px]"
      >
        {/* Left Conversation History Sidebar + Mobile Drawer */}
        <ChatSidebar
          conversations={conversations}
          activeConversationId={
            viewState === "welcome" ? null : activeConversation?.id ?? null
          }
          onSelectConversation={handleSelectConversation}
          onNewChat={handleNewChat}
          onDeleteConversation={handleDeleteConversation}
          mobileOpen={mobileDrawerOpen}
          onCloseMobile={() => setMobileDrawerOpen(false)}
        />

        {/* Right Chat Conversation Area */}
        <div className="lg:col-span-9 flex flex-col bg-surface min-h-[680px] max-h-[780px]">
          {/* Chat Header */}
          <header className="px-5 sm:px-6 py-4 border-b border-border-soft flex items-center justify-between gap-4 bg-surface shrink-0">
            <div className="flex items-center gap-3.5 min-w-0">
              <button
                type="button"
                onClick={() => setMobileDrawerOpen(true)}
                aria-label="Open conversation history"
                className="lg:hidden w-9 h-9 rounded border border-border-soft flex items-center justify-center text-primary hover:bg-surface-ivory shrink-0 transition-colors"
              >
                <PanelLeft className="w-4 h-4" />
              </button>

              <div className="w-10 h-10 rounded-full bg-primary text-accent flex items-center justify-center shrink-0">
                <Sparkles className="w-5 h-5" />
              </div>

              <div className="flex flex-col min-w-0">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="text-base sm:text-lg leading-[26px] font-semibold text-primary whitespace-nowrap shrink-0">
                    AURELIA AI
                  </span>
                  <span className="hidden sm:inline text-border-strong" aria-hidden="true">
                    &bull;
                  </span>
                  <span className="hidden sm:inline text-sm text-text-subtle truncate">
                    {headerTitle}
                  </span>
                </div>
                <span className="text-xs sm:text-sm text-text-subtle truncate">
                  Your UAE Real Estate Assistant
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleNewChat}
              disabled={isGenerating}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded border border-border-soft bg-surface text-primary hover:border-primary text-sm font-medium transition-colors duration-150 shrink-0 whitespace-nowrap disabled:opacity-50"
            >
              <SquarePen className="w-4 h-4" />
              <span className="hidden sm:inline">New Chat</span>
            </button>
          </header>

          {/* Scrollable Chat Body */}
          <div
            ref={chatScrollRef}
            className="flex-1 p-5 sm:p-8 overflow-y-auto aurelia-scroll flex flex-col gap-6"
          >
            {viewState === "welcome" && !isGenerating && (
              <WelcomeState
                questions={SUGGESTED_QUESTIONS}
                onSelectQuestion={(q) => submitQuestion(q, { startFresh: true })}
                disabled={isGenerating}
              />
            )}

            {viewState === "thinking" && !isGenerating && (
              <div className="max-w-3xl mx-auto w-full flex flex-col gap-6">
                <div className="flex justify-end">
                  <div className="bg-primary text-on-primary rounded-lg rounded-tr-sm px-5 py-3.5 max-w-xl">
                    <p className="text-sm leading-[22px]">
                      {pendingQuestion ||
                        lastUserMessage ||
                        "What are the additional costs when buying a property in Dubai?"}
                    </p>
                  </div>
                </div>
                <ThinkingBubble />
              </div>
            )}

            {viewState === "active" && activeConversation && (
              <div className="max-w-3xl mx-auto w-full flex flex-col gap-6">
                {activeConversation.messages.map((msg, idx) => {
                  const isLatestAssistant =
                    msg.role === "assistant" &&
                    idx === activeConversation.messages.length - 1;
                  return (
                    <MessageBubble
                      key={msg.id}
                      message={msg}
                      isLatestAssistant={isLatestAssistant}
                      isGenerating={isGenerating}
                      onRegenerate={
                        msg.role === "assistant" && !msg.isError
                          ? () => handleRegenerateForMessage(msg.id)
                          : undefined
                      }
                      onRetryError={
                        msg.isError
                          ? () => handleRegenerateForMessage(msg.id)
                          : undefined
                      }
                      onFeedback={handleFeedback}
                    />
                  );
                })}

                {isGenerating && <ThinkingBubble />}
              </div>
            )}
          </div>

          {/* Fixed Chat Message Composer */}
          <ChatComposer
            value={inputValue}
            onChange={setInputValue}
            onSubmit={() => submitQuestion(inputValue)}
            disabled={isGenerating}
          />
        </div>
      </motion.section>
    </main>
  );
}
