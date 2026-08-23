import { ApiError } from './ApiError.js';

/**
 * Thrown by any class implementing the AI provider contract when the
 * upstream provider (Gemini, OpenAI, Claude, OpenRouter...) fails or times
 * out. Kept distinct so AI-tool controllers can catch it specifically and
 * log the request with status: 'error'.
 */
export class AiProviderError extends ApiError {
  constructor(message = 'The AI provider could not complete this request.') {
    super(message, 502);
  }
}
