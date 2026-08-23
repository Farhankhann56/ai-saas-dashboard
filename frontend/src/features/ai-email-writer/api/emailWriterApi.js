import axiosClient from '../../../lib/axiosClient';

export const emailWriterApi = {
  generate(payload) {
    // payload: { emailType, tone, keyPoints, recipientContext }
    return axiosClient.post('/ai/email-writer', payload);
  },
};
