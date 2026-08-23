import { dashboardService } from '../services/dashboardService.js';
import { apiResponse } from '../helpers/apiResponse.js';

export const dashboardController = {
  async getStats(req, res, next) {
    try {
      const stats = await dashboardService.getStats(req.user.id);
      return apiResponse.ok(res, stats);
    } catch (err) {
      return next(err);
    }
  },
};