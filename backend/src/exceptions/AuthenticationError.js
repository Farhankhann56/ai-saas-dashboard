import { ApiError } from './ApiError.js';

/** Thrown when a request has no valid session/token (401). */
export class AuthenticationError extends ApiError {
  constructor(message = 'Authentication required.') {
    super(message, 401);
  }
}
