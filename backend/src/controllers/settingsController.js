import { settingsService } from '../services/settingsService.js';
import { apiResponse } from '../helpers/apiResponse.js';

export const settingsController = {
  async get(req, res, next) {
    try {
      const settings = await settingsService.get(req.user.id);
      return apiResponse.ok(res, settings);
    } catch (err) {
      return next(err);
    }
  },

  async update(req, res, next) {
    try {
      const { theme, language, notificationsEnabled } = req.body;
      const settings = await settingsService.update(req.user.id, { theme, language, notificationsEnabled });
      return apiResponse.ok(res, settings, 'Settings updated.');
    } catch (err) {
      return next(err);
    }
  },
};