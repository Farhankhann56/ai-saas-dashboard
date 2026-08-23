import { Router } from 'express';
import { emailWriterController } from '../controllers/emailWriterController.js';
import { authMiddleware } from '../middleware/authMiddleware.js';
import { apiRateLimiter } from '../middleware/rateLimitMiddleware.js';
import { validate } from '../middleware/validate.js';
import { emailWriterValidation } from '../requests/ai/emailWriterValidation.js';

const router = Router();

router.use(authMiddleware);
router.post('/', apiRateLimiter, validate(emailWriterValidation), emailWriterController.generate);

export default router;
