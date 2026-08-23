import { body } from 'express-validator';

export const settingsValidation = [
  body('theme')
    .trim().notEmpty().withMessage('Theme is required.')
    .isIn(['light', 'dark']).withMessage('Theme must be "light" or "dark".'),
  body('language')
    .trim().notEmpty().withMessage('Language is required.')
    .isLength({ max: 10 }).withMessage('Invalid language code.'),
  body('notificationsEnabled')
    .isBoolean().withMessage('notificationsEnabled must be true or false.'),
];