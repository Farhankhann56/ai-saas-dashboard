const ACCESS_TOKEN_KEY = 'auth.accessToken';
const USER_KEY = 'auth.user';
const THEME_KEY = 'ui.theme';

/**
 * Every read/write to localStorage goes through here. If we later move the
 * access token to an httpOnly cookie set by the PHP backend, this is the
 * only file that changes.
 */
export const storage = {
  getAccessToken() {
    return localStorage.getItem(ACCESS_TOKEN_KEY);
  },
  setAccessToken(token) {
    localStorage.setItem(ACCESS_TOKEN_KEY, token);
  },
  getUser() {
    const raw = localStorage.getItem(USER_KEY);
    return raw ? JSON.parse(raw) : null;
  },
  setUser(user) {
    localStorage.setItem(USER_KEY, JSON.stringify(user));
  },
  clearSession() {
    localStorage.removeItem(ACCESS_TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
  },
  getTheme() {
    return localStorage.getItem(THEME_KEY);
  },
  setTheme(theme) {
    localStorage.setItem(THEME_KEY, theme);
  },
};
