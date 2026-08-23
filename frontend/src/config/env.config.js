/**
 * Central place to read environment variables. Nothing else in the app should
 * touch `import.meta.env` directly — that keeps env access typo-safe and
 * makes it obvious what the app depends on.
 */
export const env = {
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api/v1',
  appName: import.meta.env.VITE_APP_NAME || 'AI SaaS Dashboard',
  isDev: import.meta.env.DEV,
  isProd: import.meta.env.PROD,
};
