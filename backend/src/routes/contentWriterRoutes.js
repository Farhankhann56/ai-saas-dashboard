import { Router } from 'express';
import { contentWriterController } from '../controllers/contentWriterController.js';
import { authMiddleware } from '../middleware/authMiddleware.js';
import { apiRateLimiter } from '../middleware/rateLimitMiddleware.js';
import { validate } from '../middleware/validate.js';
import { contentWriterValidation } from '../requests/ai/contentWriterValidation.js';

const router = Router();

router.use(authMiddleware);
router.post('/', apiRateLimiter, validate(contentWriterValidation), contentWriterController.generate);

export default router;