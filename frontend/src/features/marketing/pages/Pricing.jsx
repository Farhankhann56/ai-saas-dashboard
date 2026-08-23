import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiCheck } from 'react-icons/fi';
import { ROUTES } from '../../../constants/routes.constants';
import Button from '../../../components/common/Button/Button';
import Card from '../../../components/common/Card/Card';
import Badge from '../../../components/common/Badge/Badge';
import { PRICING_PLANS } from '../components/pricingPlansData';

const FAQS = [
  {
    question: 'Can I change plans later?',
    answer: 'Yes — upgrade or downgrade anytime from Settings. Changes apply to your next billing cycle.',
  },
  {
    question: "What happens if I go over my request limit?",
    answer: "You'll be prompted to upgrade. Nothing you've already created is lost or locked.",
  },
  {
    question: 'Is there a free trial for Pro?',
    answer: 'Yes, 14 days, no credit card required. You can cancel before it ends and pay nothing.',
  },
  {
    question: 'Can I cancel anytime?',
    answer: 'Yes, cancel from Settings whenever you like — no questions asked.',
  },
];

function PlanCard({ plan, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.35, delay: index * 0.08 }}
      className="h-full"
    >
      <Card
        padding="lg"
        className={`
          flex flex-col h-full transition-all duration-200
          ${plan.isHighlighted
            ? 'border-primary-500 border-2 relative md:-translate-y-2 hover:md:-translate-y-3 hover:shadow-raised'
            : 'hover:-translate-y-1 hover:shadow-raised hover:border-primary-300 dark:hover:border-primary-700'}
        `}
      >
        {plan.isHighlighted && (
          <Badge variant="primary" className="absolute -top-3 left-6">
            Most popular
          </Badge>
        )}

        <h2 className="text-lg font-semibold">{plan.name}</h2>
        <p className="text-sm text-ink-light-muted dark:text-ink-dark-muted mt-1 mb-5">{plan.description}</p>

        <div className="mb-5">
          <span className="text-3xl font-display font-semibold">
            ${plan.price.toFixed(2).replace(/\.00$/, '')}
          </span>
          <span className="text-sm text-ink-light-muted dark:text-ink-dark-muted">/month</span>
          <p className="text-xs text-ink-light-muted dark:text-ink-dark-muted mt-1">{plan.requestLimit}</p>
        </div>

        <ul className="space-y-2.5 mb-8 flex-1">
          {plan.features.map((feature) => (
            <li key={feature} className="flex gap-2.5 text-sm group">
              <FiCheck className="shrink-0 mt-0.5 text-success transition-transform duration-150 group-hover:scale-125" size={16} />
              <span>{feature}</span>
            </li>
          ))}
        </ul>

        <Link to={ROUTES.REGISTER}>
          <Button variant={plan.isHighlighted ? 'primary' : 'secondary'} className="w-full">
            {plan.cta}
          </Button>
        </Link>
      </Card>
    </motion.div>
  );
}

export default function Pricing() {
  return (
    <div>
      {/* Page header */}
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="max-w-3xl mx-auto px-4 sm:px-6 pt-16 pb-12 text-center"
      >
        <span className="inline-block text-xs font-medium tracking-wide uppercase text-primary-600 dark:text-primary-400 bg-primary-50 dark:bg-primary-900/30 px-3 py-1 rounded-full mb-5">
          Pricing
        </span>
        <h1 className="text-4xl md:text-5xl mb-5">Simple pricing, no surprises</h1>
        <p className="text-lg text-ink-light-muted dark:text-ink-dark-muted">
          Start free. Upgrade only when you actually need more requests.
        </p>
      </motion.section>

      {/* Plan cards */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 pb-24">
        <div className="grid md:grid-cols-3 gap-6 md:gap-6 items-stretch">
          {PRICING_PLANS.map((plan, index) => (
            <PlanCard key={plan.name} plan={plan} index={index} />
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="border-t border-border-light dark:border-border-dark">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-20">
          <h2 className="text-2xl md:text-3xl mb-10 text-center">Questions about billing</h2>
          <div className="grid sm:grid-cols-2 gap-x-10 gap-y-8">
            {FAQS.map((faq) => (
              <div key={faq.question} className="group">
                <h3 className="text-sm font-semibold mb-1.5 transition-colors group-hover:text-primary-600 dark:group-hover:text-primary-400">{faq.question}</h3>
                <p className="text-sm text-ink-light-muted dark:text-ink-dark-muted">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
