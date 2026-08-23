import { promptLibraryRepository } from '../repositories/promptLibraryRepository.js';
import { apiResponse } from '../helpers/apiResponse.js';

export const promptLibraryController = {
  async listCategories(_req, res, next) {
    try {
      const categories = await promptLibraryRepository.findAllCategories();
      return apiResponse.ok(res, categories);
    } catch (err) {
      return next(err);
    }
  },

  async listTemplates(req, res, next) {
    try {
      const { category } = req.query;
      const templates = await promptLibraryRepository.findTemplates({ categoryId: category || null });
      return apiResponse.ok(res, templates);
    } catch (err) {
      return next(err);
    }
  },
};