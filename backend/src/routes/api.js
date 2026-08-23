import { Router } from 'express';
import { healthCheck } from '../controllers/healthController.js';
import authRoutes from './authRoutes.js';
import chatRoutes from './chatRoutes.js';
import emailWriterRoutes from './emailWriterRoutes.js';
import contentWriterRoutes from './contentWriterRoutes.js';
import codeExplainerRoutes from './codeExplainerRoutes.js';
import summarizerRoutes from './summarizerRoutes.js';
import promptLibraryRoutes from './promptLibraryRoutes.js';
import historyRoutes from './historyRoutes.js';
import profileRoutes from './profileRoutes.js';
import settingsRoutes from './settingsRoutes.js';
import dashboardRoutes from './dashboardRoutes.js';
import adminRoutes from './admin/index.js';
import { authMiddleware } from '../middleware/authMiddleware.js';
import { adminMiddleware } from '../middleware/adminMiddleware.js';

const router = Router();

router.get('/health', healthCheck);
router.use('/auth', authRoutes);
router.use('/ai/chat', chatRoutes);
router.use('/ai/email-writer', emailWriterRoutes);
router.use('/ai/content-writer', contentWriterRoutes);
router.use('/ai/code-explainer', codeExplainerRoutes);
router.use('/ai/summarizer', summarizerRoutes);
router.use('/prompts', promptLibraryRoutes);
router.use('/history', historyRoutes);
router.use('/profile', profileRoutes);
router.use('/settings', settingsRoutes);
router.use('/dashboard', dashboardRoutes);
router.use('/admin', authMiddleware, adminMiddleware, adminRoutes);

export default router;