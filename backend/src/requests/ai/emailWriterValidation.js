import { body } from 'express-validator';

const VALID_EMAIL_TYPES = ['professional', 'internship', 'job_application', 'leave_request', 'business'];
const VALID_TONES = ['professional', 'friendly', 'formal', 'casual'];

export const emailWriterValidation = [
  body('emailType')
    .trim().notEmpty().withMessage('Email type is required.')
    .isIn(VALID_EMAIL_TYPES).withMessage(`Email type must be one of: ${VALID_EMAIL_TYPES.join(', ')}.`),
  body('tone')
    .trim().notEmpty().withMessage('Tone is required.')
    .isIn(VALID_TONES).withMessage(`Tone must be one of: ${VALID_TONES.join(', ')}.`),
  body('keyPoints')
    .trim().notEmpty().withMessage('Key points are required.')
    .isLength({ max: 3000 }).withMessage('Key points are too long (max 3000 characters).'),
  body('recipientContext')
    .optional({ values: 'falsy' })
    .isLength({ max: 500 }).withMessage('Recipient context is too long (max 500 characters).'),
];
