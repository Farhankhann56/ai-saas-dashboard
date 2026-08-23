import axiosClient from '../../../../lib/axiosClient';

export const subscriptionsApi = {
  listPlans() {
    return axiosClient.get('/admin/subscriptions/plans');
  },
  list({ search, page, limit } = {}) {
    return axiosClient.get('/admin/subscriptions', { params: { search, page, limit } });
  },
  updatePlan(userId, planId) {
    return axiosClient.put(`/admin/subscriptions/${userId}`, { planId });
  },
};