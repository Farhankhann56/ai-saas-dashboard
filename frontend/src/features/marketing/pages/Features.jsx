import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiArrowRight, FiCheck } from 'react-icons/fi';
import { ROUTES } from '../../../constants/routes.constants';
import Button from '../../../components/common/Button/Button';
import Card from '../../../components/common/Card/Card';
import { TOOL_SHOWCASE } from '../components/toolShowcaseData';
import { PLATFORM_FEATURES } from '../components/platformFeaturesData';

function ToolSection({ tool, index }) {
  const Icon = tool.icon;
  const isReversed = index % 2 === 1;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.4 }}
      className={`flex flex-col ${isReversed ? 'md:flex-row-reverse' : 'md:flex-row'} items-center gap-10 md:gap-16 py-14`}
    >
      <div className="flex-1 max-w-md">
        <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-50 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 mb-5">
          <Icon size={26} />
        </span>
        <h2 className="text-2xl mb-2">{tool.label}</h2>
        <p className="text-ink-light-muted dark:text-ink-dark-muted mb-5">{tool.tagline}</p>
        <ul className="space-y-3">
          {tool.capabilities.map((capability) => (
            <li key={capability} className="flex gap-2.5 text-sm">
              <FiCheck className="shrink-0 mt-0.5 text-success" size={16} />
              <span className="text-ink-light dark:text-ink-dark">{capability}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Decorative visual side — deliberately quiet (a soft icon treatment,
          not a repeat of the hero's live demo) so the animated ToolSwitcherDemo
          on Home stays the one signature moment in the product. */}
      <div className="flex-1 w-full max-w-md">
        <div className="aspect-[4/3] rounded-2xl bg-gradient-to-br from-primary-50 to-accent-400/10 dark:from-primary-900/20 dark:to-accent-500/10 border border-border-light dark:border-border-dark flex items-center justify-center">
          <Icon size={72} className="text-primary-300 dark:text-primary-700" />
        </div>
      </div>
    </motion.div>
  );
}

export default function Features() {
  return (
    <div>
      {/* Page header */}
      <section className="max-w-3xl mx-auto px-4 sm:px-6 pt-16 pb-8 text-center">
        <span className="inline-block text-xs font-medium tracking-wide uppercase text-primary-600 dark:text-primary-400 bg-primary-50 dark:bg-primary-900/30 px-3 py-1 rounded-full mb-5">
          Features
        </span>
        <h1 className="text-4xl md:text-5xl mb-5">Everything you need, nothing you don&apos;t</h1>
        <p className="text-lg text-ink-light-muted dark:text-ink-dark-muted">
          Five focused AI tools, one dashboard to hold them — plus the small things
          that make it pleasant to use every day.
        </p>
      </section>

      {/* Tool sections */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 divide-y divide-border-light dark:divide-border-dark">
        {TOOL_SHOWCASE.map((tool, index) => (
          <ToolSection key={tool.slug} tool={tool} index={index} />
        ))}
      </section>

      {/* Also included */}
      <section className="border-t border-border-light dark:border-border-dark bg-surface-light-raised dark:bg-surface-dark/40">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-20">
          <div className="mb-10 max-w-xl">
            <span className="text-xs font-medium tracking-wide uppercase text-primary-600 dark:text-primary-400">
              Also included
            </span>
            <h2 className="text-2xl md:text-3xl mt-2">The small things that add up</h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {PLATFORM_FEATURES.map((feature) => {
              const Icon = feature.icon;
              return (
                <Card key={feature.title} padding="md">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-50 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 mb-4">
                    <Icon size={18} />
                  </span>
                  <h3 className="text-base font-semibold mb-1.5">{feature.title}</h3>
                  <p className="text-sm text-ink-light-muted dark:text-ink-dark-muted">{feature.description}</p>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA band */}
      <section className="border-t border-border-light dark:border-border-dark">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 text-center">
          <h2 className="text-2xl md:text-3xl mb-4">See it in your own dashboard</h2>
          <p className="text-ink-light-muted dark:text-ink-dark-muted mb-8 max-w-md mx-auto">
            Every tool above is free to try — no credit card required.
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
