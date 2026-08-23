import axiosClient from '../../../lib/axiosClient';

export const profileApi = {
  update(payload) {
    // payload: { name, email }
    return axiosClient.put('/profile', payload);
  },
  changePassword(payload) {
    // payload: { currentPassword, newPassword, newPasswordConfirmation }
    return axiosClient.put('/profile/password', payload);
  },
  uploadAvatar(file) {
    const formData = new FormData();
    formData.append('avatar', file);
    return axiosClient.post('/profile/avatar', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },
};