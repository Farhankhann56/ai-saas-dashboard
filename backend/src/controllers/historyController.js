import { historyService } from '../services/historyService.js';
import { apiResponse } from '../helpers/apiResponse.js';

export const historyController = {
  async list(req, res, next) {
    try {
      const { tool, search, page, limit } = req.query;
      const result = await historyService.list(req.user.id, {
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

  async getOne(req, res, next) {
    try {
      const log = await historyService.getOne(req.user.id, req.params.id);
      return apiResponse.ok(res, log);
    } catch (err) {
      return next(err);
    }
  },

  async remove(req, res, next) {
    try {
      await historyService.remove(req.user.id, req.params.id);
      return apiResponse.noContent(res, 'Deleted.');
    } catch (err) {
      return next(err);
    }
  },
};