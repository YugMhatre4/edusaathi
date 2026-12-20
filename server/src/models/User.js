import mongoose from 'mongoose';

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, minlength: 2, maxlength: 80 },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    passwordHash: { type: String, required: true },
    role: { type: String, enum: ['student', 'admin'], default: 'student' },
    avatarColor: { type: String, default: 'violet' },
    avatarUrl: { type: String, default: '' },
    level: { type: String, enum: ['beginner', 'intermediate', 'advanced'], default: 'beginner' },
    selectedSubjects: [{ type: String }],
    enrolledCourses: [{ type: String }],
    preferredLanguage: { type: String, enum: ['en', 'hi', 'mr'], default: 'en' },
    dailyGoalMinutes: { type: Number, default: 60, min: 10, max: 480 },
    notifications: {
      email: { type: Boolean, default: true },
      push: { type: Boolean, default: true },
      weeklyReport: { type: Boolean, default: true },
    },
  },
  { timestamps: true }
);

userSchema.methods.toPublic = function toPublic() {
  return {
    id: this._id,
    name: this.name,
    email: this.email,
    role: this.role,
    avatarColor: this.avatarColor,
    avatarUrl: this.avatarUrl,
    level: this.level,
    selectedSubjects: this.selectedSubjects,
    enrolledCourses: this.enrolledCourses,
    preferredLanguage: this.preferredLanguage,
    dailyGoalMinutes: this.dailyGoalMinutes,
    notifications: this.notifications,
    createdAt: this.createdAt,
  };
};

export default mongoose.model('User', userSchema);
