import { useState } from 'react';
import { Link, Outlet } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { FiMenu, FiMoon, FiSun, FiX, FiZap } from 'react-icons/fi';
import { useTheme } from '../context/ThemeContext';
import { ROUTES } from '../constants/routes.constants';
import Button from '../components/common/Button/Button';

const NAV_LINKS = [
  { to: ROUTES.FEATURES, label: 'Features' },
  { to: ROUTES.PRICING, label: 'Pricing' },
  { to: ROUTES.ABOUT, label: 'About' },
  { to: ROUTES.CONTACT, label: 'Contact' },
];

export default function PublicLayout() {
  const { isDark, toggleTheme } = useTheme();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col overflow-x-hidden">
      <header className="sticky top-0 z-40 border-b border-border-light dark:border-border-dark bg-surface-light-raised/80 dark:bg-surface-dark-raised/80 backdrop-blur">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <Link to={ROUTES.HOME} className="flex items-center gap-2 shrink-0">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary-500 text-white">
              <FiZap size={16} />
            </span>
            <span className="font-display font-semibold">AI SaaS Dashboard</span>
          </Link>

          <nav className="hidden md:flex items-center gap-6 text-sm text-ink-light-muted dark:text-ink-dark-muted">
            {NAV_LINKS.map((link) => (
              <Link key={link.to} to={link.to} className="hover:text-ink-light dark:hover:text-ink-dark">
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle dark mode"
              className="p-2 rounded-lg text-ink-light-muted dark:text-ink-dark-muted hover:bg-primary-50 dark:hover:bg-primary-900/30"
            >
              {isDark ? <FiSun size={18} /> : <FiMoon size={18} />}
            </button>

            <div className="hidden sm:flex items-center gap-2">
              <Link to={ROUTES.LOGIN}>
                <Button variant="ghost" size="sm">Log in</Button>
              </Link>
              <Link to={ROUTES.REGISTER}>
                <Button variant="primary" size="sm">Sign up</Button>
              </Link>
            </div>

            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(true)}
              aria-label="Open menu"
              className="md:hidden p-2 -mr-2 text-ink-light-muted dark:text-ink-dark-muted"
            >
              <FiMenu size={20} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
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
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.22 }}
              className="fixed inset-y-0 right-0 z-50 w-72 max-w-[85vw] bg-surface-light-raised dark:bg-surface-dark-raised flex flex-col md:hidden"
            >
              <div className="flex items-center justify-between px-5 h-16 border-b border-border-light dark:border-border-dark">
                <span className="font-display font-semibold text-sm">Menu</span>
                <button
                  type="button"
                  onClick={() => setIsMobileMenuOpen(false)}
                  aria-label="Close menu"
                  className="p-2 -mr-2 text-ink-light-muted dark:text-ink-dark-muted"
                >
                  <FiX size={20} />
                </button>
              </div>

              <nav className="flex-1 py-4 px-3 space-y-0.5">
                {NAV_LINKS.map((link) => (
                  <Link
                    key={link.to}
                    to={link.to}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block px-3 py-2.5 rounded-xl text-sm font-medium text-ink-light-muted dark:text-ink-dark-muted hover:bg-surface-light dark:hover:bg-white/5 hover:text-ink-light dark:hover:text-ink-dark transition-colors"
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>

              <div className="p-3 border-t border-border-light dark:border-border-dark space-y-2">
                <Link to={ROUTES.LOGIN} onClick={() => setIsMobileMenuOpen(false)} className="block">
                  <Button variant="secondary" className="w-full">Log in</Button>
                </Link>
                <Link to={ROUTES.REGISTER} onClick={() => setIsMobileMenuOpen(false)} className="block">
                  <Button variant="primary" className="w-full">Sign up</Button>
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="border-t border-border-light dark:border-border-dark py-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 text-sm text-ink-light-muted dark:text-ink-dark-muted">
          © {new Date().getFullYear()} AI SaaS Dashboard. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
