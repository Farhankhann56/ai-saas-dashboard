import { Router } from 'express';
import { historyController } from '../controllers/historyController.js';
import { authMiddleware } from '../middleware/authMiddleware.js';

const router = Router();

router.use(authMiddleware);
router.get('/', historyController.list);
router.get('/:id', historyController.getOne);
router.delete('/:id', historyController.remove);

export default router;