import axiosClient from '../../../lib/axiosClient';

export const chatApi = {
  listConversations() {
    return axiosClient.get('/ai/chat');
  },
  getConversation(conversationId) {
    return axiosClient.get(`/ai/chat/${conversationId}`);
  },
  sendMessage({ conversationId, message }) {
    return axiosClient.post('/ai/chat', { conversationId, message });
  },
};
