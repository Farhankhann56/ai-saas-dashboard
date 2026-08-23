import axiosClient from '../../../lib/axiosClient';

export const contentWriterApi = {
  generate(payload) {
    // payload: { contentType, topic, tone, length, keywords }
    return axiosClient.post('/ai/content-writer', payload);
  },
};