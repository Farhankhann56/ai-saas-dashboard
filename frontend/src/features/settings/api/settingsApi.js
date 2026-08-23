import axiosClient from '../../../lib/axiosClient';

export const settingsApi = {
  get() {
    return axiosClient.get('/settings');
  },
  update(payload) {
    // payload: { theme, language, notificationsEnabled }
    return axiosClient.put('/settings', payload);
  },
};