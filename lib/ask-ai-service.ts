import type { AskAiRequest, AskAiResponse, Conversation, SuggestedQuestion } from "@/types/chat";

export const SUGGESTED_QUESTIONS: SuggestedQuestion[] = [
  {
    id: "q-foreigners",
    question: "Can foreigners buy property in Dubai?",
    icon: "globe",
  },
  {
    id: "q-costs",
    question: "What are the additional costs when buying a property?",
    icon: "receipt",
  },
  {
    id: "q-freehold",
    question: "What is the difference between freehold and leasehold?",
    icon: "file-text",
  },
  {
    id: "q-process",
    question: "How does the property buying process work in Dubai?",
    icon: "compass",
  },
];

export async function sendAskAiMessage(payload: AskAiRequest): Promise<AskAiResponse> {
  const response = await fetch("/api/ask-ai", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(
      typeof data?.error === "string" && data.error.trim().length > 0
        ? data.error
        : "Unable to complete your request. Please try again."
    );
  }

  return {
    answer: data.answer,
    sources: Array.isArray(data.sources) ? data.sources : [],
    note: typeof data.note === "string" ? data.note : undefined,
  };
}
