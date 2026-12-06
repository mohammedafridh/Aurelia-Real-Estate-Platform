export type WorkspaceViewState = 'active' | 'welcome' | 'thinking';

export type FeedbackValue = 'helpful' | 'not_helpful' | null;

export interface GroundingSource {
  title: string;
  url?: string;
  category?: 'official' | 'web' | 'framework';
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  createdAt: string;
  sources?: GroundingSource[];
  note?: string;
  feedback?: FeedbackValue;
  isError?: boolean;
}

export interface Conversation {
  id: string;
  title: string;
  updatedAt: string;
  messages: ChatMessage[];
}

export interface SuggestedQuestion {
  id: string;
  question: string;
  icon: 'globe' | 'receipt' | 'file-text' | 'compass';
}

export interface AskAiRequest {
  question: string;
  history: Array<{
    role: 'user' | 'assistant';
    content: string;
  }>;
}

export interface AskAiResponse {
  answer: string;
  sources: GroundingSource[];
  note?: string;
}
