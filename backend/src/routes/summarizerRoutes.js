import { Router } from 'express';
import { summarizerController } from '../controllers/summarizerController.js';
import { authMiddleware } from '../middleware/authMiddleware.js';
import { apiRateLimiter } from '../middleware/rateLimitMiddleware.js';
import { validate } from '../middleware/validate.js';
import { summarizerValidation } from '../requests/ai/summarizerValidation.js';

const router = Router();

router.use(authMiddleware);
router.post('/', apiRateLimiter, validate(summarizerValidation), summarizerController.summarize);

export default router;