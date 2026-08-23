import { User } from '../models/User.js';

/**
 * Controllers/Services never call `User.find...` directly — everything
 * goes through here, so swapping the ORM/driver later touches one file.
 */
export const userRepository = {
  findByEmail(email, { withPassword = false } = {}) {
    const query = User.findOne({ email: email.toLowerCase() });
    if (withPassword) query.select('+passwordHash');
    return query.exec();
  },

  findById(id) {
    return User.findById(id).exec();
  },

  findByIdWithPassword(id) {
    return User.findById(id).select('+passwordHash').exec();
  },

  create({ name, email, passwordHash }) {
    return User.create({ name, email: email.toLowerCase(), passwordHash });
  },

  updateById(id, data) {
    return User.findByIdAndUpdate(id, data, { new: true }).exec();
  },
};