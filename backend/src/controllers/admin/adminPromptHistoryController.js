import { adminPromptHistoryService } from '../../services/admin/adminPromptHistoryService.js';
import { apiResponse } from '../../helpers/apiResponse.js';

export const adminPromptHistoryController = {
  async list(req, res, next) {
    try {
      const { tool, search, page, limit } = req.query;
      const result = await adminPromptHistoryService.list({
        tool: tool || null,
        search: search || null,
        page: Number(page) || 1,
        limit: Number(limit) || 20,
      });
      return apiResponse.ok(res, result);
    } catch (err) {
      return next(err);
    }
  },

  async remove(req, res, next) {
    try {
      await adminPromptHistoryService.remove(req.params.id);
      return apiResponse.noContent(res, 'Deleted.');
    } catch (err) {
      return next(err);
    }
  },
};