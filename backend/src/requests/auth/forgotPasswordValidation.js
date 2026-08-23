import { body } from 'express-validator';

export const forgotPasswordValidation = [
  body('email').trim().notEmpty().withMessage('Email is required.').isEmail().withMessage('Enter a valid email address.'),
];
