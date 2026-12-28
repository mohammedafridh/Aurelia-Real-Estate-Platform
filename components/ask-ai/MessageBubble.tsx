"use client";

import React, { useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import {
  Sparkles,
  Check,
  Copy,
  RotateCw,
  ThumbsUp,
  ThumbsDown,
  BookOpen,
  ChevronDown,
  Landmark,
  Shield,
  ExternalLink,
  AlertCircle,
} from "lucide-react";
import type { ChatMessage, FeedbackValue } from "@/types/chat";

interface MessageBubbleProps {
  message: ChatMessage;
  isLatestAssistant?: boolean;
  isGenerating?: boolean;
  onRegenerate?: () => void;
  onFeedback?: (messageId: string, value: FeedbackValue) => void;
  onRetryError?: () => void;
}

export default function MessageBubble({
  message,
  isLatestAssistant = false,
  isGenerating = false,
  onRegenerate,
  onFeedback,
  onRetryError,
}: MessageBubbleProps) {
  const [copied, setCopied] = useState(false);
  const [sourcesOpen, setSourcesOpen] = useState(false);

  if (message.role === "user") {
    return (
      <div className="flex justify-end">
        <div className="bg-primary text-on-primary rounded-lg rounded-tr-sm px-5 py-3.5 max-w-xl">
          <p className="text-sm leading-[22px] whitespace-pre-wrap break-words">
            {message.content}
          </p>
        </div>
      </div>
    );
  }

  const handleCopy = async () => {
    const fullText = message.note
      ? `${message.content}\n\nNote: ${message.note}`
      : message.content;
    try {
      await navigator.clipboard.writeText(fullText);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Fallback copy method if clipboard API is restricted
      const textarea = document.createElement("textarea");
      textarea.value = fullText;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };

  const sources = message.sources && message.sources.length > 0
    ? message.sources
    : [
        {
          title: "Dubai Land Department",
          url: "https://dubailand.gov.ae/en/",
          category: "official" as const,
        },
        {
          title: "UAE Government",
          url: "https://u.ae/en/information-and-services/housing",
          category: "official" as const,
        },
      ];

  return (
    <div className="flex items-start gap-3.5">
      <div className="w-9 h-9 rounded-full bg-surface-ivory border border-border-soft text-accent-dark flex items-center justify-center shrink-0 mt-0.5">
        <Sparkles className="w-4 h-4" />
      </div>

      <div className="flex-1 min-w-0 bg-surface-ivory border border-border-soft rounded-lg rounded-tl-sm p-5 sm:p-6 flex flex-col gap-4">
        {message.isError ? (
          <div className="flex flex-col gap-3">
            <div className="flex items-start gap-2.5 text-error">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <p className="text-sm leading-[22px]">{message.content}</p>
            </div>
            {onRetryError && (
              <div>
                <button
                  type="button"
                  onClick={onRetryError}
                  disabled={isGenerating}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded bg-primary text-on-primary hover:bg-primary-hover text-xs font-medium transition-colors disabled:opacity-50"
                >
                  <RotateCw className="w-3.5 h-3.5" />
                  <span>Try Again</span>
                </button>
              </div>
            )}
          </div>
        ) : (
          <>
            {/* Structured Markdown Response */}
            <div className="text-sm leading-[22px] text-text-charcoal space-y-3.5">
              <ReactMarkdown
                remarkPlugins={[remarkGfm]}
                components={{
                  h1: ({ children }) => (
                    <h3 className="font-headline text-lg font-semibold text-primary pt-1">
                      {children}
                    </h3>
                  ),
                  h2: ({ children }) => (
                    <h3 className="font-headline text-base font-semibold text-primary pt-1">
                      {children}
                    </h3>
                  ),
                  h3: ({ children }) => (
                    <h4 className="font-semibold text-sm text-primary pt-1">
                      {children}
                    </h4>
                  ),
                  p: ({ children }) => (
                    <p className="text-sm leading-[22px] text-text-charcoal text-pretty">
                      {children}
                    </p>
                  ),
                  strong: ({ children }) => (
                    <strong className="font-semibold text-primary">{children}</strong>
                  ),
                  ul: ({ children }) => (
                    <ul className="flex flex-col gap-2 pl-1">{children}</ul>
                  ),
                  ol: ({ children }) => (
                    <ol className="list-decimal pl-5 flex flex-col gap-2 tabular-nums">
                      {children}
                    </ol>
                  ),
                  li: ({ children }) => (
                    <li className="flex items-start gap-2.5 text-sm leading-[22px] text-text-charcoal">
                      <Check className="w-4 h-4 text-accent-dark shrink-0 mt-1" />
                      <span className="flex-1 min-w-0">{children}</span>
                    </li>
                  ),
                  table: ({ children }) => (
                    <div className="overflow-x-auto rounded border border-border-soft bg-surface my-2">
                      <table className="w-full text-left border-collapse text-xs sm:text-sm tabular-nums">
                        {children}
                      </table>
                    </div>
                  ),
                  thead: ({ children }) => (
                    <thead className="bg-surface-muted/70 border-b border-border-soft text-primary font-semibold">
                      {children}
                    </thead>
                  ),
                  th: ({ children }) => (
                    <th className="px-3.5 py-2.5 font-semibold text-primary whitespace-nowrap">
                      {children}
                    </th>
                  ),
                  td: ({ children }) => (
                    <td className="px-3.5 py-2.5 border-t border-border-soft text-text-charcoal align-top">
                      {children}
                    </td>
                  ),
                  a: ({ href, children }) => (
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary underline decoration-accent underline-offset-2 hover:text-accent-dark transition-colors"
                    >
                      {children}
                    </a>
                  ),
                }}
              >
                {message.content}
              </ReactMarkdown>
            </div>

            {message.note && (
              <div className="p-3.5 rounded bg-surface border border-border-soft">
                <p className="text-sm leading-[22px] text-text-subtle text-pretty">
                  {message.note}
                </p>
              </div>
            )}

            {/* Response Action Bar */}
            <div className="pt-3 border-t border-border-soft flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={handleCopy}
                  aria-label="Copy response"
                  title="Copy response"
                  className="inline-flex items-center gap-1.5 p-2 rounded text-text-subtle hover:text-primary hover:bg-surface transition-colors duration-150"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-accent-dark" />
                      <span className="text-xs font-medium text-primary">Copied</span>
                    </>
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>

                {onRegenerate && (
                  <button
                    type="button"
                    onClick={onRegenerate}
                    disabled={isGenerating}
                    aria-label="Regenerate response"
                    title={
                      isLatestAssistant
                        ? "Regenerate response"
                        : "Regenerate latest response"
                    }
                    className="p-2 rounded text-text-subtle hover:text-primary hover:bg-surface transition-colors duration-150 disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    <RotateCw className="w-4 h-4" />
                  </button>
                )}

                <button
                  type="button"
                  onClick={() =>
                    onFeedback?.(
                      message.id,
                      message.feedback === "helpful" ? null : "helpful"
                    )
                  }
                  aria-label="Helpful"
                  aria-pressed={message.feedback === "helpful"}
                  title="Helpful"
                  className={`p-2 rounded transition-colors duration-150 ${
                    message.feedback === "helpful"
                      ? "bg-surface text-accent-dark border border-border-soft"
                      : "text-text-subtle hover:text-primary hover:bg-surface"
                  }`}
                >
                  <ThumbsUp className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() =>
                    onFeedback?.(
                      message.id,
                      message.feedback === "not_helpful" ? null : "not_helpful"
                    )
                  }
                  aria-label="Not helpful"
                  aria-pressed={message.feedback === "not_helpful"}
                  title="Not helpful"
                  className={`p-2 rounded transition-colors duration-150 ${
                    message.feedback === "not_helpful"
                      ? "bg-surface text-error border border-border-soft"
                      : "text-text-subtle hover:text-primary hover:bg-surface"
                  }`}
                >
                  <ThumbsDown className="w-4 h-4" />
                </button>
              </div>

              {/* <button
                type="button"
                onClick={() => setSourcesOpen((prev) => !prev)}
                aria-expanded={sourcesOpen}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded border border-border-soft bg-surface text-primary hover:border-primary text-xs font-semibold tracking-[0.4px] transition-colors duration-150"
              >
                <BookOpen className="w-3.5 h-3.5 text-accent-dark" />
                <span>Sources and References</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-150 ${
                    sourcesOpen ? "rotate-180" : ""
                  }`}
                />
              </button> */}
            </div>

            {/* Expandable Sources & References */}
            {/* {sourcesOpen && (
              <div className="pt-1 flex flex-wrap items-center gap-2">
                {sources.map((src, idx) => {
                  const IconComponent =
                    idx % 2 === 0 ? Landmark : Shield;
                  if (src.url) {
                    return (
                      <a
                        key={`${src.title}-${idx}`}
                        href={src.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-surface border border-border-soft hover:border-accent text-xs sm:text-sm text-primary transition-colors"
                      >
                        <IconComponent className="w-3.5 h-3.5 text-accent-dark shrink-0" />
                        <span className="truncate max-w-[220px]">{src.title}</span>
                        <ExternalLink className="w-3 h-3 text-text-muted shrink-0" />
                      </a>
                    );
                  }
                  return (
                    <span
                      key={`${src.title}-${idx}`}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-surface border border-border-soft text-xs sm:text-sm text-primary"
                    >
                      <IconComponent className="w-3.5 h-3.5 text-accent-dark shrink-0" />
                      <span>{src.title}</span>
                    </span>
                  );
                })}
              </div>
            )} */}
          </>
        )}
      </div>
    </div>
  );
}
