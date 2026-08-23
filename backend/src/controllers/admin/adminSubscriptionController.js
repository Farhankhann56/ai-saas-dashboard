import { adminSubscriptionService } from '../../services/admin/adminSubscriptionService.js';
import { apiResponse } from '../../helpers/apiResponse.js';

export const adminSubscriptionController = {
  async listPlans(_req, res, next) {
    try {
      const plans = await adminSubscriptionService.listPlans();
      return apiResponse.ok(res, plans);
    } catch (err) {
      return next(err);
    }
  },

  async list(req, res, next) {
    try {
      const { search, page, limit } = req.query;
      const result = await adminSubscriptionService.list({
        search: search || null,
        page: Number(page) || 1,
        limit: Number(limit) || 20,
      });
      return apiResponse.ok(res, result);
    } catch (err) {
      return next(err);
    }
  },

  async update(req, res, next) {
    try {
      const { planId } = req.body;
      const subscription = await adminSubscriptionService.updateUserPlan(req.params.userId, planId);
      return apiResponse.ok(res, subscription, 'Plan updated.');
    } catch (err) {
      return next(err);
    }
  },
};