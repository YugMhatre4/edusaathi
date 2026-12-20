import mongoose from 'mongoose';

const questionSchema = new mongoose.Schema(
  {
    courseSlug: { type: String, required: true, index: true },
    topic: { type: String, required: true, trim: true },
    difficulty: { type: String, enum: ['easy', 'medium', 'hard'], default: 'easy' },
    question: { type: String, required: true, trim: true },
    options: {
      type: [String],
      validate: [(v) => Array.isArray(v) && v.length === 4, 'Exactly four options are required'],
      required: true,
    },
    answerIndex: { type: Number, required: true, min: 0, max: 3 },
    explanation: { type: String, default: '' },
  },
  { timestamps: true }
);

export default mongoose.model('Question', questionSchema);
