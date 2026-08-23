import { NavLink } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { FiLogOut, FiX, FiZap } from 'react-icons/fi';
import { DASHBOARD_NAV_ITEMS } from '../dashboardNavItems';
import { useAuth } from '../../../features/auth/hooks/useAuth';
import { ROUTES } from '../../../constants/routes.constants';

export default function MobileMenu({ isOpen, onClose }) {
  const { user, logout } = useAuth();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-40 bg-ink-light/40 dark:bg-black/60 md:hidden"
            aria-hidden="true"
          />
          <motion.aside
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'tween', duration: 0.22 }}
            className="fixed inset-y-0 left-0 z-50 w-72 bg-surface-light-raised dark:bg-surface-dark-raised flex flex-col md:hidden"
          >
            <div className="flex items-center justify-between px-5 h-16 border-b border-border-light dark:border-border-dark">
              <NavLink to={ROUTES.DASHBOARD} onClick={onClose} className="flex items-center gap-2">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary-500 text-white">
                  <FiZap size={16} />
                </span>
                <span className="font-display font-semibold text-sm">AI SaaS Dashboard</span>
              </NavLink>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close menu"
                className="p-2 text-ink-light-muted dark:text-ink-dark-muted"
              >
                <FiX size={20} />
              </button>
            </div>

            <nav className="flex-1 overflow-y-auto scrollbar-thin py-4 px-3 space-y-0.5">
              {DASHBOARD_NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.end}
                    onClick={onClose}
                    className={({ isActive }) => `
                      flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors
                      ${isActive
                        ? 'bg-primary-50 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400'
                        : 'text-ink-light-muted dark:text-ink-dark-muted hover:bg-surface-light dark:hover:bg-white/5'}
                    `}
                  >
                    <Icon size={17} className="shrink-0" />
                    {item.label}
                  </NavLink>
                );
              })}
            </nav>

            <div className="p-3 border-t border-border-light dark:border-border-dark">
              <div className="flex items-center gap-2.5 px-2 py-2 rounded-xl">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary-500 text-white text-xs font-semibold">
                  {user?.name?.[0]?.toUpperCase() ?? '?'}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium truncate">{user?.name ?? 'User'}</p>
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
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
