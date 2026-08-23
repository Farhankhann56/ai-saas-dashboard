import { env } from '../config/env.config';

/* eslint-disable no-console */
export const logger = {
  info(...args) {
    if (env.isDev) console.info('[info]', ...args);
  },
  warn(...args) {
    console.warn('[warn]', ...args);
  },
  error(...args) {
    console.error('[error]', ...args);
  },
};
