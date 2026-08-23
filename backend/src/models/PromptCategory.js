import mongoose from 'mongoose';

const promptCategorySchema = new mongoose.Schema(
  { name: { type: String, required: true, unique: true, trim: true } },
  { timestamps: { createdAt: true, updatedAt: false } }
);

export const PromptCategory = mongoose.model('PromptCategory', promptCategorySchema);
