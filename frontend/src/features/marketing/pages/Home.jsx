import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiArrowRight } from 'react-icons/fi';
import { ROUTES } from '../../../constants/routes.constants';
import Button from '../../../components/common/Button/Button';
import Card from '../../../components/common/Card/Card';
import ToolSwitcherDemo from '../components/ToolSwitcherDemo';
import { TOOL_SHOWCASE } from '../components/toolShowcaseData';

const STEPS = [
  {
    number: '01',
    title: 'Pick a tool',
    description: 'Chat, write an email, draft content, explain code, or summarize a document.',
  },
  {
    number: '02',
    title: 'Describe what you need',
    description: 'Type a prompt, paste some text, or start from a template in the Prompt Library.',
  },
  {
    number: '03',
    title: 'Get a polished result',
    description: 'Copy it, save it to History, or keep refining it right in the same conversation.',
  },
];

export default function Home() {
  return (
    <div>
      {/* Hero */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-14 pb-20 md:pt-20 md:pb-28">
        <div className="grid md:grid-cols-2 gap-12 md:gap-8 items-center">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <span className="inline-block text-xs font-medium tracking-wide uppercase text-primary-600 dark:text-primary-400 bg-primary-50 dark:bg-primary-900/30 px-3 py-1 rounded-full mb-5">
              AI SaaS Dashboard
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl leading-[1.15] sm:leading-[1.1] mb-5">
              Five AI tools.
              <br />
              One dashboard.
              <br />
              <span className="text-primary-500">Zero</span> context-switching.
            </h1>
            <p className="text-lg text-ink-light-muted dark:text-ink-dark-muted mb-8 max-w-md">
              Chat, write emails, draft content, explain code, and summarize text —
              all in one place you already know how to use.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link to={ROUTES.REGISTER}>
                <Button variant="primary" size="lg" rightIcon={<FiArrowRight size={18} />}>
                  Start for free
                </Button>
              </Link>
              <Link to={ROUTES.FEATURES}>
                <Button variant="secondary" size="lg">
                  See all features
                </Button>
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
          >
            <ToolSwitcherDemo />
          </motion.div>
        </div>
      </section>

      {/* What's inside */}
      <section className="border-t border-border-light dark:border-border-dark bg-surface-light-raised dark:bg-surface-dark/40">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-20">
          <div className="mb-10 max-w-xl">
            <span className="text-xs font-medium tracking-wide uppercase text-primary-600 dark:text-primary-400">
              What&apos;s inside
            </span>
            <h2 className="text-2xl md:text-3xl mt-2">Every tool, in one place</h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {TOOL_SHOWCASE.map((tool) => {
              const Icon = tool.icon;
              return (
                <Card key={tool.slug} hoverable padding="md">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-50 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 mb-4">
                    <Icon size={18} />
                  </span>
                  <h3 className="text-base font-semibold mb-1.5">{tool.label}</h3>
                  <p className="text-sm text-ink-light-muted dark:text-ink-dark-muted">{tool.tagline}</p>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* How it works — a real sequence, so numbered steps earn their place here */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-20">
        <div className="mb-10 max-w-xl">
          <span className="text-xs font-medium tracking-wide uppercase text-primary-600 dark:text-primary-400">
            How it works
          </span>
          <h2 className="text-2xl md:text-3xl mt-2">From prompt to result in three steps</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {STEPS.map((step) => (
            <div key={step.number}>
              <span className="font-display text-3xl text-primary-200 dark:text-primary-800">
                {step.number}
              </span>
              <h3 className="text-base font-semibold mt-2 mb-1.5">{step.title}</h3>
              <p className="text-sm text-ink-light-muted dark:text-ink-dark-muted">{step.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA band */}
      <section className="border-t border-border-light dark:border-border-dark">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 text-center">
          <h2 className="text-2xl md:text-3xl mb-4">Ready to try it?</h2>
          <p className="text-ink-light-muted dark:text-ink-dark-muted mb-8 max-w-md mx-auto">
            Create a free account and start using every tool on the dashboard today.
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
