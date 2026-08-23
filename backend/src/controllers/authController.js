import { authService } from '../services/auth/authService.js';
import { apiResponse } from '../helpers/apiResponse.js';

export const authController = {
  async register(req, res, next) {
    try {
      const { name, email, password } = req.body;
      const result = await authService.register({ name, email, password });
      return apiResponse.created(res, result, 'Account created.');
    } catch (err) {
      return next(err);
    }
  },

  async login(req, res, next) {
    try {
      const { email, password } = req.body;
      const result = await authService.login({ email, password });
      return apiResponse.ok(res, result, 'Logged in.');
    } catch (err) {
      return next(err);
    }
  },

  /**
   * Separate endpoint for the admin login form. Only succeeds if the
   * account's stored role is "admin" — a regular user's correct credentials
   * are rejected here with a 403, not silently logged in as a normal user.
   */
  async adminLogin(req, res, next) {
    try {
      const { email, password } = req.body;
      const result = await authService.adminLogin({ email, password });
      return apiResponse.ok(res, result, 'Logged in as admin.');
    } catch (err) {
      return next(err);
    }
  },

  async logout(_req, res, _next) {
    return apiResponse.ok(res, null, 'Logged out.');
  },

  async me(req, res, next) {
    try {
      // req.user.role comes from the current JWT's claim (set by
      // authMiddleware) — passing it through keeps a page refresh from ever
      // silently upgrading a "user"-scoped session into an "admin" one.
      const user = await authService.me(req.user.id, req.user.role);
      return apiResponse.ok(res, user);
    } catch (err) {
      return next(err);
    }
  },

  async forgotPassword(req, res, next) {
    try {
      await authService.forgotPassword({ email: req.body.email });
      return apiResponse.ok(res, null, 'If that email is registered, a reset link has been sent.');
    } catch (err) {
      return next(err);
    }
  },

  async resetPassword(req, res, next) {
    try {
      const { token, password } = req.body;
      await authService.resetPassword({ token, password });
      return apiResponse.ok(res, null, 'Password has been reset. You can now log in.');
    } catch (err) {
      return next(err);
    }
  },
};