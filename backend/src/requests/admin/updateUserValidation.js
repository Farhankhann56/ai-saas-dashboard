import { body } from 'express-validator';

export const updateUserValidation = [
  body('role')
    .optional()
    .isIn(['user', 'admin']).withMessage('Role must be "user" or "admin".'),
  body('isActive')
    .optional()
    .isBoolean().withMessage('isActive must be true or false.'),
];