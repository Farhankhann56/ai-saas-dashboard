import { ApiError } from './ApiError.js';

/** Thrown when a user is authenticated but not allowed to do this (403). */
export class AuthorizationError extends ApiError {
  constructor(message = 'You do not have permission to perform this action.') {
    super(message, 403);
  }
}
