import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiArrowRight, FiLayers, FiShuffle, FiLock } from 'react-icons/fi';
import { ROUTES } from '../../../constants/routes.constants';
import Button from '../../../components/common/Button/Button';
import Card from '../../../components/common/Card/Card';

const VALUES = [
  {
    icon: FiLayers,
    title: 'One place, not five tabs',
    description:
      "Every AI tool we use daily lived in a different app with a different login. We built the dashboard we actually wanted: one account, one history, five tools.",
  },
  {
    icon: FiShuffle,
    title: 'Not locked to one AI provider',
    description:
      'The dashboard talks to Gemini, OpenAI, Claude, or OpenRouter through the same interface underneath. If a better model comes along, switching providers doesn\'t mean rebuilding the product.',
  },
  {
    icon: FiLock,
    title: 'Your data stays yours',
    description:
      'Prompts and results are stored so you can search your own history — not to train a model or sell to anyone. Delete anything, anytime.',
  },
];

const TECH_STACK = [
  'React', 'Tailwind CSS', 'Node.js', 'Express', 'MongoDB', 'JWT Auth',
];

export default function About() {
  return (
    <div>
      {/* Page header */}
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="max-w-3xl mx-auto px-4 sm:px-6 pt-16 pb-8 text-center"
      >
        <span className="inline-block text-xs font-medium tracking-wide uppercase text-primary-600 dark:text-primary-400 bg-primary-50 dark:bg-primary-900/30 px-3 py-1 rounded-full mb-5">
          About
        </span>
        <h1 className="text-4xl md:text-5xl mb-5">
          Why we built one dashboard instead of five
        </h1>
      </motion.section>

      {/* Story */}
      <section className="max-w-2xl mx-auto px-4 sm:px-6 pb-16">
        <div className="space-y-5 text-ink-light-muted dark:text-ink-dark-muted leading-relaxed">
          <p>
            Every week looked the same: one tab open for a chat assistant, another
            for a writing tool, a third just to explain a confusing bit of code,
            a fourth to shrink a long document down to something readable. Four
            logins, four histories, and no memory of what any of the others had
            just done.
          </p>
          <p>
            None of that complexity is necessary. The AI SaaS Dashboard is what
            we built instead: one account, one history you can actually search,
            and five focused tools that all speak the same language — because
            they&apos;re all part of the same product, not five separate ones
            stitched together.
          </p>
          <p>
            It&apos;s built to be provider-agnostic on purpose. The AI layer
            underneath is swappable — Gemini today, something else tomorrow —
            without changing anything about how the dashboard looks or works
            for you.
          </p>
        </div>
      </section>

      {/* Values */}
      <section className="border-t border-border-light dark:border-border-dark bg-surface-light-raised dark:bg-surface-dark/40">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-20">
          <div className="grid md:grid-cols-3 gap-5">
            {VALUES.map((value, index) => {
              const Icon = value.icon;
              return (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.35, delay: index * 0.08 }}
                >
                  <Card hoverable padding="md" className="h-full group">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-50 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 mb-4 transition-transform duration-200 group-hover:scale-110 group-hover:rotate-3">
                      <Icon size={18} />
                    </span>
                    <h3 className="text-base font-semibold mb-1.5">{value.title}</h3>
                    <p className="text-sm text-ink-light-muted dark:text-ink-dark-muted">
                      {value.description}
                    </p>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Built with — transparency about the stack */}
      <section className="max-w-3xl mx-auto px-4 sm:px-6 py-16 text-center">
        <h2 className="text-sm font-medium tracking-wide uppercase text-ink-light-muted dark:text-ink-dark-muted mb-6">
          Built with
        </h2>
        <div className="flex flex-wrap justify-center gap-2.5">
          {TECH_STACK.map((tech) => (
            <span
              key={tech}
              className="text-sm px-3.5 py-1.5 rounded-full border border-border-light dark:border-border-dark text-ink-light-muted dark:text-ink-dark-muted transition-all duration-200 hover:border-primary-400 hover:text-primary-600 dark:hover:text-primary-400 hover:-translate-y-0.5 cursor-default"
            >
              {tech}
            </span>
          ))}
        </div>
      </section>

      {/* CTA band */}
      <section className="border-t border-border-light dark:border-border-dark">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 text-center">
          <h2 className="text-2xl md:text-3xl mb-4">Try it yourself</h2>
          <p className="text-ink-light-muted dark:text-ink-dark-muted mb-8 max-w-md mx-auto">
            No credit card required to start on the Free plan.
          </p>
          <Link to={ROUTES.REGISTER}>
            <Button variant="primary" size="lg" rightIcon={<FiArrowRight size={18} />}>
              Create free account
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
