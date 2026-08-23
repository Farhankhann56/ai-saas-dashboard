import rateLimit from 'express-rate-limit';
import { RateLimitError } from '../exceptions/RateLimitError.js';

/**
 * General-purpose limiter for AI-tool endpoints (the expensive ones).
 * Auth endpoints get their own, stricter instance below to slow down
 * brute-force login attempts specifically.
 */
export const apiRateLimiter = rateLimit({
  windowMs: 60 * 1000,
  limit: 60,
  standardHeaders: true,
  legacyHeaders: false,
  handler: (_req, _res, next) => next(new RateLimitError()),
});

export const authRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 20,
  standardHeaders: true,
  legacyHeaders: false,
  handler: (_req, _res, next) => next(new RateLimitError('Too many attempts. Please try again later.')),
});
