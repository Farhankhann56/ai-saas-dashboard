import { codeExplainerService } from '../services/codeExplainerService.js';
import { apiResponse } from '../helpers/apiResponse.js';

export const codeExplainerController = {
  async explain(req, res, next) {
    try {
      const { language, analysisType, code } = req.body;
      const result = await codeExplainerService.explain({
        userId: req.user.id, language, analysisType, code,
      });
      return apiResponse.ok(res, result, 'Code analyzed.');
    } catch (err) {
      return next(err);
    }
  },
};