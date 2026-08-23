import { Router } from 'express';
import { adminPromptHistoryController } from '../../controllers/admin/adminPromptHistoryController.js';

const router = Router();

router.get('/', adminPromptHistoryController.list);
router.delete('/:id', adminPromptHistoryController.remove);

export default router;