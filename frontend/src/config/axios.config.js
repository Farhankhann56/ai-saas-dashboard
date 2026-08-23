import { env } from './env.config';

/**
 * Raw axios config, kept separate from the client instance (lib/axiosClient.js)
 * so it's easy to see/tweak defaults without touching interceptor logic.
 */
export const axiosConfig = {
  baseURL: env.apiBaseUrl,
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
};
