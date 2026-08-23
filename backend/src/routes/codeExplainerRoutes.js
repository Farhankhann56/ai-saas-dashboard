import { Router } from 'express';
import { codeExplainerController } from '../controllers/codeExplainerController.js';
import { authMiddleware } from '../middleware/authMiddleware.js';
import { apiRateLimiter } from '../middleware/rateLimitMiddleware.js';
import { validate } from '../middleware/validate.js';
import { codeExplainerValidation } from '../requests/ai/codeExplainerValidation.js';

const router = Router();

router.use(authMiddleware);
router.post('/', apiRateLimiter, validate(codeExplainerValidation), codeExplainerController.explain);

export default router;