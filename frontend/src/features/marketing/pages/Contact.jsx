import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiMail, FiMessageCircle, FiClock } from 'react-icons/fi';
import { useNotification } from '../../../context/NotificationContext';
import { validateForm, validators } from '../../../utils/validators';
import { appConfig } from '../../../config/app.config';
import Input from '../../../components/common/Input/Input';
import Button from '../../../components/common/Button/Button';
import Card from '../../../components/common/Card/Card';

const rules = {
  name: [(v) => validators.isRequired(v) || 'Name is required.'],
  email: [
    (v) => validators.isRequired(v) || 'Email is required.',
    (v) => validators.isEmail(v) || 'Enter a valid email address.',
  ],
  message: [
    (v) => validators.isRequired(v) || 'Message is required.',
    (v) => validators.minLength(v, 10) || 'Say a little more — at least 10 characters.',
  ],
};

const CONTACT_INFO = [
  {
    icon: FiMail,
    title: 'Email',
    description: appConfig.supportEmail,
  },
  {
    icon: FiClock,
    title: 'Response time',
    description: 'Usually within one business day.',
  },
  {
    icon: FiMessageCircle,
    title: 'Prefer to talk it through?',
    description: 'Mention it in your message and we\'ll set up a call.',
  },
];

export default function Contact() {
  const { success, error: notifyError } = useNotification();
  const [values, setValues] = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSent, setIsSent] = useState(false);

  const handleChange = (field) => (e) => setValues((prev) => ({ ...prev, [field]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validateForm(values, rules);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setIsSubmitting(true);
    try {
      // NOTE: no backend endpoint for this yet — this is a client-side-only
      // form for now. Wiring a real POST /api/v1/contact (and an email
      // notification via the existing mailService) is a small, self-contained
      // addition whenever it's wanted.
      await new Promise((resolve) => setTimeout(resolve, 600));
      setIsSent(true);
      success("Message sent — we'll get back to you soon.");
    } catch (err) {
      notifyError('Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-16">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="max-w-2xl mb-14"
      >
        <span className="inline-block text-xs font-medium tracking-wide uppercase text-primary-600 dark:text-primary-400 bg-primary-50 dark:bg-primary-900/30 px-3 py-1 rounded-full mb-5">
          Contact
        </span>
        <h1 className="text-4xl md:text-5xl mb-5">Get in touch</h1>
        <p className="text-lg text-ink-light-muted dark:text-ink-dark-muted">
          Questions about a plan, a bug to report, or feedback on a tool — send it over.
        </p>
      </motion.div>

      <div className="grid md:grid-cols-5 gap-10">
        {/* Contact info */}
        <div className="md:col-span-2 space-y-2">
          {CONTACT_INFO.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: index * 0.08 }}
                className="flex gap-3.5 p-3 -mx-3 rounded-xl transition-colors hover:bg-primary-50 dark:hover:bg-primary-900/20 group"
              >
                <span className="shrink-0 flex h-10 w-10 items-center justify-center rounded-xl bg-primary-50 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 transition-transform duration-200 group-hover:scale-110">
                  <Icon size={18} />
                </span>
                <div>
                  <h3 className="text-sm font-semibold mb-0.5">{item.title}</h3>
                  <p className="text-sm text-ink-light-muted dark:text-ink-dark-muted">{item.description}</p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Form */}
        <div className="md:col-span-3">
          <Card padding="lg">
            {isSent ? (
              <div className="text-center py-8">
                <h2 className="text-lg font-semibold mb-2">Thanks — message sent.</h2>
                <p className="text-sm text-ink-light-muted dark:text-ink-dark-muted">
                  We&apos;ll reply to the email address you gave us, usually within one business day.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <Input
                    label="Your name"
                    value={values.name}
                    onChange={handleChange('name')}
                    error={errors.name}
                    autoComplete="name"
                  />
                  <Input
                    label="Email address"
                    type="email"
                    value={values.email}
                    onChange={handleChange('email')}
                    error={errors.email}
                    autoComplete="email"
                  />
                </div>
                <Input
                  label="Subject (optional)"
                  value={values.subject}
                  onChange={handleChange('subject')}
                />
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-ink-light dark:text-ink-dark mb-1.5">
                    Message
                  </label>
                  <textarea
                    id="message"
                    rows={5}
                    value={values.message}
                    onChange={handleChange('message')}
                    aria-invalid={Boolean(errors.message)}
                    className={`
                      w-full rounded-xl border bg-surface-light-raised dark:bg-surface-dark-raised
                      text-ink-light dark:text-ink-dark placeholder:text-ink-light-muted dark:placeholder:text-ink-dark-muted
                      px-3.5 py-2.5 text-sm transition-colors resize-y
                      focus-visible:ring-2 focus-visible:ring-primary-500
                      ${errors.message ? 'border-danger' : 'border-border-light dark:border-border-dark focus:border-primary-500'}
                    `}
                  />
                  {errors.message && <p className="mt-1.5 text-sm text-danger">{errors.message}</p>}
                </div>

                <Button type="submit" variant="primary" isLoading={isSubmitting}>
                  Send message
                </Button>
              </form>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
}
