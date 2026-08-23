import { aiRequestLogRepository } from '../repositories/aiRequestLogRepository.js';
import { NotFoundError } from '../exceptions/NotFoundError.js';
import { AuthorizationError } from '../exceptions/AuthorizationError.js';

export const historyService = {
  async list(userId, { tool, search, page, limit }) {
    return aiRequestLogRepository.findPaginated(userId, { tool, search, page, limit });
  },

  async getOne(userId, logId) {
    const log = await aiRequestLogRepository.findById(logId);
    if (!log) throw new NotFoundError('History entry not found.');
    if (log.userId.toString() !== userId) throw new AuthorizationError();
    return log;
  },

  async remove(userId, logId) {
    const log = await aiRequestLogRepository.findById(logId);
    if (!log) throw new NotFoundError('History entry not found.');
    if (log.userId.toString() !== userId) throw new AuthorizationError();
    await aiRequestLogRepository.deleteById(logId);
  },
};