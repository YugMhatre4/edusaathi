import mongoose from 'mongoose';

const lessonSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  minutes: { type: Number, default: 20, min: 1, max: 240 },
  summary: { type: String, default: '' },
  notes: { type: String, default: '' },
});

const chapterSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  description: { type: String, default: '' },
  lessons: [lessonSchema],
});

const courseSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    title: { type: String, required: true, trim: true },
    description: { type: String, default: '' },
    category: { type: String, default: 'General' },
    level: { type: String, enum: ['beginner', 'intermediate', 'advanced'], default: 'beginner' },
    hours: { type: Number, default: 10 },
    icon: { type: String, default: 'book' },
    color: { type: String, default: 'violet' },
    chapters: [chapterSchema],
  },
  { timestamps: true }
);

export default mongoose.model('Course', courseSchema);
