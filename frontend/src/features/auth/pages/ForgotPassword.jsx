import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiMail } from 'react-icons/fi';
import { authApi } from '../api/authApi';
import { useNotification } from '../../../context/NotificationContext';
import { ROUTES } from '../../../constants/routes.constants';
import { validateForm, validators } from '../../../utils/validators';
import Input from '../../../components/common/Input/Input';
import Button from '../../../components/common/Button/Button';
import Card from '../../../components/common/Card/Card';

const rules = {
  email: [
    (v) => validators.isRequired(v) || 'Email is required.',
    (v) => validators.isEmail(v) || 'Enter a valid email address.',
  ],
};

export default function ForgotPassword() {
  const { success, error: notifyError } = useNotification();
  const [email, setEmail] = useState('');
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSent, setIsSent] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validateForm({ email }, rules);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setIsSubmitting(true);
    try {
      await authApi.forgotPassword({ email });
      setIsSent(true);
      success('If that email is registered, a reset link has been sent.');
    } catch (err) {
      notifyError(err.message || 'Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center p-6">
      <Card className="w-full max-w-sm" padding="lg">
        <h1 className="text-xl mb-1">Reset your password</h1>
        <p className="text-sm text-ink-light-muted dark:text-ink-dark-muted mb-6">
          Enter your email and we&apos;ll send you a link to reset your password.
        </p>

        {isSent ? (
          <div className="text-sm text-ink-light dark:text-ink-dark">
            Check your inbox for a reset link. It expires in 30 minutes.
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <Input
              label="Email address"
              type="email"
              leftIcon={<FiMail size={16} />}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              error={errors.email}
              autoComplete="email"
            />
            <Button type="submit" variant="primary" className="w-full" isLoading={isSubmitting}>
              Send reset link
            </Button>
          </form>
        )}

        <p className="mt-6 text-center text-sm text-ink-light-muted dark:text-ink-dark-muted">
          Remembered it after all?{' '}
          <Link to={ROUTES.LOGIN} className="text-primary-600 dark:text-primary-400 hover:underline">
            Back to log in
          </Link>
        </p>
      </Card>
    </div>
  );
}
