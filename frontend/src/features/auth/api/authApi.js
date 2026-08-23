import axiosClient from '../../../lib/axiosClient';

/**
 * Maps 1:1 to backend/src/Controllers/AuthController.php + Routes/api.php.
 * Every function returns the already-unwrapped `data` field (see the
 * response interceptor in lib/axiosClient.js).
 */
export const authApi = {
  register(payload) {
    // payload: { name, email, password, passwordConfirmation }
    return axiosClient.post('/auth/register', payload);
  },
  login(payload) {
    // payload: { email, password }
    return axiosClient.post('/auth/login', payload);
  },
  adminLogin(payload) {
    // payload: { email, password }
    return axiosClient.post('/auth/admin-login', payload);
  },
  logout() {
    return axiosClient.post('/auth/logout');
  },
  forgotPassword(payload) {
    // payload: { email }
    return axiosClient.post('/auth/forgot-password', payload);
  },
  resetPassword(payload) {
    // payload: { token, password, passwordConfirmation }
    return axiosClient.post('/auth/reset-password', payload);
  },
  me() {
    return axiosClient.get('/auth/me');
  },
};
