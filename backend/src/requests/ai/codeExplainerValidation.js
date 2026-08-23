import { body } from 'express-validator';

const VALID_LANGUAGES = ['javascript', 'php', 'html', 'css'];
const VALID_ANALYSIS_TYPES = ['explain', 'find_bugs', 'suggest_improvements', 'all'];

export const codeExplainerValidation = [
  body('language')
    .trim().notEmpty().withMessage('Language is required.')
    .isIn(VALID_LANGUAGES).withMessage(`Language must be one of: ${VALID_LANGUAGES.join(', ')}.`),
  body('analysisType')
    .trim().notEmpty().withMessage('Analysis type is required.')
    .isIn(VALID_ANALYSIS_TYPES).withMessage(`Analysis type must be one of: ${VALID_ANALYSIS_TYPES.join(', ')}.`),
  body('code')
    .notEmpty().withMessage('Paste some code first.')
    .isLength({ max: 10000 }).withMessage('Code is too long (max 10,000 characters).'),
];