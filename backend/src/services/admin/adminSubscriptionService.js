import { User } from '../../models/User.js';
import { Plan } from '../../models/Plan.js';
import { Subscription } from '../../models/Subscription.js';
import { NotFoundError } from '../../exceptions/NotFoundError.js';

export const adminSubscriptionService = {
  async listPlans() {
    return Plan.find().sort({ priceMonthly: 1 }).exec();
  },

  async list({ search = null, page = 1, limit = 20 } = {}) {
    const userFilter = search
      ? { $or: [{ name: { $regex: search, $options: 'i' } }, { email: { $regex: search, $options: 'i' } }] }
      : {};

    const skip = (page - 1) * limit;

    const [users, total, freePlan] = await Promise.all([
      User.find(userFilter).select('name email createdAt').sort({ createdAt: -1 }).skip(skip).limit(limit).exec(),
      User.countDocuments(userFilter),
      Plan.findOne({ name: 'Free' }).exec(),
    ]);

    const userIds = users.map((u) => u._id);
    const subscriptions = await Subscription.find({ userId: { $in: userIds } }).populate('planId').exec();
    const subsByUserId = new Map(subscriptions.map((s) => [s.userId.toString(), s]));

    const items = users.map((user) => {
      const sub = subsByUserId.get(user._id.toString());
      return {
        userId: user._id.toString(),
        name: user.name,
        email: user.email,
        // No explicit Subscription document yet? They're implicitly on Free
        // (matches what a brand-new registration would get once billing
        // is wired up) — this keeps every user visible here without
        // needing to backfill a Subscription row for each one.
        plan: sub?.planId ?? freePlan,
        status: sub?.status ?? 'active',
        startedAt: sub?.startedAt ?? user.createdAt,
      };
    });

    return { items, total, page, limit };
  },

  async updateUserPlan(userId, planId) {
    const plan = await Plan.findById(planId);
    if (!plan) throw new NotFoundError('Plan not found.');

    const subscription = await Subscription.findOneAndUpdate(
      { userId },
      { userId, planId, status: 'active', startedAt: new Date() },
      { upsert: true, new: true }
    ).populate('planId');

    return subscription;
  },
};