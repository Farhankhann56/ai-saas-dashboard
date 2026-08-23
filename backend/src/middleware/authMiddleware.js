import { jwtService } from '../services/auth/jwtService.js';
import { AuthenticationError } from '../exceptions/AuthenticationError.js';

/**
 * Applied to every route that requires a logged-in user. On success,
 * req.user = { id, role } is available to every controller downstream.
 */
export function authMiddleware(req, _res, next) {
  const header = req.headers.authorization || '';
  const [scheme, token] = header.split(' ');

  if (scheme !== 'Bearer' || !token) {
    return next(new AuthenticationError('No authentication token provided.'));
  }

  try {
    const claims = jwtService.verify(token);
    req.user = { id: claims.sub, role: claims.role || 'user' };
    return next();
  } catch (error) {
    return next(error);
  }
}
