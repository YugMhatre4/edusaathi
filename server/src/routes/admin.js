import { Router } from 'express';
import mongoose from 'mongoose';
import User from '../models/User.js';
import Course from '../models/Course.js';
import Question from '../models/Question.js';
import QuizAttempt from '../models/QuizAttempt.js';
import LessonProgress from '../models/LessonProgress.js';
import { requireAdmin, requireAuth } from '../middleware/auth.js';
import { courseStructure } from '../services/progressService.js';

const router = Router();
router.use(requireAuth, requireAdmin);

const LEVELS = ['beginner', 'intermediate', 'advanced'];

function slugify(text) {
  return String(text)
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60);
}

async function uniqueSlug(base) {
  let slug = base || 'course';
  let i = 2;
  while (await Course.findOne({ slug })) {
    slug = `${base}-${i}`;
    i += 1;
  }
  return slug;
}

router.get('/overview', async (_req, res, next) => {
  try {
    const [students, courses, questions, attempts, lessonProgress] = await Promise.all([
      User.countDocuments({ role: 'student' }),
      Course.find().lean(),
      Question.countDocuments(),
      QuizAttempt.find().sort({ createdAt: -1 }).limit(6).lean(),
      LessonProgress.countDocuments(),
    ]);
    const totalLessons = courses.reduce((sum, c) => sum + courseStructure(c).totalLessons, 0);
    const studentIds = await User.find({ role: 'student' }).distinct('_id');
    const avgCompleted = studentIds.length ? lessonProgress / studentIds.length : 0;
    const completionRate = totalLessons && studentIds.length ? Math.round(Math.min(100, (avgCompleted / totalLessons) * 100)) : 0;
    const studentNames = new Map((await User.find({ role: 'student' }).select('name').lean()).map((u) => [String(u._id), u.name]));
    const avgQuiz = await QuizAttempt.aggregate([{ $group: { _id: null, avg: { $avg: '$percent' } } }]);
    res.json({
      stats: {
        students,
        courses: courses.length,
        lessons: totalLessons,
        questions,
        quizAttempts: await QuizAttempt.countDocuments(),
        completionRate,
        averageQuizScore: avgQuiz[0] ? Math.round(avgQuiz[0].avg * 10) / 10 : null,
      },
      recentAttempts: attempts.map((a) => ({
        id: a._id,
        student: studentNames.get(String(a.user)) || 'Student',
        courseSlug: a.courseSlug,
        topic: a.topic,
        score: a.score,
        total: a.total,
        percent: a.percent,
        createdAt: a.createdAt,
      })),
    });
  } catch (err) {
    next(err);
  }
});

router.get('/students', async (_req, res, next) => {
  try {
    const [students, courses, progressAgg, quizAgg] = await Promise.all([
      User.find({ role: 'student' }).sort({ createdAt: -1 }),
      Course.find().lean(),
      LessonProgress.aggregate([{ $group: { _id: '$user', completed: { $sum: 1 }, minutes: { $sum: '$minutes' } } }]),
      QuizAttempt.aggregate([{ $group: { _id: '$user', attempts: { $sum: 1 }, avg: { $avg: '$percent' } } }]),
    ]);
    const totalLessons = courses.reduce((sum, c) => sum + courseStructure(c).totalLessons, 0) || 1;
    const progressMap = new Map(progressAgg.map((p) => [String(p._id), p]));
    const quizMap = new Map(quizAgg.map((q) => [String(q._id), q]));
    res.json({
      students: students.map((u) => {
        const p = progressMap.get(String(u._id));
        const q = quizMap.get(String(u._id));
        const completed = p ? p.completed : 0;
        return {
          id: u._id,
          name: u.name,
          email: u.email,
          level: u.level,
          preferredLanguage: u.preferredLanguage,
          enrolledCount: u.enrolledCourses.length,
          completedLessons: completed,
          progressPercent: Math.round(Math.min(100, (completed / totalLessons) * 100)),
          learningMinutes: p ? p.minutes : 0,
          quizAttempts: q ? q.attempts : 0,
          quizAverage: q ? Math.round(q.avg * 10) / 10 : null,
          createdAt: u.createdAt,
        };
      }),
    });
  } catch (err) {
    next(err);
  }
});

