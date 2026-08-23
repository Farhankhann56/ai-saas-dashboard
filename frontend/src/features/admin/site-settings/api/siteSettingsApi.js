import axiosClient from '../../../../lib/axiosClient';

export const siteSettingsApi = {
  get() {
    return axiosClient.get('/admin/site-settings');
  },
  update(payload) {
    // payload: { siteName, supportEmail, maintenanceMode, defaultRequestLimit }
    return axiosClient.put('/admin/site-settings', payload);
  },
};