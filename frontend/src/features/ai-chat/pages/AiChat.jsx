import { useEffect, useRef, useState } from 'react';
import { FiMessageSquare, FiPlus } from 'react-icons/fi';
import { useChat } from '../hooks/useChat';
import ChatBubble from '../components/ChatBubble';
import LoadingDots from '../components/LoadingDots';
import PromptInput from '../components/PromptInput';
import Button from '../../../components/common/Button/Button';

const SUGGESTIONS = [
  'Explain what a REST API is, simply',
  'Write a polite reminder about a late invoice',
  'What are three ways to improve this paragraph?',
];

export default function AiChat() {
  const { messages, isSending, sendMessage, startNewConversation } = useChat();
  const [draft, setDraft] = useState('');
  const scrollRef = useRef(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages, isSending]);

  const handleSubmit = () => {
    if (!draft.trim()) return;
    sendMessage(draft);
    setDraft('');
  };

  return (
    <div className="max-w-3xl mx-auto h-[calc(100vh-6rem)] flex flex-col">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h1 className="text-xl">AI Chat</h1>
          <p className="text-sm text-ink-light-muted dark:text-ink-dark-muted">
            Ask anything — context carries through the conversation.
          </p>
        </div>
        {messages.length > 0 && (
          <Button variant="secondary" size="sm" leftIcon={<FiPlus size={14} />} onClick={startNewConversation}>
            New chat
          </Button>
        )}
      </div>

      <div ref={scrollRef} className="flex-1 overflow-y-auto scrollbar-thin space-y-4 px-1 pb-4">
        {messages.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-center px-6">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-50 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 mb-4">
              <FiMessageSquare size={22} />
            </span>
            <h2 className="text-base font-semibold mb-1.5">Start a conversation</h2>
            <p className="text-sm text-ink-light-muted dark:text-ink-dark-muted mb-6 max-w-xs">
              Ask a question, paste something you&apos;re stuck on, or try one of these.
            </p>
            <div className="flex flex-col gap-2 w-full max-w-sm">
              {SUGGESTIONS.map((suggestion) => (
                <button
                  key={suggestion}
                  type="button"
                  onClick={() => sendMessage(suggestion)}
                  className="text-left text-sm px-4 py-2.5 rounded-xl border border-border-light dark:border-border-dark hover:border-primary-400 hover:bg-primary-50 dark:hover:bg-primary-900/20 transition-colors"
                >
                  {suggestion}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <>
            {messages.map((message) => (
              <ChatBubble key={message.id} sender={message.sender} content={message.content} />
            ))}
            {isSending && <LoadingDots />}
          </>
        )}
      </div>

      <PromptInput
        value={draft}
        onChange={setDraft}
        onSubmit={handleSubmit}
        isSending={isSending}
      />
    </div>
  );
}
