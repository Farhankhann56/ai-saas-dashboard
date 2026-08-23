import { Router } from 'express';
import adminDashboardRoutes from './adminDashboardRoutes.js';
import userManagementRoutes from './userManagementRoutes.js';
import adminPromptHistoryRoutes from './adminPromptHistoryRoutes.js';
import subscriptionRoutes from './subscriptionRoutes.js';
import siteSettingsRoutes from './siteSettingsRoutes.js';

const router = Router();

router.use('/dashboard', adminDashboardRoutes);
router.use('/users', userManagementRoutes);
router.use('/prompt-history', adminPromptHistoryRoutes);
router.use('/subscriptions', subscriptionRoutes);
router.use('/site-settings', siteSettingsRoutes);

export default router;