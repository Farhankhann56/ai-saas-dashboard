import axiosClient from '../../../../lib/axiosClient';

export const adminPromptHistoryApi = {
  list({ tool, search, page, limit } = {}) {
    return axiosClient.get('/admin/prompt-history', { params: { tool, search, page, limit } });
  },
  remove(id) {
    return axiosClient.delete(`/admin/prompt-history/${id}`);
  },
};