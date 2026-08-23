import { userManagementService } from '../../services/admin/userManagementService.js';
import { apiResponse } from '../../helpers/apiResponse.js';

export const userManagementController = {
  async list(req, res, next) {
    try {
      const { search, role, page, limit } = req.query;
      const result = await userManagementService.list({
        search: search || null,
        role: role || null,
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
      const { role, isActive } = req.body;
      const user = await userManagementService.update(req.user.id, req.params.id, { role, isActive });
      return apiResponse.ok(res, user, 'User updated.');
    } catch (err) {
      return next(err);
    }
  },

  async remove(req, res, next) {
    try {
      await userManagementService.remove(req.user.id, req.params.id);
      return apiResponse.noContent(res, 'User deleted.');
    } catch (err) {
      return next(err);
    }
  },
};