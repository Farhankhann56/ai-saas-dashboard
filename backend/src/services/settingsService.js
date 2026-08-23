import { userRepository } from '../repositories/userRepository.js';
import { NotFoundError } from '../exceptions/NotFoundError.js';

export const settingsService = {
  async get(userId) {
    const user = await userRepository.findById(userId);
    if (!user) throw new NotFoundError('User not found.');
    return user.settings;
  },

  async update(userId, { theme, language, notificationsEnabled }) {
    const user = await userRepository.updateById(userId, {
      'settings.theme': theme,
      'settings.language': language,
      'settings.notificationsEnabled': notificationsEnabled,
    });
    if (!user) throw new NotFoundError('User not found.');
    return user.settings;
  },
};