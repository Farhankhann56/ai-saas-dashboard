import mongoose from 'mongoose';

const aiRequestLogSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    tool: {
      type: String,
      enum: ['chat', 'email_writer', 'content_writer', 'code_explainer', 'summarizer'],
      required: true,
    },
    prompt: { type: String, required: true },
    response: { type: String, default: null },
    status: { type: String, enum: ['success', 'error'], default: 'success' },
    errorMessage: { type: String, default: null },
    tokensUsed: { type: Number, default: null },
  },
  { timestamps: { createdAt: true, updatedAt: false } }
);

aiRequestLogSchema.index({ userId: 1, createdAt: -1 });

export const AiRequestLog = mongoose.model('AiRequestLog', aiRequestLogSchema);
