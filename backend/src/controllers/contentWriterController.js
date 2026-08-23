import { contentWriterService } from '../services/contentWriterService.js';
import { apiResponse } from '../helpers/apiResponse.js';

export const contentWriterController = {
  async generate(req, res, next) {
    try {
      const { contentType, topic, tone, length, keywords } = req.body;
      const result = await contentWriterService.generate({
        userId: req.user.id, contentType, topic, tone, length, keywords,
      });
      return apiResponse.ok(res, result, 'Content generated.');
    } catch (err) {
      return next(err);
    }
  },
};