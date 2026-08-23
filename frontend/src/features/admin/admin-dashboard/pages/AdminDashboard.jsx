import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FiActivity, FiTrendingUp, FiUserPlus, FiUsers } from 'react-icons/fi';
import { adminDashboardApi } from '../api/adminDashboardApi';
import { useNotification } from '../../../../context/NotificationContext';
import StatCard from '../../../dashboard/components/StatCard';
import ChartCard from '../../../dashboard/components/ChartCard';
import ToolBreakdownChart from '../../../dashboard/components/ToolBreakdownChart';
import Card from '../../../../components/common/Card/Card';
import Spinner from '../../../../components/common/Spinner/Spinner';

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.06 } },
};
const item = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0 },
};

export default function AdminDashboard() {
  const { error: notifyError } = useNotification();
  const [stats, setStats] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    adminDashboardApi
      .getStats()
      .then((res) => setStats(res.data))
      .catch((err) => notifyError(err.message || 'Could not load admin stats.'))
      .finally(() => setIsLoading(false));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (isLoading) {
    return (
      <div className="flex justify-center py-24">
        <Spinner size="lg" />
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div>
        <h1 className="text-xl">Admin Dashboard</h1>
        <p className="text-sm text-ink-light-muted dark:text-ink-dark-muted">
          Platform-wide usage across every user.
        </p>
      </div>

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4"
      >
        <motion.div variants={item}>
          <StatCard label="Total users" value={stats?.totalUsers ?? 0} icon={FiUsers} />
        </motion.div>
        <motion.div variants={item}>
          <StatCard label="New users this week" value={stats?.newUsersThisWeek ?? 0} icon={FiUserPlus} />
        </motion.div>
        <motion.div variants={item}>
          <StatCard label="Total requests" value={stats?.totalRequests ?? 0} icon={FiTrendingUp} />
        </motion.div>
        <motion.div variants={item}>
          <StatCard label="Requests this month" value={stats?.requestsThisMonth ?? 0} icon={FiActivity} />
        </motion.div>
      </motion.div>

      <div className="grid lg:grid-cols-3 gap-4 min-w-0">
        <div className="lg:col-span-2 min-w-0">
          <ChartCard title="Platform requests this week" data={stats?.weeklyUsage ?? []} />
        </div>
        <ToolBreakdownChart data={stats?.toolBreakdown ?? []} />
      </div>

      <Card padding="md">
        <h3 className="text-sm font-semibold mb-4">Most active users</h3>
        {stats?.topUsers?.length > 0 ? (
          <div className="space-y-1">
            {stats.topUsers.map((topUser, index) => (
              <div
                key={topUser.userId}
                className="flex items-center gap-3 px-2 py-2.5 rounded-lg hover:bg-surface-light dark:hover:bg-white/5 transition-colors"
              >
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary-50 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 text-xs font-semibold">
                  {index + 1}
                </span>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">{topUser.name}</p>
                  <p className="text-xs text-ink-light-muted dark:text-ink-dark-muted truncate">{topUser.email}</p>
                </div>
                <span className="text-sm text-ink-light-muted dark:text-ink-dark-muted shrink-0">
                  {topUser.count} requests
                </span>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-sm text-ink-light-muted dark:text-ink-dark-muted py-6 text-center">
            No requests yet across any user.
          </p>
        )}
      </Card>
    </div>
  );
}