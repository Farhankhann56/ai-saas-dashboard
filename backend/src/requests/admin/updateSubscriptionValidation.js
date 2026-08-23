import { body } from 'express-validator';

export const updateSubscriptionValidation = [
  body('planId')
    .notEmpty().withMessage('Plan is required.')
    .isMongoId().withMessage('Invalid plan id.'),
];