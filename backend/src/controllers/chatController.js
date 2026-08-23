import { chatService } from '../services/chatService.js';
import { apiResponse } from '../helpers/apiResponse.js';

export const chatController = {
  async listConversations(req, res, next) {
    try {
      const conversations = await chatService.listConversations(req.user.id);
      return apiResponse.ok(res, conversations);
    } catch (err) {
      return next(err);
    }
  },

  async getConversation(req, res, next) {
    try {
      const result = await chatService.getConversation(req.user.id, req.params.conversationId);
      return apiResponse.ok(res, result);
    } catch (err) {
      return next(err);
    }
  },

  async sendMessage(req, res, next) {
    try {
      const { message, conversationId } = req.body;
      const result = await chatService.sendMessage({ userId: req.user.id, conversationId, message });
      return apiResponse.ok(res, result, 'Message sent.');
    } catch (err) {
      return next(err);
    }
  },
};
