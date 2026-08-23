import { ApiError } from './ApiError.js';

/** Thrown by requests/* validation when input fails checks. */
export class ValidationError extends ApiError {
  constructor(errors, message = 'Validation failed.') {
    super(message, 422, errors);
  }
}
