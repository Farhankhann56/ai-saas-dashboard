import { ApiError } from '../exceptions/ApiError.js';
import { NotFoundError } from '../exceptions/NotFoundError.js';
import { env } from '../config/env.js';

/**
 * Registered last in app.js. Every controller can just `throw` (or call
 * `next(err)`) and the response envelope stays consistent everywhere:
 * { success, data, message, errors }.
 */
// eslint-disable-next-line no-unused-vars
export function errorHandler(err, req, res, next) {
  if (err instanceof ApiError) {
    return res.status(err.statusCode).json({
      success: false,
      data: null,
      message: err.message,
      errors: err.errors,
    });
  }

  console.error('[Unhandled]', err);

  return res.status(500).json({
    success: false,
    data: null,
    message: env.isDev ? err.message : 'Internal server error.',
    errors: env.isDev ? { stack: err.stack?.split('\n') } : null,
  });
}

/** Registered before errorHandler to turn unmatched routes into a 404 ApiError. */
export function notFoundHandler(req, _res, next) {
  next(new NotFoundError(`Route ${req.method} ${req.originalUrl} not found.`));
}
