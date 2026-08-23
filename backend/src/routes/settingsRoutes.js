import { Router } from 'express';
import { settingsController } from '../controllers/settingsController.js';
import { authMiddleware } from '../middleware/authMiddleware.js';
import { validate } from '../middleware/validate.js';
import { settingsValidation } from '../requests/profile/settingsValidation.js';

const router = Router();

router.use(authMiddleware);
router.get('/', settingsController.get);
router.put('/', validate(settingsValidation), settingsController.update);

export default router;