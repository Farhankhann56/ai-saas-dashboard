import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import Toast from '../components/common/Toast/Toast';
import { appConfig } from '../config/app.config';

const NotificationContext = createContext(null);

let idCounter = 0;

export function NotificationProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const dismiss = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const notify = useCallback(
    (message, options = {}) => {
      const id = ++idCounter;
      const toast = {
        id,
        message,
        type: options.type ?? 'info', // 'info' | 'success' | 'error' | 'warning'
        duration: options.duration ?? appConfig.toast.defaultDurationMs,
      };
      setToasts((prev) => [...prev, toast]);

      if (toast.duration > 0) {
        setTimeout(() => dismiss(id), toast.duration);
      }
      return id;
    },
    [dismiss]
  );

  const value = useMemo(
    () => ({
      notify,
      dismiss,
      success: (msg, opts) => notify(msg, { ...opts, type: 'success' }),
      error: (msg, opts) => notify(msg, { ...opts, type: 'error' }),
      warning: (msg, opts) => notify(msg, { ...opts, type: 'warning' }),
    }),
    [notify, dismiss]
  );

  return (
    <NotificationContext.Provider value={value}>
      {children}
      <div
        className="fixed bottom-4 right-4 z-50 flex flex-col gap-2 w-[calc(100%-2rem)] max-w-sm"
        aria-live="polite"
        aria-atomic="true"
      >
        {toasts.map((toast) => (
          <Toast key={toast.id} {...toast} onDismiss={() => dismiss(toast.id)} />
        ))}
      </div>
    </NotificationContext.Provider>
  );
}

export function useNotification() {
  const ctx = useContext(NotificationContext);
  if (!ctx) throw new Error('useNotification must be used within a NotificationProvider');
  return ctx;
}
