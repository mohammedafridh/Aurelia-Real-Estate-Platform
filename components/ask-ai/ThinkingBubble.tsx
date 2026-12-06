"use client";

import React from "react";
import { Sparkles } from "lucide-react";

export default function ThinkingBubble() {
  return (
    <div className="flex items-center gap-3.5" role="status" aria-live="polite">
      <div className="w-9 h-9 rounded-full bg-surface-ivory border border-border-soft text-accent-dark flex items-center justify-center shrink-0">
        <Sparkles className="w-4 h-4" />
      </div>
      <div className="bg-surface-ivory border border-border-soft rounded-lg rounded-tl-sm px-5 py-3.5 inline-flex items-center gap-3">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="w-2 h-2 rounded-full bg-accent typing-dot-1" />
          <span className="w-2 h-2 rounded-full bg-accent typing-dot-2" />
          <span className="w-2 h-2 rounded-full bg-accent typing-dot-3" />
        </div>
        <span className="text-sm text-text-subtle">AURELIA AI is thinking...</span>
      </div>
    </div>
  );
}
