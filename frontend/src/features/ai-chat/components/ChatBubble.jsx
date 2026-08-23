import { motion } from 'framer-motion';

/**
 * @param {'user'|'ai'} sender
 * @param {string} content
 */
export default function ChatBubble({ sender, content }) {
  const isUser = sender === 'user';

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
      className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}
    >
      <div
        className={`
          max-w-[80%] sm:max-w-[70%] rounded-2xl px-4 py-2.5 text-sm whitespace-pre-wrap leading-relaxed
          ${isUser
            ? 'bg-primary-500 text-white rounded-br-md'
            : 'bg-surface-light-raised dark:bg-surface-dark-raised border border-border-light dark:border-border-dark rounded-bl-md'}
        `}
      >
        {content}
      </div>
    </motion.div>
  );
}
