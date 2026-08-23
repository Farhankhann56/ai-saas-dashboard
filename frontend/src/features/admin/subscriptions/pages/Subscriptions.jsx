import { useEffect, useState } from 'react';
import { FiCreditCard, FiSearch } from 'react-icons/fi';
import { subscriptionsApi } from '../api/subscriptionsApi';
import { useNotification } from '../../../../context/NotificationContext';
import { useDebounce } from '../../../../hooks/useDebounce';
import { usePagination } from '../../../../hooks/usePagination';
import Card from '../../../../components/common/Card/Card';
import Select from '../../../../components/common/Select/Select';
import Badge from '../../../../components/common/Badge/Badge';
import Spinner from '../../../../components/common/Spinner/Spinner';
import Button from '../../../../components/common/Button/Button';

const PLAN_BADGE_VARIANT = {
  Free: 'neutral',
  Pro: 'primary',
  Enterprise: 'success',
};

export default function Subscriptions() {
  const { success, error: notifyError } = useNotification();
  const pagination = usePagination(10);
  const [search, setSearch] = useState('');
  const [plans, setPlans] = useState([]);
  const [subscribers, setSubscribers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const debouncedSearch = useDebounce(search, 400);
  const planOptions = plans.map((p) => ({ value: p._id, label: `${p.name} — $${p.priceMonthly}/mo` }));

  useEffect(() => {
    subscriptionsApi
      .listPlans()
      .then((res) => setPlans(res.data))
      .catch((err) => notifyError(err.message || 'Could not load plans.'));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    pagination.reset();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedSearch]);

  useEffect(() => {
    setIsLoading(true);
    subscriptionsApi
      .list({ search: debouncedSearch || undefined, page: pagination.page, limit: pagination.pageSize })
      .then((res) => {
        setSubscribers(res.data.items);
        pagination.setTotal(res.data.total);
      })
      .catch((err) => notifyError(err.message || 'Could not load subscribers.'))
      .finally(() => setIsLoading(false));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedSearch, pagination.page]);

  const handlePlanChange = async (userId, planId) => {
    try {
      const response = await subscriptionsApi.updatePlan(userId, planId);
      const updatedPlan = plans.find((p) => p._id === planId) ?? response.data.planId;
      setSubscribers((prev) => prev.map((s) => (s.userId === userId ? { ...s, plan: updatedPlan } : s)));
      success('Plan updated.');
    } catch (err) {
      notifyError(err.message || 'Could not update plan.');
    }
  };

  return (
    <div className="max-w-5xl mx-auto">
      <div className="mb-6">
        <h1 className="text-xl">Subscriptions</h1>
        <p className="text-sm text-ink-light-muted dark:text-ink-dark-muted">
          Every user&apos;s current plan. No billing is wired up yet — changing a plan here just sets it directly.
        </p>
      </div>

      <div className="relative mb-5">
        <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-light-muted dark:text-ink-dark-muted" size={15} />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by name or email..."
          className="w-full max-w-sm rounded-xl border border-border-light dark:border-border-dark bg-surface-light-raised dark:bg-surface-dark-raised pl-9 pr-3 py-2.5 text-sm placeholder:text-ink-light-muted dark:placeholder:text-ink-dark-muted focus-visible:ring-2 focus-visible:ring-primary-500 focus:border-primary-500 transition-colors"
        />
      </div>

      {isLoading ? (
        <div className="flex justify-center py-16">
          <Spinner size="lg" />
        </div>
      ) : subscribers.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 text-center text-ink-light-muted dark:text-ink-dark-muted">
          <FiCreditCard size={28} className="mb-3 opacity-50" />
          <p className="text-sm">No users found.</p>
        </div>
      ) : (
        <div className="space-y-2.5">
          {subscribers.map((sub) => (
            <Card key={sub.userId} padding="sm" className="flex flex-wrap items-center gap-3">
              <div className="flex-1 min-w-[160px]">
                <p className="text-sm font-medium truncate">{sub.name}</p>
                <p className="text-xs text-ink-light-muted dark:text-ink-dark-muted truncate">{sub.email}</p>
              </div>

              <Badge variant={PLAN_BADGE_VARIANT[sub.plan?.name] ?? 'neutral'}>
                {sub.plan?.name ?? 'Free'}
              </Badge>

              <div className="w-56 shrink-0">
                <Select
                  options={planOptions}
                  value={sub.plan?._id ?? ''}
                  onChange={(e) => handlePlanChange(sub.userId, e.target.value)}
                />
              </div>
            </Card>
          ))}
        </div>
      )}

      {pagination.totalPages > 1 && (
        <div className="flex items-center justify-between mt-6">
          <p className="text-xs text-ink-light-muted dark:text-ink-dark-muted">
            Page {pagination.page} of {pagination.totalPages}
          </p>
          <div className="flex gap-2">
            <Button variant="secondary" size="sm" disabled={pagination.page <= 1} onClick={pagination.prevPage}>Previous</Button>
            <Button variant="secondary" size="sm" disabled={pagination.page >= pagination.totalPages} onClick={pagination.nextPage}>Next</Button>
          </div>
        </div>
      )}
    </div>
  );
}