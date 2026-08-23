import { validationResult } from 'express-validator';
import { ValidationError } from '../exceptions/ValidationError.js';

/**
 * Wraps a set of express-validator chains. Usage:
 *   router.post('/register', validate(registerValidation), authController.register)
 *
 * @param {import('express-validator').ValidationChain[]} chains
 */
export function validate(chains) {
  return [
    ...chains,
    (req, _res, next) => {
      const result = validationResult(req);
      if (result.isEmpty()) return next();

      const errors = {};
      for (const err of result.array()) {
        // Keep the first error per field — matches the PHP Requests/* behavior.
        if (!errors[err.path]) errors[err.path] = err.msg;
      }
      return next(new ValidationError(errors));
    },
  ];
}
