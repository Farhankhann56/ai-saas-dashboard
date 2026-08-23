import { Router } from 'express';
import { promptLibraryController } from '../controllers/promptLibraryController.js';
import { authMiddleware } from '../middleware/authMiddleware.js';

const router = Router();

router.use(authMiddleware);
router.get('/categories', promptLibraryController.listCategories);
router.get('/', promptLibraryController.listTemplates);

export default router;