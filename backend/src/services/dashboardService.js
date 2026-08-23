import mongoose from 'mongoose';
import { AiRequestLog } from '../models/AiRequestLog.js';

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

export const dashboardService = {
  async getStats(userId) {
    const objectId = new mongoose.Types.ObjectId(userId);
    const sevenDaysAgo = startOfDay(new Date(Date.now() - 6 * 24 * 60 * 60 * 1000));

    const [totalRequests, requestsThisMonth, toolBreakdownRaw, dailyCountsRaw, recentActivity] = await Promise.all([
      AiRequestLog.countDocuments({ userId: objectId }),
      AiRequestLog.countDocuments({ userId: objectId, createdAt: { $gte: startOfMonth() } }),
      AiRequestLog.aggregate([
        { $match: { userId: objectId } },
        { $group: { _id: '$tool', count: { $sum: 1 } } },
        { $sort: { count: -1 } },
      ]),
      AiRequestLog.aggregate([
        { $match: { userId: objectId, createdAt: { $gte: sevenDaysAgo } } },
        {
          $group: {
            _id: { $dateToString: { format: '%Y-%m-%d', date: '$createdAt' } },
            count: { $sum: 1 },
          },
        },
      ]),
      AiRequestLog.find({ userId: objectId }).sort({ createdAt: -1 }).limit(6).exec(),
    ]);

    // Fill in all 7 days (including days with zero requests) in order.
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

    return {
      totalRequests,
      requestsThisMonth,
      favoriteTool: toolBreakdown[0]?.label ?? '—',
      weeklyUsage,
      toolBreakdown,
      recentActivity,
    };
  },
};