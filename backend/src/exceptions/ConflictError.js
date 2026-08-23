import { ApiError } from './ApiError.js';

/** Thrown when a request conflicts with existing state (e.g. email already registered). */
export class ConflictError extends ApiError {
  constructor(message = 'This request conflicts with existing data.', errors = null) {
    super(message, 409, errors);
  }
}
