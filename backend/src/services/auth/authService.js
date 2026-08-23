import bcrypt from 'bcryptjs';
import crypto from 'crypto';
import { userRepository } from '../../repositories/userRepository.js';
import { PasswordReset } from '../../models/PasswordReset.js';
import { jwtService } from './jwtService.js';
import { mailService } from '../mail/mailService.js';
import { welcomeTemplate } from '../mail/templates/welcome.js';
import { passwordResetTemplate } from '../mail/templates/passwordReset.js';
import { ConflictError } from '../../exceptions/ConflictError.js';
import { AuthenticationError } from '../../exceptions/AuthenticationError.js';
import { AuthorizationError } from '../../exceptions/AuthorizationError.js';
import { NotFoundError } from '../../exceptions/NotFoundError.js';
import { env } from '../../config/env.js';

const BCRYPT_ROUNDS = 12;
const RESET_TOKEN_TTL_MINUTES = 30;

function toPublicUser(user) {
  return {
    id: user._id.toString(),
    name: user.name,
    email: user.email,
    avatarUrl: user.avatarUrl,
    role: user.role,
    createdAt: user.createdAt,
  };
}

function issueAccessToken(user, roleOverride = null) {
  return jwtService.issue({ sub: user._id.toString(), role: roleOverride ?? user.role });
}

export const authService = {
  async register({ name, email, password }) {
    const existing = await userRepository.findByEmail(email);
    if (existing) {
      throw new ConflictError('An account with this email already exists.', {
        email: 'This email is already registered.',
      });
    }

    const passwordHash = await bcrypt.hash(password, BCRYPT_ROUNDS);
    const user = await userRepository.create({ name, email, passwordHash });

    mailService
      .send({ to: user.email, subject: 'Welcome to AI SaaS Dashboard', html: welcomeTemplate({ name: user.name }) })
      .catch((err) => console.error('[mail] welcome email failed:', err.message));

    // New accounts are always regular users for this session, regardless of
    // stored role (which is 'user' by default anyway at registration).
    return {
      user: { ...toPublicUser(user), role: 'user' },
      accessToken: issueAccessToken(user, 'user'),
    };
  },

  /**
   * Normal login — rejects accounts whose stored role is "admin". Admin
   * credentials are only ever accepted through adminLogin() below; this
   * keeps the admin account fully separate from the regular login surface
   * instead of silently letting it through as a "user" session.
   */
  async login({ email, password }) {
    const user = await userRepository.findByEmail(email, { withPassword: true });
    if (!user) {
      throw new AuthenticationError('Invalid email or password.');
    }

    const passwordMatches = await bcrypt.compare(password, user.passwordHash);
    if (!passwordMatches) {
      throw new AuthenticationError('Invalid email or password.');
    }

    if (!user.isActive) {
      throw new AuthenticationError('This account has been deactivated.');
    }

    if (user.role === 'admin') {
      throw new AuthorizationError('Admin accounts must sign in from the admin login page.');
    }

    return {
      user: { ...toPublicUser(user), role: 'user' },
      accessToken: issueAccessToken(user, 'user'),
    };
  },

  /**
   * Admin login — same credential check as login(), plus the account must
   * actually have role "admin" stored in the database. Only this path can
   * produce an "admin"-scoped session token. A non-admin account gets a
   * clear 403, not a silent fallback to a user session.
   */
  async adminLogin({ email, password }) {
    const user = await userRepository.findByEmail(email, { withPassword: true });
    if (!user) {
      throw new AuthenticationError('Invalid email or password.');
    }

    const passwordMatches = await bcrypt.compare(password, user.passwordHash);
    if (!passwordMatches) {
      throw new AuthenticationError('Invalid email or password.');
    }

    if (!user.isActive) {
      throw new AuthenticationError('This account has been deactivated.');
    }

    if (user.role !== 'admin') {
      throw new AuthorizationError('This account does not have admin access.');
    }

    return {
      user: { ...toPublicUser(user), role: 'admin' },
      accessToken: issueAccessToken(user, 'admin'),
    };
  },

  /**
   * @param {string} userId
   * @param {'user'|'admin'} sessionRole - taken from the current JWT's claim
   *   (not re-read from the DB) so a page refresh can never silently upgrade
   *   a "user"-scoped session into an "admin" one.
   */
  async me(userId, sessionRole) {
    const user = await userRepository.findById(userId);
    if (!user) throw new NotFoundError('User not found.');
    return { ...toPublicUser(user), role: sessionRole };
  },

  async forgotPassword({ email }) {
    const user = await userRepository.findByEmail(email);
    if (!user) return; // don't reveal whether the email is registered

    const token = crypto.randomBytes(32).toString('hex');
    const expiresAt = new Date(Date.now() + RESET_TOKEN_TTL_MINUTES * 60 * 1000);
    await PasswordReset.create({ userId: user._id, token, expiresAt });

    const resetUrl = `${env.appUrl.replace(/\/api.*/, '')}/reset-password?token=${token}`;
    await mailService.send({
      to: user.email,
      subject: 'Reset your password',
      html: passwordResetTemplate({ name: user.name, resetUrl }),
    });
  },

  async resetPassword({ token, password }) {
    const resetRecord = await PasswordReset.findOne({ token });
    if (!resetRecord || resetRecord.expiresAt < new Date()) {
      throw new AuthenticationError('This reset link is invalid or has expired.');
    }

    const passwordHash = await bcrypt.hash(password, BCRYPT_ROUNDS);
    await userRepository.updateById(resetRecord.userId, { passwordHash });
    await PasswordReset.deleteOne({ _id: resetRecord._id });
  },
};