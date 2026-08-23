export type AiToolSlug =
  | 'chat'
  | 'email_writer'
  | 'content_writer'
  | 'code_explainer'
  | 'summarizer';

export interface AiRequestLog {
  id: number;
  toolSlug: AiToolSlug;
  prompt: string;
  response: string | null;
  status: 'success' | 'error';
  createdAt: string;
}

export interface ChatMessage {
  id: number;
  sender: 'user' | 'ai';
  content: string;
  createdAt: string;
}
