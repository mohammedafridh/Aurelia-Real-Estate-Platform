"use client";

import React from "react";
import { Plus, MessageSquare, ShieldCheck, X, Trash2 } from "lucide-react";
import type { Conversation } from "@/types/chat";

interface ChatSidebarProps {
  conversations: Conversation[];
  activeConversationId: string | null;
  onSelectConversation: (id: string) => void;
  onNewChat: () => void;
  onDeleteConversation: (id: string) => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

export default function ChatSidebar({
  conversations,
  activeConversationId,
  onSelectConversation,
  onNewChat,
  onDeleteConversation,
  mobileOpen,
  onCloseMobile,
}: ChatSidebarProps) {
  const renderList = (isMobile: boolean) => (
    <ul className="flex flex-col gap-1">
      {conversations.map((conv) => {
        const isActive = conv.id === activeConversationId;
        return (
          <li key={conv.id} className="group relative flex items-center">
            <button
              type="button"
              onClick={() => {
                onSelectConversation(conv.id);
                if (isMobile) onCloseMobile();
              }}
              className={`w-full text-left px-3 py-2.5 pr-9 rounded flex items-center gap-2.5 text-sm transition-colors duration-150 ${
                isActive
                  ? "bg-surface border border-border-soft text-primary font-medium"
                  : "text-text-charcoal hover:bg-surface border border-transparent"
              }`}
            >
              <MessageSquare
                className={`w-4 h-4 shrink-0 ${
                  isActive ? "text-accent-dark" : "text-text-subtle"
                }`}
              />
              <span className="truncate">{conv.title}</span>
            </button>
            {conversations.length > 1 && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onDeleteConversation(conv.id);
                }}
                aria-label={`Remove conversation ${conv.title}`}
                title="Remove conversation"
                className="absolute right-2 p-1 rounded text-text-muted opacity-0 group-hover:opacity-100 focus:opacity-100 hover:text-error hover:bg-surface-ivory transition-opacity"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            )}
          </li>
        );
      })}
    </ul>
  );

  return (
    <>
      {/* Desktop & Tablet Sidebar */}
      <aside className="hidden lg:flex lg:col-span-3 bg-surface-ivory border-r border-border-soft p-5 flex-col gap-6">
        <button
          type="button"
          onClick={onNewChat}
          className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded bg-primary text-on-primary text-sm font-medium hover:bg-primary-hover transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          <Plus className="w-4 h-4" aria-hidden="true" />
          <span>New Chat</span>
        </button>

        <div className="flex flex-col gap-2 overflow-y-auto aurelia-scroll pr-0.5">
          <h2 className="text-xs font-semibold tracking-[0.8px] uppercase text-text-subtle px-2">
            Recent Conversations
          </h2>
          {renderList(false)}
        </div>

        <div className="mt-auto pt-4 border-t border-border-soft flex items-start gap-2.5 px-1">
          <ShieldCheck className="w-4 h-4 text-accent-dark shrink-0 mt-0.5" />
          <p className="text-xs leading-relaxed text-text-subtle text-pretty">
            Grounded in UAE real estate frameworks and official guidelines.
          </p>
        </div>
      </aside>

      {/* Mobile Conversation History Drawer */}
      {mobileOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Conversation history"
          className="fixed inset-0 z-50 lg:hidden"
        >
          <div
            onClick={onCloseMobile}
            className="fixed inset-0 bg-primary-deep/60"
          />
          <aside className="fixed top-0 left-0 bottom-0 w-80 max-w-full bg-surface-ivory border-r border-border-soft p-5 pb-24 flex flex-col gap-6 overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-border-soft">
              <span className="text-xs font-semibold tracking-[0.8px] uppercase text-primary">
                Recent Conversations
              </span>
              <button
                type="button"
                onClick={onCloseMobile}
                aria-label="Close history drawer"
                className="w-8 h-8 rounded-full border border-border-soft bg-surface flex items-center justify-center text-primary"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                onNewChat();
                onCloseMobile();
              }}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded bg-primary text-on-primary text-sm font-medium hover:bg-primary-hover transition-colors"
            >
              <Plus className="w-4 h-4" />
              <span>New Chat</span>
            </button>

            {renderList(true)}

            <div className="mt-auto pt-4 border-t border-border-soft flex items-start gap-2.5 px-1">
              <ShieldCheck className="w-4 h-4 text-accent-dark shrink-0 mt-0.5" />
              <p className="text-xs leading-relaxed text-text-subtle text-pretty">
                Grounded in UAE real estate frameworks and official guidelines.
              </p>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
