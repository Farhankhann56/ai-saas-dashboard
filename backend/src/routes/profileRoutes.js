import { Router } from 'express';
import { profileController } from '../controllers/profileController.js';
import { authMiddleware } from '../middleware/authMiddleware.js';
import { validate } from '../middleware/validate.js';
import { uploadAvatar } from '../middleware/uploadMiddleware.js';
import { updateProfileValidation } from '../requests/profile/updateProfileValidation.js';
import { changePasswordValidation } from '../requests/profile/changePasswordValidation.js';

const router = Router();

router.use(authMiddleware);
router.put('/', validate(updateProfileValidation), profileController.update);
router.put('/password', validate(changePasswordValidation), profileController.changePassword);
router.post('/avatar', uploadAvatar, profileController.uploadAvatar);

export default router;