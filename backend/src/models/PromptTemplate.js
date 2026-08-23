import mongoose from 'mongoose';

const promptTemplateSchema = new mongoose.Schema(
  {
    categoryId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'PromptCategory',
      required: true,
      index: true,
    },
    title: { type: String, required: true, trim: true },
    templateText: { type: String, required: true },
  },
  { timestamps: { createdAt: true, updatedAt: false } }
);

export const PromptTemplate = mongoose.model('PromptTemplate', promptTemplateSchema);
