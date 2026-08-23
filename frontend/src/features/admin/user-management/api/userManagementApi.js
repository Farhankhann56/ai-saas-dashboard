import axiosClient from '../../../../lib/axiosClient';

export const userManagementApi = {
  list({ search, role, page, limit } = {}) {
    return axiosClient.get('/admin/users', { params: { search, role, page, limit } });
  },
  update(id, payload) {
    // payload: { role } and/or { isActive }
    return axiosClient.put(`/admin/users/${id}`, payload);
  },
  remove(id) {
    return axiosClient.delete(`/admin/users/${id}`);
  },
};