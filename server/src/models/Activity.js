import mongoose from 'mongoose';

const activitySchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    type: { type: String, enum: ['lesson', 'quiz', 'enroll', 'tutor', 'profile'], default: 'lesson' },
    text: { type: String, required: true },
    minutes: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default mongoose.model('Activity', activitySchema);
