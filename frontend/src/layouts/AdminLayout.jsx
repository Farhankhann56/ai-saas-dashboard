import { useState } from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { FiLogOut, FiMenu, FiMoon, FiSun, FiX, FiZap } from 'react-icons/fi';
import { ADMIN_NAV_ITEMS } from '../constants/adminNavItems';
import { useAuth } from '../features/auth/hooks/useAuth';
import { useTheme } from '../context/ThemeContext';

function NavLinks({ onNavigate }) {
  return (
    <nav className="flex-1 overflow-y-auto scrollbar-thin py-4 px-3 space-y-0.5">
      {ADMIN_NAV_ITEMS.map((item) => {
        const Icon = item.icon;
        return (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            onClick={onNavigate}
            className={({ isActive }) => `
              flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors relative
              ${isActive
                ? 'bg-primary-50 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400'
                : 'text-ink-light-muted dark:text-ink-dark-muted hover:bg-surface-light dark:hover:bg-white/5 hover:text-ink-light dark:hover:text-ink-dark'}
            `}
          >
            {({ isActive }) => (
              <>
                {isActive && <span className="absolute left-0 top-1/2 -translate-y-1/2 h-5 w-1 rounded-r-full bg-primary-500" />}
                <Icon size={17} className="shrink-0" />
                {item.label}
              </>
            )}
          </NavLink>
        );
      })}
    </nav>
  );
}

export default function AdminLayout() {
  const { user, logout } = useAuth();
  const { isDark, toggleTheme } = useTheme();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-surface-light dark:bg-surface-dark">
      {/* Desktop sidebar */}
      <aside className="hidden md:flex md:flex-col md:w-64 shrink-0 border-r border-border-light dark:border-border-dark bg-surface-light-raised dark:bg-surface-dark-raised h-screen sticky top-0">
        <div className="flex items-center gap-2 px-5 h-16 border-b border-border-light dark:border-border-dark">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary-500 text-white">
            <FiZap size={16} />
          </span>
          <span className="font-display font-semibold text-sm">Admin Panel</span>
        </div>

        <NavLinks />

        <div className="p-3 border-t border-border-light dark:border-border-dark space-y-1">
          <div className="flex items-center gap-2.5 px-2 py-2 rounded-xl hover:bg-surface-light dark:hover:bg-white/5 transition-colors">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary-500 text-white text-xs font-semibold">
              {user?.name?.[0]?.toUpperCase() ?? '?'}
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-medium truncate">{user?.name ?? 'Admin'}</p>
              <p className="text-xs text-ink-light-muted dark:text-ink-dark-muted truncate">{user?.email}</p>
            </div>
            <button
              type="button"
              onClick={logout}
              aria-label="Log out"
              className="shrink-0 p-1.5 rounded-lg text-ink-light-muted dark:text-ink-dark-muted hover:bg-danger/10 hover:text-danger transition-colors"
            >
              <FiLogOut size={16} />
            </button>
          </div>
        </div>
      </aside>

      {/* Mobile drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 z-40 bg-ink-light/40 dark:bg-black/60 md:hidden"
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'tween', duration: 0.22 }}
              className="fixed inset-y-0 left-0 z-50 w-72 bg-surface-light-raised dark:bg-surface-dark-raised flex flex-col md:hidden"
            >
              <div className="flex items-center justify-between px-5 h-16 border-b border-border-light dark:border-border-dark">
                <span className="font-display font-semibold text-sm">Admin Panel</span>
                <button type="button" onClick={() => setIsMobileMenuOpen(false)} aria-label="Close menu">
                  <FiX size={20} />
                </button>
              </div>
              <NavLinks onNavigate={() => setIsMobileMenuOpen(false)} />
              <div className="p-3 border-t border-border-light dark:border-border-dark">
                <button
                  type="button"
                  onClick={logout}
                  className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm text-danger hover:bg-danger/10 transition-colors"
                >
                  <FiLogOut size={16} /> Log out
                </button>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Main content */}
      <div className="flex-1 min-w-0 flex flex-col">
        <header className="sticky top-0 z-30 h-16 border-b border-border-light dark:border-border-dark bg-surface-light-raised/80 dark:bg-surface-dark-raised/80 backdrop-blur flex items-center gap-3 px-4 sm:px-6">
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen(true)}
            aria-label="Open menu"
            className="md:hidden p-2 -ml-2 text-ink-light-muted dark:text-ink-dark-muted"
          >
            <FiMenu size={20} />
          </button>
          <p className="text-sm font-medium text-ink-light-muted dark:text-ink-dark-muted">Admin</p>
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle dark mode"
            className="ml-auto p-2 rounded-lg text-ink-light-muted dark:text-ink-dark-muted hover:bg-primary-50 dark:hover:bg-primary-900/30 transition-colors"
          >
            {isDark ? <FiSun size={18} /> : <FiMoon size={18} />}
          </button>
        </header>
        <main className="flex-1 p-4 sm:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}