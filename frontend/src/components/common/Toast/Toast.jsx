import { FiCheckCircle, FiAlertTriangle, FiXCircle, FiInfo, FiX } from 'react-icons/fi';

const ICONS = {
  success: <FiCheckCircle className="text-success" size={18} />,
  error: <FiXCircle className="text-danger" size={18} />,
  warning: <FiAlertTriangle className="text-warning" size={18} />,
  info: <FiInfo className="text-primary-500" size={18} />,
};

/**
 * A single toast. Rendered by NotificationContext — not used directly by
 * feature code (call `useNotification()` instead).
 */
export default function Toast({ message, type = 'info', onDismiss }) {
  return (
    <div
      role="status"
      className="animate-fade-in flex items-start gap-3 rounded-xl border border-border-light dark:border-border-dark bg-surface-light-raised dark:bg-surface-dark-raised shadow-raised p-4"
    >
      <span className="shrink-0 mt-0.5">{ICONS[type]}</span>
      <p className="flex-1 text-sm text-ink-light dark:text-ink-dark">{message}</p>
      <button
        type="button"
        onClick={onDismiss}
        aria-label="Dismiss notification"
        className="shrink-0 text-ink-light-muted dark:text-ink-dark-muted hover:text-ink-light dark:hover:text-ink-dark"
      >
        <FiX size={16} />
      </button>
    </div>
  );
}
