import { body } from 'express-validator';

export const siteSettingsValidation = [
  body('siteName')
    .optional()
    .trim().notEmpty().withMessage('Site name cannot be empty.')
    .isLength({ max: 100 }).withMessage('Site name is too long.'),
  body('supportEmail')
    .optional()
    .trim().isEmail().withMessage('Enter a valid support email.'),
  body('maintenanceMode')
    .optional()
    .isBoolean().withMessage('maintenanceMode must be true or false.'),
  body('defaultRequestLimit')
    .optional()
    .isInt({ min: 1 }).withMessage('Default request limit must be a positive number.'),
];