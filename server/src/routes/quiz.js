import { Router } from 'express';
import mongoose from 'mongoose';
import Question from '../models/Question.js';
import Course from '../models/Course.js';
import QuizAttempt from '../models/QuizAttempt.js';
import Activity from '../models/Activity.js';
import { requireAuth } from '../middleware/auth.js';
import { quizStats, topicAccuracyList } from '../services/progressService.js';

const router = Router();

function titleMap(courses) {
  return Object.fromEntries(courses.map((c) => [c.slug, c.title]));
}

router.get('/topics', requireAuth, async (_req, res, next) => {
  try {
    const [rows, courses] = await Promise.all([
      Question.aggregate([{ $group: { _id: { courseSlug: '$courseSlug', topic: '$topic' }, count: { $sum: 1 } } }]),
      Course.find().lean(),
    ]);
    const titles = titleMap(courses);
    const topics = rows
      .map((r) => ({
        courseSlug: r._id.courseSlug,
        courseTitle: titles[r._id.courseSlug] || r._id.courseSlug,
        topic: r._id.topic,
        count: r.count,
      }))
      .sort((a, b) => a.courseTitle.localeCompare(b.courseTitle) || a.topic.localeCompare(b.topic));
    res.json({ topics });
  } catch (err) {
    next(err);
  }
});

router.get('/questions', requireAuth, async (req, res, next) => {
  try {
    const { courseSlug } = req.query;
    const topic = req.query.topic || 'all';
    const count = Math.min(Math.max(parseInt(req.query.count, 10) || 5, 1), 10);
    if (!courseSlug) return res.status(400).json({ message: 'Please choose a course.' });
    const course = await Course.findOne({ slug: courseSlug });
    if (!course) return res.status(404).json({ message: 'Course not found.' });

    const match = { courseSlug };
    if (topic !== 'all') match.topic = topic;
    const questions = await Question.aggregate([{ $match: match }, { $sample: { size: count } }]);
    if (!questions.length) {
      return res.status(404).json({ message: 'No questions are available for this topic yet.' });
    }
    res.json({
      courseSlug,
      courseTitle: course.title,
      topic,
      questions: questions.map((q) => ({
        id: String(q._id),
        question: q.question,
        options: q.options,
        topic: q.topic,
        difficulty: q.difficulty,
      })),
    });
  } catch (err) {
    next(err);
  }
});

router.post('/submit', requireAuth, async (req, res, next) => {
  try {
    const { courseSlug, topic, answers } = req.body || {};
    if (!courseSlug || !Array.isArray(answers) || !answers.length) {
      return res.status(400).json({ message: 'Submit at least one answer to see your result.' });
    }
    const ids = answers.map((a) => a.questionId).filter((id) => mongoose.isValidObjectId(id));
    const questions = await Question.find({ _id: { $in: ids } });
    const byId = new Map(questions.map((q) => [String(q._id), q]));

    const graded = [];
    for (const answer of answers) {
      const q = byId.get(String(answer.questionId));
      if (!q) continue;
      let selectedIndex = answer.selectedIndex;
      if (selectedIndex === null || selectedIndex === undefined || selectedIndex === '') selectedIndex = null;
      else selectedIndex = Number(selectedIndex);
      if (selectedIndex !== null && !(Number.isInteger(selectedIndex) && selectedIndex >= 0 && selectedIndex <= 3)) selectedIndex = null;
      const isCorrect = selectedIndex !== null && selectedIndex === q.answerIndex;
      graded.push({
        questionId: q._id,
        question: q.question,
        topic: q.topic,
        options: q.options,
        selectedIndex,
        selectedText: selectedIndex !== null ? q.options[selectedIndex] : '',
        correctIndex: q.answerIndex,
        correctText: q.options[q.answerIndex],
        isCorrect,
        explanation: q.explanation,
      });
    }
    if (!graded.length) return res.status(400).json({ message: 'No valid questions were submitted.' });

    const course = await Course.findOne({ slug: courseSlug }).lean();
    const courseTitle = course ? course.title : courseSlug;
    const topicLabel = !topic || topic === 'all' ? 'Mixed practice' : topic;
    const score = graded.filter((g) => g.isCorrect).length;
    const total = graded.length;
    const percent = Math.round((score / total) * 100);

    const attempt = await QuizAttempt.create({
      user: req.user._id,
      courseSlug,
      topic: topicLabel,
      answers: graded.map((g) => ({
        questionId: g.questionId,
        question: g.question,
        selectedIndex: g.selectedIndex,
        selectedText: g.selectedText,
        correctIndex: g.correctIndex,
        correctText: g.correctText,
        isCorrect: g.isCorrect,
        explanation: g.explanation,
      })),
      score,
      total,
      percent,
    });
    await Activity.create({
      user: req.user._id,
      type: 'quiz',
      text: `Scored ${score}/${total} on “${topicLabel}” quiz (${courseTitle})`,
      minutes: Math.max(5, total * 2),
    });

    // Recommendations based on missed answers and overall topic accuracy
    const allCourses = await Course.find().lean();
    const allTitles = titleMap(allCourses);
    const stats = await quizStats(req.user._id);
    const accuracy = topicAccuracyList(stats.byTopic);
    const recommendations = [];
    const wrongHere = graded.filter((g) => !g.isCorrect).length;
    if (wrongHere > 0) {
      const found = accuracy.find((t) => t.courseSlug === courseSlug && t.topic === topicLabel);
      recommendations.push({
        courseSlug,
        courseTitle,
        topic: topicLabel,
        reason: `You missed ${wrongHere} question${wrongHere > 1 ? 's' : ''} in this quiz${found ? ` (accuracy ${found.accuracy}%)` : ''} — revise this topic and retry the quiz.`,
      });
    }
    for (const t of accuracy) {
      if (recommendations.length >= 3) break;
      if (t.accuracy < 60 && !recommendations.some((r) => r.courseSlug === t.courseSlug && r.topic === t.topic)) {
        recommendations.push({
          courseSlug: t.courseSlug,
          courseTitle: allTitles[t.courseSlug] || (courseSlug === t.courseSlug ? courseTitle : t.courseSlug),
          topic: t.topic,
          reason: `Quiz accuracy is ${t.accuracy}% — spend some time revising this topic.`,
        });
      }
    }
    const courseTopics = await Question.distinct('topic', { courseSlug });
    const attempted = new Set(accuracy.filter((t) => t.courseSlug === courseSlug).map((t) => t.topic));
    const nextTopic = courseTopics.find((t) => !attempted.has(t));
    if (nextTopic && recommendations.length < 4) {
      recommendations.push({ courseSlug, courseTitle, topic: nextTopic, reason: 'Next topic to try in this course.' });
    }

    res.json({
      attemptId: attempt._id,
      courseSlug,
      courseTitle,
      topic: topicLabel,
      score,
      total,
      percent,
      results: graded.map((g) => ({
        questionId: String(g.questionId),
        question: g.question,
        options: g.options,
        selectedIndex: g.selectedIndex,
        correctIndex: g.correctIndex,
        isCorrect: g.isCorrect,
        explanation: g.explanation,
        topic: g.topic,
      })),
      recommendations,
    });
  } catch (err) {
    next(err);
  }
});

