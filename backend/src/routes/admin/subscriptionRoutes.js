import { Router } from 'express';
import { adminSubscriptionController } from '../../controllers/admin/adminSubscriptionController.js';
import { validate } from '../../middleware/validate.js';
import { updateSubscriptionValidation } from '../../requests/admin/updateSubscriptionValidation.js';

const router = Router();

router.get('/plans', adminSubscriptionController.listPlans);
router.get('/', adminSubscriptionController.list);
router.put('/:userId', validate(updateSubscriptionValidation), adminSubscriptionController.update);

export default router;