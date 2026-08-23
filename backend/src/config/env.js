import 'dotenv/config';

/**
 * Central place every other module reads env vars from. Nothing else in
 * the app should touch `process.env` directly.
 */
export const env = {
  nodeEnv: process.env.NODE_ENV || 'development',
  isDev: (process.env.NODE_ENV || 'development') !== 'production',
  port: Number(process.env.PORT) || 5000,
  appUrl: process.env.APP_URL || 'http://localhost:5000',

  mongoUri: process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/ai_saas_dashboard',

  jwtSecret: process.env.JWT_SECRET || 'change-me-in-.env-this-is-not-secure',
  jwtTtlSeconds: Number(process.env.JWT_TTL_SECONDS) || 3600,

  corsAllowedOrigins: (process.env.CORS_ALLOWED_ORIGINS || 'http://localhost:5173')
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean),
};
