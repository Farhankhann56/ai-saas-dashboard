import { useCallback, useState } from 'react';
import { chatApi } from '../api/chatApi';
import { useNotification } from '../../../context/NotificationContext';

export function useChat() {
  const { error: notifyError } = useNotification();
  const [conversationId, setConversationId] = useState(null);
  const [messages, setMessages] = useState([]);
  const [isSending, setIsSending] = useState(false);

  const sendMessage = useCallback(
    async (text) => {
      const trimmed = text.trim();
      if (!trimmed || isSending) return;

      // Optimistically show the user's message immediately.
      const optimisticUserMessage = { id: `temp-${Date.now()}`, sender: 'user', content: trimmed };
      setMessages((prev) => [...prev, optimisticUserMessage]);
      setIsSending(true);

      try {
        const response = await chatApi.sendMessage({ conversationId, message: trimmed });
        const { conversationId: newConversationId, aiMessage } = response.data;

        setConversationId(newConversationId);
        setMessages((prev) => [...prev, { id: aiMessage._id ?? aiMessage.id, sender: 'ai', content: aiMessage.content }]);
      } catch (err) {
        notifyError(err.message || 'Could not get a response. Please try again.');
        // Roll back the optimistic message so the input can be retried.
        setMessages((prev) => prev.filter((m) => m.id !== optimisticUserMessage.id));
      } finally {
        setIsSending(false);
      }
    },
    [conversationId, isSending, notifyError]
  );

  const startNewConversation = useCallback(() => {
    setConversationId(null);
    setMessages([]);
  }, []);

  return { messages, isSending, sendMessage, startNewConversation };
}
