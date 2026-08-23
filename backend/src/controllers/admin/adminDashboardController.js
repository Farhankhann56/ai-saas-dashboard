import { adminDashboardService } from '../../services/admin/adminDashboardService.js';
import { apiResponse } from '../../helpers/apiResponse.js';

export const adminDashboardController = {
  async getStats(_req, res, next) {
    try {
      const stats = await adminDashboardService.getStats();
      return apiResponse.ok(res, stats);
    } catch (err) {
      return next(err);
    }
  },
};