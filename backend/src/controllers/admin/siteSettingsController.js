import { siteSettingsService } from '../../services/admin/siteSettingsService.js';
import { apiResponse } from '../../helpers/apiResponse.js';

export const siteSettingsController = {
  async get(_req, res, next) {
    try {
      const settings = await siteSettingsService.getAll();
      return apiResponse.ok(res, settings);
    } catch (err) {
      return next(err);
    }
  },

  async update(req, res, next) {
    try {
      const { siteName, supportEmail, maintenanceMode, defaultRequestLimit } = req.body;
      const settings = await siteSettingsService.update({ siteName, supportEmail, maintenanceMode, defaultRequestLimit });
      return apiResponse.ok(res, settings, 'Site settings updated.');
    } catch (err) {
      return next(err);
    }
  },
};