import { User } from '../../models/User.js';
import { AiRequestLog } from '../../models/AiRequestLog.js';

const AI_TOOL_LABELS = {
  chat: 'AI Chat',
  email_writer: 'Email Writer',
  content_writer: 'Content Writer',
  code_explainer: 'Code Explainer',
  summarizer: 'Summarizer',
};

const DAY_LABELS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

function startOfDay(date) {
  const d = new Date(date);
  d.setHours(0, 0, 0, 0);
  return d;
}

function startOfMonth() {
  const d = new Date();
  d.setDate(1);
  d.setHours(0, 0, 0, 0);
  return d;
}

export const adminDashboardService = {
  async getStats() {
    const sevenDaysAgo = startOfDay(new Date(Date.now() - 6 * 24 * 60 * 60 * 1000));

    const [
      totalUsers,
      newUsersThisWeek,
      totalRequests,
      requestsThisMonth,
      toolBreakdownRaw,
      dailyCountsRaw,
      topUsersRaw,
    ] = await Promise.all([
      User.countDocuments(),
      User.countDocuments({ createdAt: { $gte: sevenDaysAgo } }),
      AiRequestLog.countDocuments(),
      AiRequestLog.countDocuments({ createdAt: { $gte: startOfMonth() } }),
      AiRequestLog.aggregate([
        { $group: { _id: '$tool', count: { $sum: 1 } } },
        { $sort: { count: -1 } },
      ]),
      AiRequestLog.aggregate([
        { $match: { createdAt: { $gte: sevenDaysAgo } } },
        {
          $group: {
            _id: { $dateToString: { format: '%Y-%m-%d', date: '$createdAt' } },
            count: { $sum: 1 },
          },
        },
      ]),
      AiRequestLog.aggregate([
        { $group: { _id: '$userId', count: { $sum: 1 } } },
        { $sort: { count: -1 } },
        { $limit: 5 },
        { $lookup: { from: 'users', localField: '_id', foreignField: '_id', as: 'user' } },
        { $unwind: '$user' },
        { $project: { count: 1, name: '$user.name', email: '$user.email' } },
      ]),
    ]);

    const countsByDate = new Map(dailyCountsRaw.map((row) => [row._id, row.count]));
    const weeklyUsage = [];
    for (let i = 6; i >= 0; i -= 1) {
      const date = new Date(Date.now() - i * 24 * 60 * 60 * 1000);
      const key = date.toISOString().slice(0, 10);
      weeklyUsage.push({ label: DAY_LABELS[date.getDay()], value: countsByDate.get(key) ?? 0 });
    }

    const toolBreakdown = toolBreakdownRaw.map((row) => ({
      tool: row._id,
      label: AI_TOOL_LABELS[row._id] ?? row._id,
      count: row.count,
    }));

    const topUsers = topUsersRaw.map((row) => ({
      userId: row._id.toString(),
      name: row.name,
      email: row.email,
      count: row.count,
    }));

    return {
      totalUsers,
      newUsersThisWeek,
      totalRequests,
      requestsThisMonth,
      weeklyUsage,
      toolBreakdown,
      topUsers,
    };
  },
};