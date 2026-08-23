import mongoose from 'mongoose';

const conversationSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    tool: {
      type: String,
      enum: ['chat', 'email_writer', 'content_writer', 'code_explainer', 'summarizer'],
      required: true,
      default: 'chat',
    },
    title: { type: String, default: null },
  },
  { timestamps: true }
);

export const Conversation = mongoose.model('Conversation', conversationSchema);
