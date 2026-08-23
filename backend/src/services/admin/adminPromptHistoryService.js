import { AiRequestLog } from '../../models/AiRequestLog.js';
import { NotFoundError } from '../../exceptions/NotFoundError.js';

export const adminPromptHistoryService = {
  async list({ tool = null, search = null, page = 1, limit = 20 } = {}) {
    const basePipeline = [
      { $match: tool ? { tool } : {} },
      { $lookup: { from: 'users', localField: 'userId', foreignField: '_id', as: 'user' } },
      { $unwind: '$user' },
      ...(search
        ? [
            {
              $match: {
                $or: [
                  { prompt: { $regex: search, $options: 'i' } },
                  { 'user.name': { $regex: search, $options: 'i' } },
                  { 'user.email': { $regex: search, $options: 'i' } },
                ],
              },
            },
          ]
        : []),
    ];

    const dataPipeline = [
      ...basePipeline,
      { $sort: { createdAt: -1 } },
      { $skip: (page - 1) * limit },
      { $limit: limit },
      {
        $project: {
          prompt: 1,
          response: 1,
          tool: 1,
          status: 1,
          errorMessage: 1,
          createdAt: 1,
          'user.name': 1,
          'user.email': 1,
        },
      },
    ];

    const countPipeline = [...basePipeline, { $count: 'total' }];

    const [items, countResult] = await Promise.all([
      AiRequestLog.aggregate(dataPipeline),
      AiRequestLog.aggregate(countPipeline),
    ]);

    return { items, total: countResult[0]?.total ?? 0, page, limit };
  },

  async remove(logId) {
    const log = await AiRequestLog.findByIdAndDelete(logId);
    if (!log) throw new NotFoundError('History entry not found.');
  },
};