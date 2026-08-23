import { Router } from 'express';
import { siteSettingsController } from '../../controllers/admin/siteSettingsController.js';
import { validate } from '../../middleware/validate.js';
import { siteSettingsValidation } from '../../requests/admin/siteSettingsValidation.js';

const router = Router();

router.get('/', siteSettingsController.get);
router.put('/', validate(siteSettingsValidation), siteSettingsController.update);

export default router;