router.post('/courses', async (req, res, next) => {
  try {
    const { title, description = '', category = 'General', level = 'beginner', hours = 10, icon = 'book', color = 'violet' } = req.body || {};
    if (!title || String(title).trim().length < 3) return res.status(400).json({ message: 'Course title must be at least 3 characters.' });
    if (!LEVELS.includes(level)) return res.status(400).json({ message: 'Level must be beginner, intermediate or advanced.' });
    const slug = await uniqueSlug(slugify(title));
    const course = await Course.create({
      slug,
      title: String(title).trim(),
      description: String(description).trim().slice(0, 600),
      category: String(category).trim().slice(0, 60) || 'General',
      level,
      hours: Number(hours) > 0 ? Number(hours) : 10,
      icon: String(icon).slice(0, 20),
      color: String(color).slice(0, 20),
      chapters: [],
    });
    res.status(201).json({ message: `Course “${course.title}” created.`, course });
  } catch (err) {
    next(err);
  }
});

router.patch('/courses/:id', async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: 'Invalid course id.' });
    const course = await Course.findById(req.params.id);
    if (!course) return res.status(404).json({ message: 'Course not found.' });
    const body = req.body || {};
    if (body.title !== undefined) {
      if (String(body.title).trim().length < 3) return res.status(400).json({ message: 'Course title must be at least 3 characters.' });
      course.title = String(body.title).trim();
    }
    if (body.description !== undefined) course.description = String(body.description).slice(0, 600);
    if (body.category !== undefined) course.category = String(body.category).slice(0, 60) || 'General';
    if (body.level !== undefined) {
      if (!LEVELS.includes(body.level)) return res.status(400).json({ message: 'Invalid level.' });
      course.level = body.level;
    }
    if (body.hours !== undefined && Number(body.hours) > 0) course.hours = Number(body.hours);
    await course.save();
    res.json({ message: 'Course updated.', course });
  } catch (err) {
    next(err);
  }
});

router.delete('/courses/:id', async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: 'Invalid course id.' });
    const course = await Course.findByIdAndDelete(req.params.id);
    if (!course) return res.status(404).json({ message: 'Course not found.' });
    await Question.deleteMany({ courseSlug: course.slug });
    res.json({ message: `Course “${course.title}” and its questions were deleted.` });
  } catch (err) {
    next(err);
  }
});

router.post('/courses/:id/lessons', async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: 'Invalid course id.' });
    const course = await Course.findById(req.params.id);
    if (!course) return res.status(404).json({ message: 'Course not found.' });
    const { chapterTitle, title, minutes = 20, notes = '', summary = '' } = req.body || {};
    if (!chapterTitle || String(chapterTitle).trim().length < 2) return res.status(400).json({ message: 'Chapter title is required.' });
    if (!title || String(title).trim().length < 2) return res.status(400).json({ message: 'Lesson title is required.' });
    const chapterName = String(chapterTitle).trim();
    let chapter = course.chapters.find((c) => c.title.toLowerCase() === chapterName.toLowerCase());
    if (!chapter) {
      course.chapters.push({ title: chapterName, description: '', lessons: [] });
      chapter = course.chapters[course.chapters.length - 1];
    }
    chapter.lessons.push({
      title: String(title).trim(),
      minutes: Math.min(Math.max(Number(minutes) || 20, 1), 240),
      summary: String(summary).slice(0, 400),
      notes: String(notes).slice(0, 4000),
    });
    await course.save();
    res.status(201).json({ message: `Lesson “${title}” added to ${course.title}.`, course });
  } catch (err) {
    next(err);
  }
});

