import axiosClient from '../../../../lib/axiosClient';

export const adminDashboardApi = {
  getStats() {
    return axiosClient.get('/admin/dashboard/stats');
  },
};