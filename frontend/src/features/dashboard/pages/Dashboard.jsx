import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  FiActivity, FiCode, FiEdit3, FiFileText, FiMail, FiMessageSquare, FiTrendingUp, FiZap,
} from 'react-icons/fi';
import { dashboardApi } from '../api/dashboardApi';
import { useAuth } from '../../auth/hooks/useAuth';
import { useNotification } from '../../../context/NotificationContext';
import StatCard from '../components/StatCard';
import ChartCard from '../components/ChartCard';
import ToolBreakdownChart from '../components/ToolBreakdownChart';
import ActivityTimeline from '../components/ActivityTimeline';
import QuickActions from '../components/QuickActions';
import Spinner from '../../../components/common/Spinner/Spinner';

const TOOL_ICONS = {
  chat: FiMessageSquare,
  email_writer: FiMail,
  content_writer: FiEdit3,
  code_explainer: FiCode,
  summarizer: FiFileText,
};

const TOOL_LABELS = {
  chat: 'AI Chat',
  email_writer: 'Email Writer',
  content_writer: 'Content Writer',
  code_explainer: 'Code Explainer',
  summarizer: 'Summarizer',
};

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.06 } },
};
const item = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0 },
};

export default function Dashboard() {
  const { user } = useAuth();
  const { error: notifyError } = useNotification();
  const [stats, setStats] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  const firstName = user?.name?.split(' ')[0] ?? 'there';

  useEffect(() => {
    dashboardApi
      .getStats()
      .then((res) => setStats(res.data))
      .catch((err) => notifyError(err.message || 'Could not load dashboard stats.'))
      .finally(() => setIsLoading(false));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const activityItems = (stats?.recentActivity ?? []).map((entry) => ({
    id: entry._id,
    icon: TOOL_ICONS[entry.tool] ?? FiZap,
    title: `${TOOL_LABELS[entry.tool] ?? entry.tool}: ${entry.prompt.slice(0, 80)}${entry.prompt.length > 80 ? '...' : ''}`,
    time: entry.createdAt,
  }));

  if (isLoading) {
    return (
      <div className="flex justify-center py-24">
        <Spinner size="lg" />
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Welcome banner */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="rounded-2xl bg-gradient-to-br from-primary-500 to-primary-700 text-white p-6 sm:p-8 relative overflow-hidden"
      >
        <div className="absolute -right-8 -top-8 h-40 w-40 rounded-full bg-white/10" />
        <div className="absolute -right-2 top-16 h-20 w-20 rounded-full bg-white/10" />
        <div className="relative">
          <h1 className="text-2xl font-display font-semibold mb-1">Welcome back, {firstName}</h1>
          <p className="text-primary-100 text-sm">
            Here&apos;s what&apos;s happening across your AI tools.
          </p>
        </div>
      </motion.div>

      {/* Quick actions */}
      <QuickActions />

      {/* Stat cards */}
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4"
      >
        <motion.div variants={item}>
          <StatCard label="Requests this month" value={stats?.requestsThisMonth ?? 0} icon={FiActivity} />
        </motion.div>
        <motion.div variants={item}>
          <StatCard label="Total requests" value={stats?.totalRequests ?? 0} icon={FiTrendingUp} />
        </motion.div>
        <motion.div variants={item}>
          <StatCard label="Favorite tool" value={stats?.favoriteTool ?? '—'} icon={FiMessageSquare} />
        </motion.div>
        <motion.div variants={item}>
          <StatCard label="Current plan" value="Free" icon={FiZap} />
        </motion.div>
      </motion.div>

      {/* Charts */}
      <div className="grid lg:grid-cols-3 gap-4 min-w-0">
        <div className="lg:col-span-2 min-w-0">
          <ChartCard title="AI requests this week" data={stats?.weeklyUsage ?? []} />
        </div>
        <ToolBreakdownChart data={stats?.toolBreakdown ?? []} />
      </div>

      {/* Activity */}
      <div className="grid lg:grid-cols-3 gap-4 min-w-0">
        <div className="lg:col-span-2 min-w-0">
          {activityItems.length > 0 ? (
            <ActivityTimeline items={activityItems} />
          ) : (
            <div className="rounded-2xl border border-border-light dark:border-border-dark bg-surface-light-raised dark:bg-surface-dark-raised p-8 text-center text-sm text-ink-light-muted dark:text-ink-dark-muted">
              No activity yet — try one of the tools above to get started.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}