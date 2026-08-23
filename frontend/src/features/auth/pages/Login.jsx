import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { FiLock, FiMail } from 'react-icons/fi';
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

export default function Login() {
  const { login } = useAuth();
  const { error: notifyError } = useNotification();
  const navigate = useNavigate();
  const location = useLocation();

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
      await login(values);
      const redirectTo = location.state?.from?.pathname || ROUTES.DASHBOARD;
      navigate(redirectTo, { replace: true });
    } catch (err) {
      notifyError(err.message || 'Could not log in. Please check your credentials.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center p-6">
      <Card className="w-full max-w-sm" padding="lg">
        <h1 className="text-xl mb-1">Welcome back</h1>
        <p className="text-sm text-ink-light-muted dark:text-ink-dark-muted mb-6">
          Log in to continue to your dashboard.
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

          <div className="flex justify-end -mt-2">
            <Link to={ROUTES.FORGOT_PASSWORD} className="text-sm text-primary-600 dark:text-primary-400 hover:underline">
              Forgot password?
            </Link>
          </div>

          <Button type="submit" variant="primary" className="w-full" isLoading={isSubmitting}>
            Log in
          </Button>
        </form>

        <p className="mt-6 text-center text-sm text-ink-light-muted dark:text-ink-dark-muted">
          Don&apos;t have an account?{' '}
          <Link to={ROUTES.REGISTER} className="text-primary-600 dark:text-primary-400 hover:underline">
            Sign up
          </Link>
        </p>
        <p className="mt-3 text-center text-xs text-ink-light-muted dark:text-ink-dark-muted">
          <Link to={ROUTES.ADMIN_LOGIN} className="hover:underline">
            Admin? Log in here →
          </Link>
        </p>
        
      </Card>
    </div>
  );
}
