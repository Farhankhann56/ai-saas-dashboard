import { emailWriterService } from '../services/emailWriterService.js';
import { apiResponse } from '../helpers/apiResponse.js';

export const emailWriterController = {
  async generate(req, res, next) {
    try {
      const { emailType, tone, keyPoints, recipientContext } = req.body;
      const result = await emailWriterService.generate({
        userId: req.user.id, emailType, tone, keyPoints, recipientContext,
      });
      return apiResponse.ok(res, result, 'Email generated.');
    } catch (err) {
      return next(err);
    }
  },
};
