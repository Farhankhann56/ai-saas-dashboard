import { useEffect, useState } from 'react';
import { siteSettingsApi } from '../api/siteSettingsApi';
import { useNotification } from '../../../../context/NotificationContext';
import Card from '../../../../components/common/Card/Card';
import Input from '../../../../components/common/Input/Input';
import Switch from '../../../../components/common/Switch/Switch';
import Button from '../../../../components/common/Button/Button';
import Spinner from '../../../../components/common/Spinner/Spinner';

export default function SiteSettings() {
  const { success, error: notifyError } = useNotification();
  const [values, setValues] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    siteSettingsApi
      .get()
      .then((res) => setValues(res.data))
      .catch((err) => notifyError(err.message || 'Could not load site settings.'))
      .finally(() => setIsLoading(false));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleChange = (field) => (e) => setValues((prev) => ({ ...prev, [field]: e.target.value }));

  const handleSave = async (e) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      const response = await siteSettingsApi.update({
        ...values,
        defaultRequestLimit: Number(values.defaultRequestLimit),
      });
      setValues(response.data);
      success('Site settings updated.');
    } catch (err) {
      notifyError(err.message || 'Could not save site settings.');
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading || !values) {
    return (
      <div className="flex justify-center py-24">
        <Spinner size="lg" />
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div>
        <h1 className="text-xl">Site Settings</h1>
        <p className="text-sm text-ink-light-muted dark:text-ink-dark-muted">
          Global settings that affect the whole platform.
        </p>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        <Card padding="lg" className="space-y-4">
          <Input label="Site name" value={values.siteName} onChange={handleChange('siteName')} />
          <Input label="Support email" type="email" value={values.supportEmail} onChange={handleChange('supportEmail')} />
          <Input
            label="Default request limit (Free plan)"
            type="number"
            min={1}
            value={values.defaultRequestLimit}
            onChange={handleChange('defaultRequestLimit')}
            hint="How many AI requests per month a new Free-plan user gets."
          />
        </Card>

        <Card padding="lg">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-sm font-semibold mb-1">Maintenance mode</h2>
              <p className="text-xs text-ink-light-muted dark:text-ink-dark-muted max-w-sm">
                When on, only admins should be able to use the dashboard (enforcing this on every route is a follow-up — this flag is stored and ready to wire in).
              </p>
            </div>
            <Switch
              checked={values.maintenanceMode}
              onChange={(next) => setValues((prev) => ({ ...prev, maintenanceMode: next }))}
            />
          </div>
        </Card>

        <Button type="submit" variant="primary" isLoading={isSaving}>Save changes</Button>
      </form>
    </div>
  );
}