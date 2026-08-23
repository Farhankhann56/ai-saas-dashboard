import axiosClient from '../../../lib/axiosClient';

export const historyApi = {
  list({ tool, search, page, limit } = {}) {
    return axiosClient.get('/history', { params: { tool, search, page, limit } });
  },
  getOne(id) {
    return axiosClient.get(`/history/${id}`);
  },
  remove(id) {
    return axiosClient.delete(`/history/${id}`);
  },
};