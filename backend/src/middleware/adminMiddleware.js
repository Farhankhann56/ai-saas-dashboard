import { AuthorizationError } from '../exceptions/AuthorizationError.js';

/** Applied to every /api/v1/admin/* route, after authMiddleware. */
export function adminMiddleware(req, _res, next) {
  if (req.user?.role !== 'admin') {
    return next(new AuthorizationError('Admin access required.'));
  }
  return next();
}
