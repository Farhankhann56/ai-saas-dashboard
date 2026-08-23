import axiosClient from '../../../lib/axiosClient';

export const dashboardApi = {
  getStats() {
    return axiosClient.get('/dashboard/stats');
  },
};