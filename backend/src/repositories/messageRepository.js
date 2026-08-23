import { Message } from '../models/Message.js';

export const messageRepository = {
  create({ conversationId, sender, content }) {
    return Message.create({ conversationId, sender, content });
  },

  findByConversation(conversationId) {
    return Message.find({ conversationId }).sort({ createdAt: 1 }).exec();
  },
};
