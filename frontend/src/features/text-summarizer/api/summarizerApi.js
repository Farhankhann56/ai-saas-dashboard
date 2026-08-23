import axiosClient from '../../../lib/axiosClient';

export const summarizerApi = {
  summarize(payload) {
    // payload: { format, text }
    return axiosClient.post('/ai/summarizer', payload);
  },
};