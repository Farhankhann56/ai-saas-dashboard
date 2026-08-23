import { Router } from 'express';
import { chatController } from '../controllers/chatController.js';
import { authMiddleware } from '../middleware/authMiddleware.js';
import { apiRateLimiter } from '../middleware/rateLimitMiddleware.js';
import { validate } from '../middleware/validate.js';
import { sendMessageValidation } from '../requests/ai/sendMessageValidation.js';

const router = Router();

router.use(authMiddleware);

router.get('/', chatController.listConversations);
router.get('/:conversationId', chatController.getConversation);
router.post('/', apiRateLimiter, validate(sendMessageValidation), chatController.sendMessage);

export default router;
