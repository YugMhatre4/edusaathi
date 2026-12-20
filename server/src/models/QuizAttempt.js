import mongoose from 'mongoose';

const answerSchema = new mongoose.Schema(
  {
    questionId: { type: mongoose.Schema.Types.ObjectId, ref: 'Question' },
    question: String,
    selectedIndex: { type: Number, default: null },
    selectedText: { type: String, default: '' },
    correctIndex: Number,
    correctText: String,
    isCorrect: { type: Boolean, default: false },
    explanation: { type: String, default: '' },
  },
  { _id: false }
);

const quizAttemptSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    courseSlug: { type: String, required: true },
    topic: { type: String, required: true },
    answers: [answerSchema],
    score: { type: Number, required: true },
    total: { type: Number, required: true },
    percent: { type: Number, required: true },
  },
  { timestamps: true }
);

export default mongoose.model('QuizAttempt', quizAttemptSchema);
