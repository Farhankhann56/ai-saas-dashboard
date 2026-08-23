/**
 * Every route path in the app lives here, so pages/nav links never hardcode
 * strings and a path only ever changes in one place.
 */
export const ROUTES = {
  // Public / marketing
  HOME: '/',
  FEATURES: '/features',
  PRICING: '/pricing',
  ABOUT: '/about',
  CONTACT: '/contact',
  LOGIN: '/login',
  REGISTER: '/register',
  FORGOT_PASSWORD: '/forgot-password',
  ADMIN_LOGIN: '/admin/login',

  // User dashboard
  DASHBOARD: '/dashboard',
  AI_CHAT: '/dashboard/chat',
  AI_EMAIL_WRITER: '/dashboard/email-writer',
  AI_CONTENT_WRITER: '/dashboard/content-writer',
  CODE_EXPLAINER: '/dashboard/code-explainer',
  TEXT_SUMMARIZER: '/dashboard/summarizer',
  PROMPT_LIBRARY: '/dashboard/prompts',
  HISTORY: '/dashboard/history',
  PROFILE: '/dashboard/profile',
  SETTINGS: '/dashboard/settings',

  // Admin
  ADMIN_DASHBOARD: '/admin',
  ADMIN_USERS: '/admin/users',
  ADMIN_PROMPT_HISTORY: '/admin/prompt-history',
  ADMIN_SUBSCRIPTIONS: '/admin/subscriptions',
  ADMIN_SITE_SETTINGS: '/admin/site-settings',
};
