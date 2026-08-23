import { body } from 'express-validator';

export const registerValidation = [
  body('name').trim().notEmpty().withMessage('Name is required.').isLength({ max: 100 }),
  body('email').trim().notEmpty().withMessage('Email is required.').isEmail().withMessage('Enter a valid email address.'),
  body('password').notEmpty().withMessage('Password is required.').isLength({ min: 8 }).withMessage('Password must be at least 8 characters.'),
  body('passwordConfirmation')
    .notEmpty().withMessage('Please confirm your password.')
    .custom((value, { req }) => value === req.body.password)
    .withMessage('Passwords do not match.'),
];
