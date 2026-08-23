import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiLock, FiMail, FiShield } from 'react-icons/fi';
import { useAuth } from '../hooks/useAuth';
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
  password: [(v) => validators.isRequired(v) || 'Password is required.'],
};

/**
 * Separate from the regular Login page on purpose. Submitting here calls
 * POST /auth/admin-login, which only succeeds for accounts whose stored
 * role is "admin" — everyone else (even with correct credentials) gets a
 * clear "This account does not have admin access" error, not a silent
 * fallback into a regular user session.
 */
export default function AdminLogin() {
  const { loginAsAdmin } = useAuth();
  const { error: notifyError } = useNotification();
  const navigate = useNavigate();

  const [values, setValues] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (field) => (e) => setValues((prev) => ({ ...prev, [field]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validateForm(values, rules);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setIsSubmitting(true);
    try {
      await loginAsAdmin(values);
      navigate(ROUTES.ADMIN_DASHBOARD, { replace: true });
    } catch (err) {
      notifyError(err.message || 'Could not log in as admin.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-surface-light dark:bg-surface-dark">
      <Card className="w-full max-w-sm" padding="lg">
        <div className="flex items-center gap-2 mb-1">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary-500 text-white">
            <FiShield size={16} />
          </span>
          <h1 className="text-xl">Admin login</h1>
        </div>
        <p className="text-sm text-ink-light-muted dark:text-ink-dark-muted mb-6">
          Only accounts with admin access can sign in here.
        </p>

        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          <Input
            label="Email address"
            type="email"
            leftIcon={<FiMail size={16} />}
            value={values.email}
            onChange={handleChange('email')}
            error={errors.email}
            autoComplete="email"
          />
          <Input
            label="Password"
            type="password"
            leftIcon={<FiLock size={16} />}
            value={values.password}
            onChange={handleChange('password')}
            error={errors.password}
            autoComplete="current-password"
          />

          <Button type="submit" variant="primary" className="w-full" isLoading={isSubmitting}>
            Log in as admin
          </Button>
        </form>

        <p className="mt-6 text-center text-sm text-ink-light-muted dark:text-ink-dark-muted">
          Not an admin?{' '}
          <Link to={ROUTES.LOGIN} className="text-primary-600 dark:text-primary-400 hover:underline">
            Go to regular login
          </Link>
        </p>
      </Card>
    </div>
  );
}