import { Router } from 'express';
import { authController } from '../controllers/authController.js';
import { validate } from '../middleware/validate.js';
import { authMiddleware } from '../middleware/authMiddleware.js';
import { authRateLimiter } from '../middleware/rateLimitMiddleware.js';
import { registerValidation } from '../requests/auth/registerValidation.js';
import { loginValidation } from '../requests/auth/loginValidation.js';
import { forgotPasswordValidation } from '../requests/auth/forgotPasswordValidation.js';
import { resetPasswordValidation } from '../requests/auth/resetPasswordValidation.js';

const router = Router();

router.post('/register', authRateLimiter, validate(registerValidation), authController.register);
router.post('/login', authRateLimiter, validate(loginValidation), authController.login);
router.post('/admin-login', authRateLimiter, validate(loginValidation), authController.adminLogin);
router.post('/logout', authMiddleware, authController.logout);
router.post('/forgot-password', authRateLimiter, validate(forgotPasswordValidation), authController.forgotPassword);
router.post('/reset-password', authRateLimiter, validate(resetPasswordValidation), authController.resetPassword);
router.get('/me', authMiddleware, authController.me);

export default router;