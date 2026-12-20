import { Router } from 'express';
import Course from '../models/Course.js';
import LessonProgress from '../models/LessonProgress.js';
import Activity from '../models/Activity.js';
import { requireAuth } from '../middleware/auth.js';
import {
  dayKey,
  progressByCourse,
  quizStats,
  totalLearningMinutes,
  weeklyStudyMinutes,
} from '../services/progressService.js';

const router = Router();

router.get('/', requireAuth, async (req, res, next) => {
  try {
    const user = req.user;
    const courses = await Course.find().sort({ title: 1 });
    const [progressMap, quiz, weekly, learningMinutes, lessonsCompletedAll] = await Promise.all([
      progressByCourse(user._id),
      quizStats(user._id),
      weeklyStudyMinutes(user._id, 7),
      totalLearningMinutes(user._id),
      LessonProgress.countDocuments({ user: user._id }),
    ]);
    const enrolledSet = new Set(user.enrolledCourses);
    const enrolled = courses.filter((c) => enrolledSet.has(c.slug));

    let totalLessons = 0;
    let completedLessons = 0;
    const continueLearning = enrolled.map((c) => {
      const p = progressMap[c.slug];
      totalLessons += p.total;
      completedLessons += p.completed;
      return {
        slug: c.slug,
        title: c.title,
        category: c.category,
        level: c.level,
        icon: c.icon,
        color: c.color,
        percent: p.percent,
        completed: p.completed,
        total: p.total,
        nextLesson: p.nextLesson,
      };
    });

    const overallProgress = totalLessons ? Math.round((completedLessons / totalLessons) * 100) : 0;
    const todayKey = dayKey(new Date());
    const todayMinutes = weekly.find((w) => w.date === todayKey)?.minutes || 0;

    const activities = await Activity.find({ user: user._id }).sort({ createdAt: -1 }).limit(6);
    const recentActivity = activities.map((a) => ({
      id: a._id,
      type: a.type,
      text: a.text,
      minutes: a.minutes,
      createdAt: a.createdAt,
    }));

    // Recommended courses: not enrolled yet, preferred subjects / matching level first.
    const selected = new Set(user.selectedSubjects || []);
    const notEnrolled = courses.filter((c) => !enrolledSet.has(c.slug));
    const scored = notEnrolled
      .map((c) => {
        let score = 0;
        let reason = 'Popular next step in the EduSaathi library.';
        if (selected.has(c.slug)) {
          score += 5;
          reason = 'You selected this subject in your learning preferences.';
        }
        if (c.level === user.level) {
          score += 3;
          if (selected.has(c.slug)) reason = 'Matches your level and your selected subject.';
          else reason = 'Matches your current learning level.';
        }
        if (!selected.size && enrolled.length) score += 1;
        return { course: c, score, reason };
      })
      .sort((a, b) => b.score - a.score)
      .slice(0, 3);

    const recommendations = scored.map(({ course, reason }) => ({
      slug: course.slug,
      title: course.title,
      description: course.description,
      category: course.category,
      level: course.level,
      hours: course.hours,
      icon: course.icon,
      color: course.color,
      reason,
    }));

    res.json({
      user: user.toPublic(),
      stats: {
        coursesEnrolled: enrolled.length,
        learningHours: Math.round((learningMinutes / 60) * 10) / 10,
        lessonsCompleted: lessonsCompletedAll,
        quizAverage: quiz.avg,
        quizCount: quiz.count,
        overallProgress,
        todayMinutes,
        dailyGoalMinutes: user.dailyGoalMinutes,
        streakDays: weekly.filter((w) => w.minutes > 0).length,
      },
      weekly,
      weeklyGoalMinutes: user.dailyGoalMinutes * 7,
      weeklyTotalMinutes: weekly.reduce((s, w) => s + w.minutes, 0),
      recentActivity,
      recommendations,
      continueLearning,
    });
  } catch (err) {
    next(err);
  }
});

export default router;
