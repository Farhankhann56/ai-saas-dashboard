import { Router } from 'express';
import { userManagementController } from '../../controllers/admin/userManagementController.js';
import { validate } from '../../middleware/validate.js';
import { updateUserValidation } from '../../requests/admin/updateUserValidation.js';

const router = Router();

router.get('/', userManagementController.list);
router.put('/:id', validate(updateUserValidation), userManagementController.update);
router.delete('/:id', userManagementController.remove);

export default router;