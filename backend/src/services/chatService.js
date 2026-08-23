import { conversationRepository } from '../repositories/conversationRepository.js';
import { messageRepository } from '../repositories/messageRepository.js';
import { aiRequestLogRepository } from '../repositories/aiRequestLogRepository.js';
import { aiProviderFactory } from './ai/AiProviderFactory.js';
import { AuthorizationError } from '../exceptions/AuthorizationError.js';
import { NotFoundError } from '../exceptions/NotFoundError.js';

const MAX_CONTEXT_MESSAGES = 10;

function buildPromptWithContext(priorMessages, newMessage) {
  if (priorMessages.length === 0) return newMessage;

  const context = priorMessages
    .slice(-MAX_CONTEXT_MESSAGES)
    .map((m) => `${m.sender === 'user' ? 'User' : 'Assistant'}: ${m.content}`)
    .join('\n');

  return `${context}\nUser: ${newMessage}\nAssistant:`;
}

export const chatService = {
  async listConversations(userId) {
    return conversationRepository.findByUserAndTool(userId, 'chat');
  },

  async getConversation(userId, conversationId) {
    const conversation = await conversationRepository.findById(conversationId);
    if (!conversation) throw new NotFoundError('Conversation not found.');
    if (conversation.userId.toString() !== userId) throw new AuthorizationError();

    const messages = await messageRepository.findByConversation(conversationId);
    return { conversation, messages };
  },

  async sendMessage({ userId, conversationId, message }) {
    let conversation;

    if (conversationId) {
      conversation = await conversationRepository.findById(conversationId);
      if (!conversation) throw new NotFoundError('Conversation not found.');
      if (conversation.userId.toString() !== userId) throw new AuthorizationError();
    } else {
      conversation = await conversationRepository.create({
        userId,
        tool: 'chat',
        title: message.slice(0, 60),
      });
    }

    const priorMessages = await messageRepository.findByConversation(conversation._id);
    const userMessage = await messageRepository.create({
      conversationId: conversation._id,
      sender: 'user',
      content: message,
    });

    const prompt = buildPromptWithContext(priorMessages, message);
    const provider = aiProviderFactory.make();

    try {
      const { text, tokensUsed } = await provider.generate(prompt);

      const aiMessage = await messageRepository.create({
        conversationId: conversation._id,
        sender: 'ai',
        content: text,
      });
      await conversationRepository.touch(conversation._id);

      await aiRequestLogRepository.create({
        userId, tool: 'chat', prompt: message, response: text, status: 'success', tokensUsed,
      });

      return { conversationId: conversation._id.toString(), userMessage, aiMessage };
    } catch (error) {
      await aiRequestLogRepository.create({
        userId, tool: 'chat', prompt: message, status: 'error', errorMessage: error.message,
      });
      throw error;
    }
  },
};
