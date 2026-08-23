import { profileService } from '../services/profileService.js';
import { apiResponse } from '../helpers/apiResponse.js';
import { ValidationError } from '../exceptions/ValidationError.js';

export const profileController = {
  async update(req, res, next) {
    try {
      const { name, email } = req.body;
      const user = await profileService.updateProfile(req.user.id, { name, email });
      return apiResponse.ok(res, user, 'Profile updated.');
    } catch (err) {
      return next(err);
    }
  },

  async changePassword(req, res, next) {
    try {
      const { currentPassword, newPassword } = req.body;
      await profileService.changePassword(req.user.id, { currentPassword, newPassword });
      return apiResponse.ok(res, null, 'Password changed.');
    } catch (err) {
      return next(err);
    }
  },

  async uploadAvatar(req, res, next) {
    try {
      if (!req.file) {
        throw new ValidationError({ avatar: 'No file was uploaded.' });
      }
      const user = await profileService.updateAvatar(req.user.id, req.file.filename);
      return apiResponse.ok(res, user, 'Avatar updated.');
    } catch (err) {
      return next(err);
    }
  },
};