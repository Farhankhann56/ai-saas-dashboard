import { useRef, useState } from 'react';
import { FiCamera } from 'react-icons/fi';
import { profileApi } from '../api/profileApi';
import { useAuth } from '../../auth/hooks/useAuth';
import { useNotification } from '../../../context/NotificationContext';
import { validateForm, validators } from '../../../utils/validators';
import { env } from '../../../config/env.config';
import Card from '../../../components/common/Card/Card';
import Input from '../../../components/common/Input/Input';
import Button from '../../../components/common/Button/Button';

// avatarUrl from the API is a relative path (e.g. /uploads/avatars/x.jpg) —
// prefix it with the backend's origin (not the /api/v1 base) to load it.
const backendOrigin = env.apiBaseUrl.replace(/\/api\/v1\/?$/, '');

const profileRules = {
  name: [(v) => validators.isRequired(v) || 'Name is required.'],
  email: [
    (v) => validators.isRequired(v) || 'Email is required.',
    (v) => validators.isEmail(v) || 'Enter a valid email address.',
  ],
};

const passwordRules = {
  currentPassword: [(v) => validators.isRequired(v) || 'Current password is required.'],
  newPassword: [
    (v) => validators.isRequired(v) || 'New password is required.',
    (v) => validators.minLength(v, 8) || 'Must be at least 8 characters.',
  ],
  newPasswordConfirmation: [
    (v) => validators.isRequired(v) || 'Please confirm your new password.',
    (v, all) => validators.passwordsMatch(all.newPassword, v) || 'Passwords do not match.',
  ],
};

export default function Profile() {
  const { user, setUser } = useAuth();
  const { success, error: notifyError } = useNotification();
  const fileInputRef = useRef(null);

  const [profileValues, setProfileValues] = useState({ name: user?.name ?? '', email: user?.email ?? '' });
  const [profileErrors, setProfileErrors] = useState({});
  const [isSavingProfile, setIsSavingProfile] = useState(false);

  const [passwordValues, setPasswordValues] = useState({ currentPassword: '', newPassword: '', newPasswordConfirmation: '' });
  const [passwordErrors, setPasswordErrors] = useState({});
  const [isSavingPassword, setIsSavingPassword] = useState(false);

  const [isUploadingAvatar, setIsUploadingAvatar] = useState(false);

  const handleProfileChange = (field) => (e) => setProfileValues((prev) => ({ ...prev, [field]: e.target.value }));
  const handlePasswordChange = (field) => (e) => setPasswordValues((prev) => ({ ...prev, [field]: e.target.value }));

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    const errors = validateForm(profileValues, profileRules);
    setProfileErrors(errors);
    if (Object.keys(errors).length > 0) return;

    setIsSavingProfile(true);
    try {
      const response = await profileApi.update(profileValues);
      setUser(response.data);
      success('Profile updated.');
    } catch (err) {
      if (err.errors) setProfileErrors((prev) => ({ ...prev, ...err.errors }));
      notifyError(err.message || 'Could not update your profile.');
    } finally {
      setIsSavingProfile(false);
    }
  };

  const handleSavePassword = async (e) => {
    e.preventDefault();
    const errors = validateForm(passwordValues, passwordRules);
    setPasswordErrors(errors);
    if (Object.keys(errors).length > 0) return;

    setIsSavingPassword(true);
    try {
      await profileApi.changePassword(passwordValues);
      setPasswordValues({ currentPassword: '', newPassword: '', newPasswordConfirmation: '' });
      success('Password changed.');
    } catch (err) {
      notifyError(err.message || 'Could not change your password.');
    } finally {
      setIsSavingPassword(false);
    }
  };

  const handleAvatarSelect = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploadingAvatar(true);
    try {
      const response = await profileApi.uploadAvatar(file);
      setUser(response.data);
      success('Avatar updated.');
    } catch (err) {
      notifyError(err.message || 'Could not upload the avatar.');
    } finally {
      setIsUploadingAvatar(false);
      e.target.value = '';
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div>
        <h1 className="text-xl">Profile</h1>
        <p className="text-sm text-ink-light-muted dark:text-ink-dark-muted">
          Update your account details and password.
        </p>
      </div>

      {/* Avatar */}
      <Card padding="lg" className="flex items-center gap-5">
        <div className="relative">
          {user?.avatarUrl ? (
            <img
              src={`${backendOrigin}${user.avatarUrl}`}
              alt="Your avatar"
              className="h-16 w-16 rounded-full object-cover border border-border-light dark:border-border-dark"
            />
          ) : (
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-primary-500 text-white text-xl font-semibold">
              {user?.name?.[0]?.toUpperCase() ?? '?'}
            </span>
          )}
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            aria-label="Change avatar"
            className="absolute -bottom-1 -right-1 flex h-6 w-6 items-center justify-center rounded-full bg-surface-light-raised dark:bg-surface-dark-raised border border-border-light dark:border-border-dark text-ink-light-muted dark:text-ink-dark-muted hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
          >
            <FiCamera size={12} />
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={handleAvatarSelect}
            className="hidden"
          />
        </div>
        <div>
          <p className="text-sm font-medium">{user?.name}</p>
          <p className="text-xs text-ink-light-muted dark:text-ink-dark-muted">
            {isUploadingAvatar ? 'Uploading...' : 'JPEG, PNG, or WebP. Max 2MB.'}
          </p>
        </div>
      </Card>

      {/* Profile details */}
      <Card padding="lg">
        <h2 className="text-sm font-semibold mb-4">Account details</h2>
        <form onSubmit={handleSaveProfile} noValidate className="space-y-4">
          <Input label="Full name" value={profileValues.name} onChange={handleProfileChange('name')} error={profileErrors.name} />
          <Input label="Email address" type="email" value={profileValues.email} onChange={handleProfileChange('email')} error={profileErrors.email} />
          <Button type="submit" variant="primary" isLoading={isSavingProfile}>Save changes</Button>
        </form>
      </Card>

      {/* Change password */}
      <Card padding="lg">
        <h2 className="text-sm font-semibold mb-4">Change password</h2>
        <form onSubmit={handleSavePassword} noValidate className="space-y-4">
          <Input
            label="Current password"
            type="password"
            value={passwordValues.currentPassword}
            onChange={handlePasswordChange('currentPassword')}
            error={passwordErrors.currentPassword}
          />
          <Input
            label="New password"
            type="password"
            value={passwordValues.newPassword}
            onChange={handlePasswordChange('newPassword')}
            error={passwordErrors.newPassword}
          />
          <Input
            label="Confirm new password"
            type="password"
            value={passwordValues.newPasswordConfirmation}
            onChange={handlePasswordChange('newPasswordConfirmation')}
            error={passwordErrors.newPasswordConfirmation}
          />
          <Button type="submit" variant="primary" isLoading={isSavingPassword}>Update password</Button>
        </form>
      </Card>
    </div>
  );
}