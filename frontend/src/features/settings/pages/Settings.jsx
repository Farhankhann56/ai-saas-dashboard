import { useEffect, useState } from 'react';
import { FiGlobe, FiMoon, FiSun } from 'react-icons/fi';
import { settingsApi } from '../api/settingsApi';
import { useTheme } from '../../../context/ThemeContext';
import { useNotification } from '../../../context/NotificationContext';
import Card from '../../../components/common/Card/Card';
import Select from '../../../components/common/Select/Select';
import Switch from '../../../components/common/Switch/Switch';
import Spinner from '../../../components/common/Spinner/Spinner';

const LANGUAGE_OPTIONS = [
  { value: 'en', label: 'English' },
  // More languages can be added here later — the backend/schema already
  // supports any language code, this dropdown just doesn't offer them yet.
];

export default function Settings() {
  const { theme, setTheme } = useTheme();
  const { error: notifyError } = useNotification();
  const [language, setLanguage] = useState('en');
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    settingsApi
      .get()
      .then((res) => {
        setLanguage(res.data.language ?? 'en');
        setNotificationsEnabled(res.data.notificationsEnabled ?? true);
      })
      .catch((err) => notifyError(err.message || 'Could not load settings.'))
      .finally(() => setIsLoading(false));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const persist = async (overrides = {}) => {
    try {
      await settingsApi.update({
        theme,
        language,
        notificationsEnabled,
        ...overrides,
      });
    } catch (err) {
      notifyError(err.message || 'Could not save settings.');
    }
  };

  const handleThemeChange = (nextTheme) => {
    setTheme(nextTheme);
    persist({ theme: nextTheme });
  };

  const handleLanguageChange = (e) => {
    const nextLanguage = e.target.value;
    setLanguage(nextLanguage);
    persist({ language: nextLanguage });
  };

  const handleNotificationsChange = (nextValue) => {
    setNotificationsEnabled(nextValue);
    persist({ notificationsEnabled: nextValue });
  };

  if (isLoading) {
    return (
      <div className="flex justify-center py-16">
        <Spinner size="lg" />
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div>
        <h1 className="text-xl">Settings</h1>
        <p className="text-sm text-ink-light-muted dark:text-ink-dark-muted">
          Theme, language, and notification preferences.
        </p>
      </div>

      {/* Theme */}
      <Card padding="lg">
        <h2 className="text-sm font-semibold mb-4">Theme</h2>
        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => handleThemeChange('light')}
            className={`flex items-center gap-2.5 rounded-xl border-2 px-4 py-3 text-sm transition-colors ${
              theme === 'light'
                ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20 text-primary-700 dark:text-primary-400'
                : 'border-border-light dark:border-border-dark hover:border-primary-300'
            }`}
          >
            <FiSun size={16} /> Light
          </button>
          <button
            type="button"
            onClick={() => handleThemeChange('dark')}
            className={`flex items-center gap-2.5 rounded-xl border-2 px-4 py-3 text-sm transition-colors ${
              theme === 'dark'
                ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20 text-primary-700 dark:text-primary-400'
                : 'border-border-light dark:border-border-dark hover:border-primary-300'
            }`}
          >
            <FiMoon size={16} /> Dark
          </button>
        </div>
      </Card>

      {/* Language */}
      <Card padding="lg">
        <h2 className="text-sm font-semibold mb-1">Language</h2>
        <p className="text-xs text-ink-light-muted dark:text-ink-dark-muted mb-4 flex items-center gap-1.5">
          <FiGlobe size={12} /> More languages coming soon.
        </p>
        <Select options={LANGUAGE_OPTIONS} value={language} onChange={handleLanguageChange} />
      </Card>

      {/* Notifications */}
      <Card padding="lg">
        <h2 className="text-sm font-semibold mb-4">Notifications</h2>
        <Switch
          id="notifications-toggle"
          checked={notificationsEnabled}
          onChange={handleNotificationsChange}
          label="Email me about account activity"
        />
      </Card>
    </div>
  );
}