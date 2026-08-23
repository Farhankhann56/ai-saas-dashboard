import { AiRequestLog } from '../models/AiRequestLog.js';

export const aiRequestLogRepository = {
  create({ userId, tool, prompt, response = null, status = 'success', errorMessage = null, tokensUsed = null }) {
    return AiRequestLog.create({ userId, tool, prompt, response, status, errorMessage, tokensUsed });
  },

  findByUser(userId, { limit = 20, skip = 0, tool = null } = {}) {
    const filter = { userId, ...(tool ? { tool } : {}) };
    return AiRequestLog.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit).exec();
  },

  /**
   * @param {string} userId
   * @param {{ tool?: string, search?: string, page?: number, limit?: number }} options
   */
  async findPaginated(userId, { tool = null, search = null, page = 1, limit = 20 } = {}) {
    const filter = {
      userId,
      ...(tool ? { tool } : {}),
      ...(search ? { prompt: { $regex: search, $options: 'i' } } : {}),
    };

    const skip = (page - 1) * limit;

    const [items, total] = await Promise.all([
      AiRequestLog.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit).exec(),
      AiRequestLog.countDocuments(filter),
    ]);

    return { items, total, page, limit };
  },

  findById(id) {
    return AiRequestLog.findById(id).exec();
  },

  deleteById(id) {
    return AiRequestLog.findByIdAndDelete(id).exec();
  },
};