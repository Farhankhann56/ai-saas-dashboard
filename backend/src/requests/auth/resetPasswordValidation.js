import { body } from 'express-validator';

export const resetPasswordValidation = [
  body('token').notEmpty().withMessage('Reset token is required.'),
  body('password').notEmpty().withMessage('Password is required.').isLength({ min: 8 }).withMessage('Password must be at least 8 characters.'),
  body('passwordConfirmation')
    .notEmpty().withMessage('Please confirm your password.')
    .custom((value, { req }) => value === req.body.password)
    .withMessage('Passwords do not match.'),
];
