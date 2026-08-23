import { useRef } from 'react';
import { FiSend } from 'react-icons/fi';
import Button from '../../../components/common/Button/Button';

/**
 * @param {string} value
 * @param {(value: string) => void} onChange
 * @param {() => void} onSubmit
 * @param {boolean} isSending
 * @param {string} [placeholder]
 */
export default function PromptInput({ value, onChange, onSubmit, isSending, placeholder = 'Type a message...' }) {
  const textareaRef = useRef(null);

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      if (value.trim() && !isSending) onSubmit();
    }
  };

  const handleChange = (e) => {
    onChange(e.target.value);
    // Auto-grow up to a max height, then scroll internally.
    const el = textareaRef.current;
    if (el) {
      el.style.height = 'auto';
      el.style.height = `${Math.min(el.scrollHeight, 160)}px`;
    }
  };

  return (
    <div className="flex items-end gap-2 rounded-2xl border border-border-light dark:border-border-dark bg-surface-light-raised dark:bg-surface-dark-raised p-2 focus-within:border-primary-500 focus-within:ring-2 focus-within:ring-primary-500/30 transition-colors">
      <textarea
        ref={textareaRef}
        value={value}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        placeholder={placeholder}
        rows={1}
        className="flex-1 resize-none bg-transparent px-2 py-1.5 text-sm outline-none placeholder:text-ink-light-muted dark:placeholder:text-ink-dark-muted max-h-40"
      />
      <Button
        variant="primary"
        size="sm"
        onClick={onSubmit}
        disabled={!value.trim()}
        isLoading={isSending}
        aria-label="Send message"
      >
        <FiSend size={15} />
      </Button>
    </div>
  );
}
