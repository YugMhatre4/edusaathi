import { Router } from 'express';
import mongoose from 'mongoose';
import Course from '../models/Course.js';
import LessonProgress from '../models/LessonProgress.js';
import Activity from '../models/Activity.js';
import { requireAuth } from '../middleware/auth.js';
import { courseStructure, progressByCourse } from '../services/progressService.js';

const router = Router();

function courseCard(course, progress, enrolled) {
  const structure = courseStructure(course);
  return {
    id: String(course._id),
    slug: course.slug,
    title: course.title,
    description: course.description,
    category: course.category,
    level: course.level,
    hours: course.hours,
    icon: course.icon,
    color: course.color,
    chapterCount: structure.chapterCount,
    lessonCount: structure.totalLessons,
    minutes: structure.totalMinutes,
    enrolled,
    progress: progress ? { completed: progress.completed, total: progress.total, percent: progress.percent } : { completed: 0, total: structure.totalLessons, percent: 0 },
  };
}

router.get('/', requireAuth, async (req, res, next) => {
  try {
    const [courses, progressMap] = await Promise.all([Course.find().sort({ title: 1 }), progressByCourse(req.user._id)]);
    const enrolled = new Set(req.user.enrolledCourses);
    const list = courses.map((c) => courseCard(c, progressMap[c.slug], enrolled.has(c.slug)));
    res.json({ courses: list });
  } catch (err) {
    next(err);
  }
});

router.get('/:slug', requireAuth, async (req, res, next) => {
  try {
    const course = await Course.findOne({ slug: req.params.slug });
    if (!course) return res.status(404).json({ message: 'Course not found.' });
    const progressMap = await progressByCourse(req.user._id);
    const progress = progressMap[course.slug];
    const enrolled = req.user.enrolledCourses.includes(course.slug);
    const chapters = course.chapters.map((ch) => ({
      id: String(ch._id),
      title: ch.title,
      description: ch.description,
      lessons: ch.lessons.map((l) => ({
        id: String(l._id),
        title: l.title,
        minutes: l.minutes,
        summary: l.summary,
        notes: l.notes,
        completed: progress.completedIds.has(String(l._id)),
      })),
    }));
    res.json({
      course: {
        ...courseCard(course, progress, enrolled),
        chapters,
        nextLesson: progress.nextLesson,
      },
    });
  } catch (err) {
    next(err);
  }
});

router.post('/:slug/enroll', requireAuth, async (req, res, next) => {
  try {
    const course = await Course.findOne({ slug: req.params.slug });
    if (!course) return res.status(404).json({ message: 'Course not found.' });
    if (!req.user.enrolledCourses.includes(course.slug)) {
      req.user.enrolledCourses.push(course.slug);
      await req.user.save();
      await Activity.create({ user: req.user._id, type: 'enroll', text: `Enrolled in ${course.title}`, minutes: 0 });
    }
    const progressMap = await progressByCourse(req.user._id);
    res.json({ message: `You are enrolled in ${course.title}.`, course: courseCard(course, progressMap[course.slug], true) });
  } catch (err) {
    next(err);
  }
});

router.post('/:slug/lessons/:lessonId/complete', requireAuth, async (req, res, next) => {
  try {
    const course = await Course.findOne({ slug: req.params.slug });
    if (!course) return res.status(404).json({ message: 'Course not found.' });
    if (!mongoose.isValidObjectId(req.params.lessonId)) {
      return res.status(400).json({ message: 'Invalid lesson id.' });
    }
    let found = null;
    let chapterTitle = '';
    for (const chapter of course.chapters) {
      const lesson = chapter.lessons.find((l) => String(l._id) === req.params.lessonId);
      if (lesson) {
        found = lesson;
        chapterTitle = chapter.title;
        break;
      }
    }
    if (!found) return res.status(404).json({ message: 'Lesson not found in this course.' });

    const completed = req.body?.completed !== false;
    let activityCreated = false;
    if (completed) {
      const existing = await LessonProgress.findOne({ user: req.user._id, lessonId: found._id });
      if (!existing) {
        await LessonProgress.create({
          user: req.user._id,
          courseSlug: course.slug,
          lessonId: found._id,
          chapterTitle,
          lessonTitle: found.title,
          minutes: found.minutes || 0,
        });
        await Activity.create({
          user: req.user._id,
          type: 'lesson',
          text: `Completed “${found.title}” in ${course.title}`,
          minutes: found.minutes || 0,
        });
        activityCreated = true;
      }
    } else {
      await LessonProgress.deleteOne({ user: req.user._id, lessonId: found._id });
    }

    const progressMap = await progressByCourse(req.user._id);
    const progress = progressMap[course.slug];
    res.json({
      message: completed ? 'Lesson marked as complete. Great work!' : 'Lesson marked as not completed.',
      activityCreated,
      progress: { completed: progress.completed, total: progress.total, percent: progress.percent },
      nextLesson: progress.nextLesson,
    });
  } catch (err) {
    next(err);
  }
});

export default router;
