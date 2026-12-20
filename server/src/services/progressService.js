import Course from '../models/Course.js';
import LessonProgress from '../models/LessonProgress.js';
import QuizAttempt from '../models/QuizAttempt.js';
import Activity from '../models/Activity.js';

const DAY_MS = 24 * 60 * 60 * 1000;

export function dayKey(date) {
  return new Date(date).toISOString().slice(0, 10);
}

export function courseStructure(course) {
  const lessons = [];
  for (const chapter of course.chapters) {
    for (const lesson of chapter.lessons) {
      lessons.push({
        lessonId: String(lesson._id),
        chapterTitle: chapter.title,
        lessonTitle: lesson.title,
        minutes: lesson.minutes,
      });
    }
  }
  return {
    lessons,
    totalLessons: lessons.length,
    totalMinutes: lessons.reduce((sum, l) => sum + l.minutes, 0),
    chapterCount: course.chapters.length,
  };
}

/** Map of courseSlug -> { completed, total, percent, completedIds:Set, nextLesson } for one user. */
export async function progressByCourse(userId) {
  const [courses, progressRows] = await Promise.all([
    Course.find().sort({ title: 1 }),
    LessonProgress.find({ user: userId }),
  ]);
  const doneByLesson = new Set(progressRows.map((p) => String(p.lessonId)));
  const map = {};
  for (const course of courses) {
    const structure = courseStructure(course);
    const completed = structure.lessons.filter((l) => doneByLesson.has(l.lessonId)).length;
    const nextLesson = structure.lessons.find((l) => !doneByLesson.has(l.lessonId)) || null;
    map[course.slug] = {
      completed,
      total: structure.totalLessons,
      percent: structure.totalLessons ? Math.round((completed / structure.totalLessons) * 100) : 0,
      completedIds: new Set(structure.lessons.filter((l) => doneByLesson.has(l.lessonId)).map((l) => l.lessonId)),
      nextLesson,
    };
  }
  return map;
}

export async function quizStats(userId) {
  const attempts = await QuizAttempt.find({ user: userId }).sort({ createdAt: 1 });
  const count = attempts.length;
  const avg = count ? Math.round((attempts.reduce((s, a) => s + a.percent, 0) / count) * 10) / 10 : null;
  const best = count ? Math.max(...attempts.map((a) => a.percent)) : null;

  const byTopic = new Map(); // `${courseSlug}::${topic}` -> {correct, total}
  const byCourse = new Map();
  for (const attempt of attempts) {
    for (const ans of attempt.answers) {
      const key = `${attempt.courseSlug}::${attempt.topic}`;
      if (!byTopic.has(key)) byTopic.set(key, { courseSlug: attempt.courseSlug, topic: attempt.topic, correct: 0, total: 0 });
      const entry = byTopic.get(key);
      entry.total += 1;
      if (ans.isCorrect) entry.correct += 1;
    }
    if (!byCourse.has(attempt.courseSlug)) byCourse.set(attempt.courseSlug, { attempts: 0, percentSum: 0 });
    const c = byCourse.get(attempt.courseSlug);
    c.attempts += 1;
    c.percentSum += attempt.percent;
  }
  return { attempts, count, avg, best, byTopic, byCourse };
}

/** Topic accuracy list: [{courseSlug, topic, correct, total, accuracy}] sorted weakest first. */
export function topicAccuracyList(byTopic) {
  const list = [];
  for (const v of byTopic.values()) {
    if (!v.total) continue;
    list.push({ ...v, accuracy: Math.round((v.correct / v.total) * 100) });
  }
  return list.sort((a, b) => a.accuracy - b.accuracy);
}

export function lastDays(days = 7) {
  const out = [];
  const now = new Date();
  for (let i = days - 1; i >= 0; i -= 1) {
    const d = new Date(now.getTime() - i * DAY_MS);
    out.push({ key: dayKey(d), date: d, label: d.toLocaleDateString('en-US', { weekday: 'short', timeZone: 'UTC' }) });
  }
  return out;
}

/** Total minutes of Activity per day for the last `days` days. */
export async function weeklyStudyMinutes(userId, days = 7) {
  const buckets = lastDays(days);
  const start = new Date(buckets[0].date);
  start.setUTCHours(0, 0, 0, 0);
  const activities = await Activity.find({ user: userId, createdAt: { $gte: start }, minutes: { $gt: 0 } });
  const sums = new Map(buckets.map((b) => [b.key, 0]));
  for (const a of activities) {
    const key = dayKey(a.createdAt);
    if (sums.has(key)) sums.set(key, sums.get(key) + a.minutes);
  }
  return buckets.map((b) => ({ label: b.label, date: b.key, minutes: sums.get(b.key) || 0 }));
}

export async function totalLearningMinutes(userId) {
  const [activitySum] = await Activity.aggregate([
    { $match: { user: userId, minutes: { $gt: 0 } } },
    { $group: { _id: null, total: { $sum: '$minutes' } } },
  ]);
  return activitySum ? activitySum.total : 0;
}
