import bcrypt from 'bcryptjs';
import { userRepository } from '../repositories/userRepository.js';
import { ConflictError } from '../exceptions/ConflictError.js';
import { AuthenticationError } from '../exceptions/AuthenticationError.js';
import { NotFoundError } from '../exceptions/NotFoundError.js';

const BCRYPT_ROUNDS = 12;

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

export const profileService = {
  async updateProfile(userId, { name, email }) {
    if (email) {
      const existing = await userRepository.findByEmail(email);
      if (existing && existing._id.toString() !== userId) {
        throw new ConflictError('This email is already in use by another account.', {
          email: 'This email is already in use.',
        });
      }
    }

    const user = await userRepository.updateById(userId, { name, email });
    if (!user) throw new NotFoundError('User not found.');
    return toPublicUser(user);
  },

  async changePassword(userId, { currentPassword, newPassword }) {
    const user = await userRepository.findByIdWithPassword(userId);
    if (!user) throw new NotFoundError('User not found.');

    const matches = await bcrypt.compare(currentPassword, user.passwordHash);
    if (!matches) {
      throw new AuthenticationError('Current password is incorrect.');
    }

    const passwordHash = await bcrypt.hash(newPassword, BCRYPT_ROUNDS);
    await userRepository.updateById(userId, { passwordHash });
  },

  async updateAvatar(userId, filename) {
    const avatarUrl = `/uploads/avatars/${filename}`;
    const user = await userRepository.updateById(userId, { avatarUrl });
    if (!user) throw new NotFoundError('User not found.');
    return toPublicUser(user);
  },
};