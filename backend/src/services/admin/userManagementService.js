import { User } from '../../models/User.js';
import { NotFoundError } from '../../exceptions/NotFoundError.js';
import { ValidationError } from '../../exceptions/ValidationError.js';

export const userManagementService = {
  async list({ search = null, role = null, page = 1, limit = 20 } = {}) {
    const filter = {
      ...(role ? { role } : {}),
      ...(search
        ? {
            $or: [
              { name: { $regex: search, $options: 'i' } },
              { email: { $regex: search, $options: 'i' } },
            ],
          }
        : {}),
    };

    const skip = (page - 1) * limit;

    const [items, total] = await Promise.all([
      User.find(filter).select('-passwordHash').sort({ createdAt: -1 }).skip(skip).limit(limit).exec(),
      User.countDocuments(filter),
    ]);

    return { items, total, page, limit };
  },

  /**
   * @param {string} requestingAdminId - the currently logged-in admin, so
   *   they can't accidentally lock themselves out by demoting/deactivating
   *   their own account through this endpoint.
   */
  async update(requestingAdminId, targetUserId, { role, isActive }) {
    if (targetUserId === requestingAdminId) {
      throw new ValidationError({ general: 'You cannot change your own role or active status here.' });
    }

    const user = await User.findByIdAndUpdate(
      targetUserId,
      { ...(role ? { role } : {}), ...(typeof isActive === 'boolean' ? { isActive } : {}) },
      { new: true }
    ).select('-passwordHash');

    if (!user) throw new NotFoundError('User not found.');
    return user;
  },

  async remove(requestingAdminId, targetUserId) {
    if (targetUserId === requestingAdminId) {
      throw new ValidationError({ general: 'You cannot delete your own account here.' });
    }

    const user = await User.findByIdAndDelete(targetUserId);
    if (!user) throw new NotFoundError('User not found.');
  },
};