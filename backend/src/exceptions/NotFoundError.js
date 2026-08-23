import { ApiError } from './ApiError.js';

/** Thrown for missing routes or missing records (404). */
export class NotFoundError extends ApiError {
  constructor(message = 'Resource not found.') {
    super(message, 404);
  }
}
