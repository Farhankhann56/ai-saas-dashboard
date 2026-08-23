import { PromptCategory } from '../models/PromptCategory.js';
import { PromptTemplate } from '../models/PromptTemplate.js';

export const promptLibraryRepository = {
  findAllCategories() {
    return PromptCategory.find().sort({ name: 1 }).exec();
  },

  findTemplates({ categoryId = null } = {}) {
    const filter = categoryId ? { categoryId } : {};
    return PromptTemplate.find(filter).sort({ title: 1 }).populate('categoryId', 'name').exec();
  },
};