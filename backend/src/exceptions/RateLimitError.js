import { ApiError } from './ApiError.js';

/** Thrown when a client exceeds its request budget (429). */
export class RateLimitError extends ApiError {
  constructor(message = 'Too many requests. Please slow down.') {
    super(message, 429);
  }
}
