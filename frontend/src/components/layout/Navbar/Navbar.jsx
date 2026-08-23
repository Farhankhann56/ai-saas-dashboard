import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { FiBell, FiChevronDown, FiLogOut, FiMenu, FiMoon, FiSearch, FiSettings, FiSun, FiUser } from 'react-icons/fi';
import { useAuth } from '../../../features/auth/hooks/useAuth';
import { useTheme } from '../../../context/ThemeContext';
import { ROUTES } from '../../../constants/routes.constants';

export default function Navbar({ onOpenMobileMenu }) {
  const { user, logout } = useAuth();
  const { isDark, toggleTheme } = useTheme();
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(e) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsProfileOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="sticky top-0 z-30 h-16 border-b border-border-light dark:border-border-dark bg-surface-light-raised/80 dark:bg-surface-dark-raised/80 backdrop-blur flex items-center gap-3 px-4 sm:px-6">
      <button
        type="button"
        onClick={onOpenMobileMenu}
        aria-label="Open menu"
        className="md:hidden p-2 -ml-2 text-ink-light-muted dark:text-ink-dark-muted"
      >
        <FiMenu size={20} />
      </button>

      <div className="relative flex-1 max-w-sm hidden sm:block">
        <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-light-muted dark:text-ink-dark-muted" size={15} />
        <input
          type="search"
          placeholder="Search history, prompts..."
          className="w-full rounded-xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark pl-9 pr-3 py-2 text-sm placeholder:text-ink-light-muted dark:placeholder:text-ink-dark-muted focus-visible:ring-2 focus-visible:ring-primary-500 focus:border-primary-500 transition-colors"
        />
      </div>

      <div className="ml-auto flex items-center gap-1.5">
        <button
          type="button"
          onClick={toggleTheme}
          aria-label="Toggle dark mode"
          className="p-2 rounded-lg text-ink-light-muted dark:text-ink-dark-muted hover:bg-primary-50 dark:hover:bg-primary-900/30 transition-colors"
        >
          {isDark ? <FiSun size={18} /> : <FiMoon size={18} />}
        </button>

        <button
          type="button"
          aria-label="Notifications"
          className="relative p-2 rounded-lg text-ink-light-muted dark:text-ink-dark-muted hover:bg-primary-50 dark:hover:bg-primary-900/30 transition-colors"
        >
          <FiBell size={18} />
          <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-danger" />
        </button>

        <div className="relative ml-1" ref={dropdownRef}>
          <button
            type="button"
            onClick={() => setIsProfileOpen((prev) => !prev)}
            className="flex items-center gap-2 pl-1.5 pr-2 py-1.5 rounded-xl hover:bg-primary-50 dark:hover:bg-primary-900/30 transition-colors"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary-500 text-white text-xs font-semibold">
              {user?.name?.[0]?.toUpperCase() ?? '?'}
            </span>
            <FiChevronDown
              size={14}
              className={`hidden sm:block text-ink-light-muted dark:text-ink-dark-muted transition-transform duration-150 ${isProfileOpen ? 'rotate-180' : ''}`}
            />
          </button>

          <AnimatePresence>
            {isProfileOpen && (
              <motion.div
                initial={{ opacity: 0, y: -6, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -6, scale: 0.98 }}
                transition={{ duration: 0.15 }}
                className="absolute right-0 mt-2 w-56 rounded-xl border border-border-light dark:border-border-dark bg-surface-light-raised dark:bg-surface-dark-raised shadow-raised overflow-hidden"
              >
                <div className="px-4 py-3 border-b border-border-light dark:border-border-dark">
                  <p className="text-sm font-medium truncate">{user?.name}</p>
                  <p className="text-xs text-ink-light-muted dark:text-ink-dark-muted truncate">{user?.email}</p>
                </div>
                <Link
                  to={ROUTES.PROFILE}
                  onClick={() => setIsProfileOpen(false)}
                  className="flex items-center gap-2.5 px-4 py-2.5 text-sm hover:bg-surface-light dark:hover:bg-white/5 transition-colors"
                >
                  <FiUser size={15} /> Profile
                </Link>
                <Link
                  to={ROUTES.SETTINGS}
                  onClick={() => setIsProfileOpen(false)}
                  className="flex items-center gap-2.5 px-4 py-2.5 text-sm hover:bg-surface-light dark:hover:bg-white/5 transition-colors"
                >
                  <FiSettings size={15} /> Settings
                </Link>
                <button
                  type="button"
                  onClick={logout}
                  className="w-full flex items-center gap-2.5 px-4 py-2.5 text-sm text-danger hover:bg-danger/10 transition-colors border-t border-border-light dark:border-border-dark"
                >
                  <FiLogOut size={15} /> Log out
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  );
}
