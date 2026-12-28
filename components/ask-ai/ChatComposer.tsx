"use client";

import React from "react";
import { Send } from "lucide-react";

interface ChatComposerProps {
  value: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
  disabled?: boolean;
}

export default function ChatComposer({
  value,
  onChange,
  onSubmit,
  disabled = false,
}: ChatComposerProps) {
  const canSend = value.trim().length > 0 && !disabled;

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSend) return;
    onSubmit();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      if (canSend) {
        onSubmit();
      }
    }
  };

  return (
    <div className="p-4 sm:p-5 border-t border-border-soft bg-surface">
      <form
        onSubmit={handleFormSubmit}
        className="max-w-3xl mx-auto flex flex-col gap-2.5"
      >
        <div className="border border-border-soft rounded-md bg-surface focus-within:border-primary focus-within:ring-1 focus-within:ring-primary transition-colors duration-150 p-3 flex flex-col gap-2">
          <label htmlFor="chat-input" className="sr-only">
            Ask about AURELIA properties
          </label>
          <textarea
            id="chat-input"
            rows={2}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onKeyDown={handleKeyDown}
            disabled={disabled}
            placeholder="Ask about our properties, prices or communities..."
            className="w-full resize-none border-0 bg-transparent p-0 text-on-surface text-sm leading-[22px] placeholder:text-text-subtle focus:ring-0 focus:outline-none disabled:opacity-60"
          />
          <div className="flex items-center justify-between gap-3 pt-1">
            <span className="text-xs text-text-subtle hidden sm:inline">
              Enter to send &bull; Shift + Enter for new line
            </span>
            <button
              type="submit"
              disabled={!canSend}
              aria-label="Send message"
              className="ml-auto inline-flex items-center justify-center gap-2 px-4 py-2 rounded bg-accent text-on-accent hover:bg-accent-tint text-sm font-medium transition-colors duration-150 disabled:opacity-45 disabled:cursor-not-allowed disabled:hover:bg-accent"
            >
              <span>Send</span>
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
        <p className="text-xs text-text-subtle text-center">
          AI answers can be wrong. Please confirm prices and availability with an advisor.
        </p>
      </form>
    </div>
  );
}
