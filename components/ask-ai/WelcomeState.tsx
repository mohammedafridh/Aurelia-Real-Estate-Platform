"use client";

import React from "react";
import { Sparkles, Globe, Receipt, FileText, Compass } from "lucide-react";
import type { SuggestedQuestion } from "@/types/chat";

interface WelcomeStateProps {
  questions: SuggestedQuestion[];
  onSelectQuestion: (question: string) => void;
  disabled?: boolean;
}

function renderIcon(icon: SuggestedQuestion["icon"]) {
  switch (icon) {
    case "globe":
      return <Globe className="w-5 h-5 text-accent-dark shrink-0 mt-0.5" />;
    case "receipt":
      return <Receipt className="w-5 h-5 text-accent-dark shrink-0 mt-0.5" />;
    case "file-text":
      return <FileText className="w-5 h-5 text-accent-dark shrink-0 mt-0.5" />;
    case "compass":
      return <Compass className="w-5 h-5 text-accent-dark shrink-0 mt-0.5" />;
  }
}

export default function WelcomeState({
  questions,
  onSelectQuestion,
  disabled = false,
}: WelcomeStateProps) {
  return (
    <div className="my-auto max-w-2xl mx-auto w-full flex flex-col items-center text-center gap-8 py-6">
      <div className="flex flex-col items-center gap-3">
        <div className="w-12 h-12 rounded-full bg-surface-ivory border border-border-soft flex items-center justify-center text-accent-dark">
          <Sparkles className="w-6 h-6" />
        </div>
        <h2 className="font-headline text-[28px] leading-[36px] tracking-[-0.15px] font-medium text-primary">
          Welcome to AURELIA AI
        </h2>
        <p className="text-sm leading-[22px] text-text-subtle max-w-xl text-pretty">
          I&apos;m here to help you navigate the UAE real estate market. Ask me anything about buying, selling, renting, ownership regulations, property costs, or investment concepts.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full text-left">
        {questions.map((item) => (
          <button
            key={item.id}
            type="button"
            disabled={disabled}
            onClick={() => onSelectQuestion(item.question)}
            className="group p-4 rounded-md border border-border-soft bg-surface hover:border-accent hover:bg-surface-ivory transition-colors duration-150 flex items-start gap-3 text-left disabled:opacity-60 disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            {renderIcon(item.icon)}
            <span className="text-sm leading-[22px] text-text-charcoal group-hover:text-primary">
              {item.question}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
