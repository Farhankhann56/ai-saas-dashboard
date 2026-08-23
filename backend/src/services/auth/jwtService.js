import jwt from 'jsonwebtoken';
import { env } from '../../config/env.js';
import { AuthenticationError } from '../../exceptions/AuthenticationError.js';

export const jwtService = {
  /**
   * @param {{ sub: string, role: 'user'|'admin' }} claims
   */
  issue(claims) {
    return jwt.sign(claims, env.jwtSecret, { expiresIn: env.jwtTtlSeconds });
  },

  /**
   * @throws {AuthenticationError} if the token is missing, malformed, or expired.
   */
  verify(token) {
    try {
      return jwt.verify(token, env.jwtSecret);
    } catch (error) {
      if (error.name === 'TokenExpiredError') {
        throw new AuthenticationError('Authentication token has expired.');
      }
      throw new AuthenticationError('Invalid authentication token.');
    }
  },
};
