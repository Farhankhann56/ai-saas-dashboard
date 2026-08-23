import axiosClient from '../../../lib/axiosClient';

export const promptLibraryApi = {
  listCategories() {
    return axiosClient.get('/prompts/categories');
  },
  listTemplates(categoryId = null) {
    return axiosClient.get('/prompts', { params: categoryId ? { category: categoryId } : {} });
  },
};