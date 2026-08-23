import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiLock, FiMail, FiUser } from 'react-icons/fi';
import { useAuth } from '../hooks/useAuth';
import { useNotification } from '../../../context/NotificationContext';
import { ROUTES } from '../../../constants/routes.constants';
import { validateForm, validators } from '../../../utils/validators';
import Input from '../../../components/common/Input/Input';
import Button from '../../../components/common/Button/Button';
import Card from '../../../components/common/Card/Card';

const rules = {
  name: [(v) => validators.isRequired(v) || 'Name is required.'],
  email: [
    (v) => validators.isRequired(v) || 'Email is required.',
    (v) => validators.isEmail(v) || 'Enter a valid email address.',
  ],
  password: [
    (v) => validators.isRequired(v) || 'Password is required.',
    (v) => validators.minLength(v, 8) || 'Password must be at least 8 characters.',
  ],
  passwordConfirmation: [
    (v) => validators.isRequired(v) || 'Please confirm your password.',
    (v, all) => validators.passwordsMatch(all.password, v) || 'Passwords do not match.',
  ],
};

export default function Register() {
  const { register } = useAuth();
  const { error: notifyError } = useNotification();
  const navigate = useNavigate();

  const [values, setValues] = useState({ name: '', email: '', password: '', passwordConfirmation: '' });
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
      await register(values);
      navigate(ROUTES.DASHBOARD, { replace: true });
    } catch (err) {
      // Surface field-level errors from the backend (e.g. "email already registered") if present.
      if (err.errors) setErrors((prev) => ({ ...prev, ...err.errors }));
      notifyError(err.message || 'Could not create your account.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center p-6">
      <Card className="w-full max-w-sm" padding="lg">
        <h1 className="text-xl mb-1">Create your account</h1>
        <p className="text-sm text-ink-light-muted dark:text-ink-dark-muted mb-6">
          Start using AI Chat, the Email Writer, and more.
        </p>

        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          <Input
            label="Full name"
            leftIcon={<FiUser size={16} />}
            value={values.name}
            onChange={handleChange('name')}
            error={errors.name}
            autoComplete="name"
          />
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
            hint={!errors.password ? 'At least 8 characters.' : undefined}
            autoComplete="new-password"
          />
          <Input
            label="Confirm password"
            type="password"
            leftIcon={<FiLock size={16} />}
            value={values.passwordConfirmation}
            onChange={handleChange('passwordConfirmation')}
            error={errors.passwordConfirmation}
            autoComplete="new-password"
          />

          <Button type="submit" variant="primary" className="w-full" isLoading={isSubmitting}>
            Create account
          </Button>
        </form>

        <p className="mt-6 text-center text-sm text-ink-light-muted dark:text-ink-dark-muted">
          Already have an account?{' '}
          <Link to={ROUTES.LOGIN} className="text-primary-600 dark:text-primary-400 hover:underline">
            Log in
          </Link>
        </p>
      </Card>
    </div>
  );
}
