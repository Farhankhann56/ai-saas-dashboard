import { body } from 'express-validator';

const VALID_CONTENT_TYPES = ['blog_post', 'linkedin_post', 'instagram_caption', 'product_description', 'website_content'];
const VALID_TONES = ['professional', 'friendly', 'formal', 'casual', 'persuasive', 'playful'];
const VALID_LENGTHS = ['short', 'medium', 'long'];

export const contentWriterValidation = [
  body('contentType')
    .trim().notEmpty().withMessage('Content type is required.')
    .isIn(VALID_CONTENT_TYPES).withMessage(`Content type must be one of: ${VALID_CONTENT_TYPES.join(', ')}.`),
  body('topic')
    .trim().notEmpty().withMessage('Topic is required.')
    .isLength({ max: 500 }).withMessage('Topic is too long (max 500 characters).'),
  body('tone')
    .trim().notEmpty().withMessage('Tone is required.')
    .isIn(VALID_TONES).withMessage(`Tone must be one of: ${VALID_TONES.join(', ')}.`),
  body('length')
    .trim().notEmpty().withMessage('Length is required.')
    .isIn(VALID_LENGTHS).withMessage(`Length must be one of: ${VALID_LENGTHS.join(', ')}.`),
  body('keywords')
    .optional({ values: 'falsy' })
    .isLength({ max: 300 }).withMessage('Keywords are too long (max 300 characters).'),
];