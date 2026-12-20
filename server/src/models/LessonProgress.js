import mongoose from 'mongoose';

const lessonProgressSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    courseSlug: { type: String, required: true },
    lessonId: { type: mongoose.Schema.Types.ObjectId, required: true },
    chapterTitle: { type: String, default: '' },
    lessonTitle: { type: String, default: '' },
    minutes: { type: Number, default: 0 },
  },
  { timestamps: true }
);

lessonProgressSchema.index({ user: 1, lessonId: 1 }, { unique: true });

export default mongoose.model('LessonProgress', lessonProgressSchema);
