import { env } from './env.js';

/**
 * Passed straight into the `cors` package in app.js. Kept as an explicit
 * allow-list (never `origin: '*'`) since credentials are sent.
 */
export const corsOptions = {
  origin(origin, callback) {
    // Allow non-browser tools (curl/Postman) that send no Origin header.
    if (!origin || env.corsAllowedOrigins.includes(origin)) {
      return callback(null, true);
    }
    return callback(new Error(`Origin ${origin} is not allowed by CORS.`));
  },
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'Accept'],
};
