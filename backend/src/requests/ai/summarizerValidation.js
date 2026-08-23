import { body } from 'express-validator';

const VALID_FORMATS = ['summary', 'bullet_points', 'key_takeaways'];

export const summarizerValidation = [
  body('format')
    .trim().notEmpty().withMessage('Format is required.')
    .isIn(VALID_FORMATS).withMessage(`Format must be one of: ${VALID_FORMATS.join(', ')}.`),
  body('text')
    .trim().notEmpty().withMessage('Paste some text first.')
    .isLength({ min: 50 }).withMessage('Text is too short to summarize (min 50 characters).')
    .isLength({ max: 20000 }).withMessage('Text is too long (max 20,000 characters).'),
];