router.get('/history', requireAuth, async (req, res, next) => {
  try {
    const [attempts, courses] = await Promise.all([
      QuizAttempt.find({ user: req.user._id }).sort({ createdAt: -1 }).limit(30).lean(),
      Course.find().lean(),
    ]);
    const titles = titleMap(courses);
    res.json({
      attempts: attempts.map((a) => ({
        id: a._id,
        courseSlug: a.courseSlug,
        courseTitle: titles[a.courseSlug] || a.courseSlug,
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

router.get('/report', requireAuth, async (req, res, next) => {
  try {
    const [courses, stats] = await Promise.all([Course.find().lean(), quizStats(req.user._id)]);
    const titles = titleMap(courses);
    const attempts = stats.attempts;
    const trend = attempts.map((a) => ({
      id: a._id,
      date: a.createdAt,
      percent: a.percent,
      score: a.score,
      total: a.total,
      topic: a.topic,
      courseSlug: a.courseSlug,
      courseTitle: titles[a.courseSlug] || a.courseSlug,
    }));
    const bySubjectMap = new Map();
    for (const [slug, v] of stats.byCourse) {
      bySubjectMap.set(slug, {
        courseSlug: slug,
        courseTitle: titles[slug] || slug,
        attempts: v.attempts,
        average: Math.round((v.percentSum / v.attempts) * 10) / 10,
      });
    }
    const bySubject = [...bySubjectMap.values()].sort((a, b) => b.average - a.average);
    const accuracy = topicAccuracyList(stats.byTopic).map((t) => ({ ...t, courseTitle: titles[t.courseSlug] || t.courseSlug }));
    const strengths = accuracy.filter((t) => t.accuracy >= 80).sort((a, b) => b.accuracy - a.accuracy).slice(0, 6);
    const weaknesses = accuracy.filter((t) => t.accuracy < 60).slice(0, 6);

    let improvement = null;
    if (attempts.length >= 2) {
      const half = Math.floor(attempts.length / 2);
      const avg = (list) => Math.round((list.reduce((s, a) => s + a.percent, 0) / list.length) * 10) / 10;
      const firstAvg = avg(attempts.slice(0, half));
      const recentAvg = avg(attempts.slice(half));
      improvement = { firstAvg, recentAvg, delta: Math.round((recentAvg - firstAvg) * 10) / 10 };
    }

    res.json({
      attempts: stats.count,
      average: stats.avg,
      best: stats.best,
      trend,
      bySubject,
      topicAccuracy: accuracy,
      strengths,
      weaknesses,
      improvement,
    });
  } catch (err) {
    next(err);
  }
});

export default router;
