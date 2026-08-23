import { body } from 'express-validator';

export const sendMessageValidation = [
  body('message')
    .trim()
    .notEmpty().withMessage('Message is required.')
    .isLength({ max: 8000 }).withMessage('Message is too long (max 8000 characters).'),
  body('conversationId')
    .optional({ values: 'falsy' })
    .isMongoId().withMessage('Invalid conversation id.'),
];
