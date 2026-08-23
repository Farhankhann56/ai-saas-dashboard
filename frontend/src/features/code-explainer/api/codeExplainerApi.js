import axiosClient from '../../../lib/axiosClient';

export const codeExplainerApi = {
  explain(payload) {
    // payload: { language, analysisType, code }
    return axiosClient.post('/ai/code-explainer', payload);
  },
};