router.get('/questions', async (req, res, next) => {
  try {
    const filter = req.query.courseSlug ? { courseSlug: req.query.courseSlug } : {};
    const questions = await Question.find(filter).sort({ courseSlug: 1, topic: 1 }).limit(300);
    res.json({ questions });
  } catch (err) {
    next(err);
  }
});

router.post('/questions', async (req, res, next) => {
  try {
    const { courseSlug, topic, question, options, answerIndex, explanation = '', difficulty = 'easy' } = req.body || {};
    if (!courseSlug) return res.status(400).json({ message: 'Choose a course.' });
    const course = await Course.findOne({ slug: courseSlug });
    if (!course) return res.status(404).json({ message: 'Course not found.' });
    if (!topic || String(topic).trim().length < 2) return res.status(400).json({ message: 'Topic is required.' });
    if (!question || String(question).trim().length < 5) return res.status(400).json({ message: 'Question must be at least 5 characters.' });
    if (!Array.isArray(options) || options.length !== 4 || options.some((o) => !String(o).trim())) {
      return res.status(400).json({ message: 'Exactly four non-empty options are required.' });
    }
    const idx = Number(answerIndex);
    if (![0, 1, 2, 3].includes(idx)) return res.status(400).json({ message: 'Choose the correct option (0–3).' });
    const created = await Question.create({
      courseSlug,
      topic: String(topic).trim(),
      question: String(question).trim(),
      options: options.map((o) => String(o).trim()),
      answerIndex: idx,
      explanation: String(explanation).slice(0, 500),
      difficulty: ['easy', 'medium', 'hard'].includes(difficulty) ? difficulty : 'easy',
    });
    res.status(201).json({ message: 'Question added to the question bank.', question: created });
  } catch (err) {
    next(err);
  }
});

router.delete('/questions/:id', async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: 'Invalid question id.' });
    const removed = await Question.findByIdAndDelete(req.params.id);
    if (!removed) return res.status(404).json({ message: 'Question not found.' });
    res.json({ message: 'Question deleted.' });
  } catch (err) {
    next(err);
  }
});

router.get('/performance', async (_req, res, next) => {
  try {
    const [courses, students, attempts, progress] = await Promise.all([
      Course.find().lean(),
      User.find({ role: 'student' }).lean(),
      QuizAttempt.aggregate([{ $group: { _id: '$courseSlug', attempts: { $sum: 1 }, avg: { $avg: '$percent' } } }]),
      LessonProgress.aggregate([{ $group: { _id: { user: '$user', slug: '$courseSlug' }, completed: { $sum: 1 } } }]),
    ]);
    const quizMap = new Map(attempts.map((a) => [a._id, a]));
    const progressMap = new Map(progress.map((p) => [`${p._id.user}::${p._id.slug}`, p.completed]));
    const rows = courses.map((c) => {
      const totalLessons = courseStructure(c).totalLessons || 1;
      const enrolled = students.filter((s) => s.enrolledCourses.includes(c.slug));
      const percents = enrolled.map((s) => Math.min(100, ((progressMap.get(`${s._id}::${c.slug}`) || 0) / totalLessons) * 100));
      const completedStudents = percents.filter((p) => p >= 100).length;
      const quiz = quizMap.get(c.slug);
      return {
        slug: c.slug,
        title: c.title,
        enrolled: enrolled.length,
        lessons: totalLessons,
        avgProgress: percents.length ? Math.round(percents.reduce((a, b) => a + b, 0) / percents.length) : 0,
        completionRate: enrolled.length ? Math.round((completedStudents / enrolled.length) * 100) : 0,
        quizAttempts: quiz ? quiz.attempts : 0,
        avgQuizScore: quiz ? Math.round(quiz.avg * 10) / 10 : null,
      };
    });
    res.json({ performance: rows });
  } catch (err) {
    next(err);
  }
});

export default router;
