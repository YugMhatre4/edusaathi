import { Router } from 'express';
import Course from '../models/Course.js';
import { requireAuth } from '../middleware/auth.js';
import { courseStructure, progressByCourse, quizStats, topicAccuracyList } from '../services/progressService.js';

const router = Router();
const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
const LEVELS = ['beginner', 'intermediate', 'advanced'];

async function buildLearningPath(user) {
  const courses = await Course.find().sort({ title: 1 });
  const progressMap = await progressByCourse(user._id);
  const quiz = await quizStats(user._id);
  const titleBySlug = Object.fromEntries(courses.map((c) => [c.slug, c.title]));

  const accuracy = topicAccuracyList(quiz.byTopic);
  const weakTopics = accuracy
    .filter((t) => t.accuracy < 60)
    .slice(0, 5)
    .map((t) => ({
      courseSlug: t.courseSlug,
      courseTitle: titleBySlug[t.courseSlug] || t.courseSlug,
      topic: t.topic,
      accuracy: t.accuracy,
      correct: t.correct,
      total: t.total,
    }));

  const selected = (user.selectedSubjects && user.selectedSubjects.length ? user.selectedSubjects : user.enrolledCourses) || [];
  const focusSlugs = selected.length ? selected : courses.map((c) => c.slug);

  const topics = [];
  for (const course of courses) {
    if (!focusSlugs.includes(course.slug)) continue;
    const progress = progressMap[course.slug];
    for (const chapter of course.chapters) {
      const totalLessons = chapter.lessons.length;
      const completedLessons = chapter.lessons.filter((l) => progress.completedIds.has(String(l._id))).length;
      const percent = totalLessons ? Math.round((completedLessons / totalLessons) * 100) : 0;
      const status = completedLessons === totalLessons && totalLessons > 0 ? 'completed' : completedLessons > 0 ? 'in_progress' : 'not_started';
      topics.push({
        courseSlug: course.slug,
        courseTitle: course.title,
        chapterId: String(chapter._id),
        chapterTitle: chapter.title,
        totalLessons,
        completedLessons,
        percent,
        status,
        enrolled: user.enrolledCourses.includes(course.slug),
      });
    }
  }

  const completedTopics = topics.filter((t) => t.status === 'completed');
  const pendingTopics = topics.filter((t) => t.status !== 'completed');

  // Recommended topics: weak quiz topics first, then the next unfinished chapters of focus courses.
  const recommendedTopics = [];
  for (const weak of weakTopics.slice(0, 2)) {
    recommendedTopics.push({
      courseSlug: weak.courseSlug,
      courseTitle: weak.courseTitle,
      topic: weak.topic,
      reason: `You scored ${weak.accuracy}% on this topic in quizzes — revise it and try the quiz again.`,
      kind: 'revise',
    });
  }
  for (const course of courses) {
    if (!focusSlugs.includes(course.slug)) continue;
    if (recommendedTopics.length >= 6) break;
    const next = topics.find((t) => t.courseSlug === course.slug && t.status !== 'completed');
    if (next) {
      const already = recommendedTopics.some((r) => r.courseSlug === course.slug && r.topic === next.chapterTitle);
      if (!already) {
        recommendedTopics.push({
          courseSlug: course.slug,
          courseTitle: course.title,
          topic: next.chapterTitle,
          reason: next.status === 'in_progress' ? `You are ${next.percent}% through this chapter — finish it next.` : 'Next chapter on your learning path.',
          kind: 'learn',
          percent: next.percent,
        });
      }
    }
  }

  // Weekly timetable built from the recommended topics and the student's daily study time.
  const daily = user.dailyGoalMinutes || 60;
  const learnQueue = recommendedTopics.length ? recommendedTopics : [{ courseTitle: 'Your first course', topic: 'Choose a subject to begin' }];
  const reviseQueue = weakTopics.length ? weakTopics.map((w) => ({ courseTitle: w.courseTitle, topic: w.topic })) : learnQueue;
  const todayName = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'][new Date().getDay()];
  const timetable = DAYS.map((day, idx) => {
    const learn = learnQueue[idx % learnQueue.length];
    const revise = reviseQueue[idx % reviseQueue.length];
    const isToday = day === todayName;
    if (learnQueue.length === 0 || !recommendedTopics.length) {
      return { day, today: isToday, blocks: [] };
    }
    if (daily >= 60) {
      return {
        day,
        today: isToday,
        blocks: [
          { type: 'learn', subject: learn.courseTitle, topic: learn.topic, minutes: daily - 20 },
          { type: 'revise', subject: revise.courseTitle, topic: revise.topic, minutes: 20 },
        ],
      };
    }
    return { day, today: isToday, blocks: [{ type: 'learn', subject: learn.courseTitle, topic: learn.topic, minutes: daily }] };
  });

  return {
    profile: {
      level: user.level,
      dailyGoalMinutes: daily,
      preferredLanguage: user.preferredLanguage,
      selectedSubjects: user.selectedSubjects || [],
      enrolledCourses: user.enrolledCourses || [],
    },
    subjects: courses.map((c) => ({
      slug: c.slug,
      title: c.title,
      category: c.category,
      level: c.level,
      icon: c.icon,
      color: c.color,
      selected: (user.selectedSubjects || []).includes(c.slug),
      enrolled: user.enrolledCourses.includes(c.slug),
      percent: progressMap[c.slug]?.percent ?? 0,
    })),
    weakTopics,
    recommendedTopics,
    timetable,
    topics,
    completedTopics,
    pendingTopics,
    stats: {
      completedChapters: completedTopics.length,
      totalChapters: topics.length,
      quizAverage: quiz.avg,
      quizCount: quiz.count,
    },
  };
}

router.get('/', requireAuth, async (req, res, next) => {
  try {
    res.json(await buildLearningPath(req.user));
  } catch (err) {
    next(err);
  }
});

router.post('/', requireAuth, async (req, res, next) => {
  try {
    const { selectedSubjects, level, dailyGoalMinutes } = req.body || {};
    const errors = [];
    if (selectedSubjects !== undefined && !Array.isArray(selectedSubjects)) errors.push('Subjects must be a list.');
    if (level !== undefined && !LEVELS.includes(level)) errors.push('Level must be beginner, intermediate or advanced.');
    if (dailyGoalMinutes !== undefined) {
      const n = Number(dailyGoalMinutes);
      if (!Number.isFinite(n) || n < 10 || n > 480) errors.push('Daily study time must be between 10 and 480 minutes.');
    }
    if (errors.length) return res.status(400).json({ message: errors[0], errors });

    const courses = await Course.find();
    const validSlugs = new Set(courses.map((c) => c.slug));
    if (selectedSubjects !== undefined) {
      req.user.selectedSubjects = selectedSubjects.map(String).filter((s) => validSlugs.has(s));
    }
    if (level !== undefined) req.user.level = level;
    if (dailyGoalMinutes !== undefined) req.user.dailyGoalMinutes = Math.round(Number(dailyGoalMinutes));
    await req.user.save();
    res.json({ message: 'Learning path updated.', ...(await buildLearningPath(req.user)) });
  } catch (err) {
    next(err);
  }
});

export default router;
