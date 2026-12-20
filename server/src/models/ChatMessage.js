import mongoose from 'mongoose';

const chatMessageSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    sessionId: { type: String, default: 'default' },
    role: { type: String, enum: ['user', 'assistant'], required: true },
    content: { type: String, required: true },
    topic: { type: String, default: null },
    source: { type: String, enum: ['demo', 'llm'], default: 'demo' },
    type: { type: String, default: 'explain' },
    language: { type: String, default: 'en' },
    suggestions: { type: [String], default: [] },
  },
  { timestamps: true }
);

export default mongoose.model('ChatMessage', chatMessageSchema);
