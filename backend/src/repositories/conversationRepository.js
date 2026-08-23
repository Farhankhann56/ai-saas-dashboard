import { Conversation } from '../models/Conversation.js';

export const conversationRepository = {
  create({ userId, tool, title = null }) {
    return Conversation.create({ userId, tool, title });
  },

  findById(id) {
    return Conversation.findById(id).exec();
  },

  findByUserAndTool(userId, tool, { limit = 20 } = {}) {
    return Conversation.find({ userId, tool }).sort({ updatedAt: -1 }).limit(limit).exec();
  },

  touch(id) {
    return Conversation.findByIdAndUpdate(id, { updatedAt: new Date() }).exec();
  },
};
