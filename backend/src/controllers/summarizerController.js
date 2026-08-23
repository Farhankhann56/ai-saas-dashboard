import { summarizerService } from '../services/summarizerService.js';
import { apiResponse } from '../helpers/apiResponse.js';

export const summarizerController = {
  async summarize(req, res, next) {
    try {
      const { format, text } = req.body;
      const result = await summarizerService.summarize({ userId: req.user.id, format, text });
      return apiResponse.ok(res, result, 'Text summarized.');
    } catch (err) {
      return next(err);
    }
  },
};