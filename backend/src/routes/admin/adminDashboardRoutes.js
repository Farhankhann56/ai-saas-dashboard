import { Router } from 'express';
import { adminDashboardController } from '../../controllers/admin/adminDashboardController.js';

const router = Router();

router.get('/stats', adminDashboardController.getStats);

export default router;