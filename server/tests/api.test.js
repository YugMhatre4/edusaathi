import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import mongoose from 'mongoose';
import { MongoMemoryServer } from 'mongodb-memory-server';
import request from 'supertest';

import { createApp } from '../src/app.js';
import { seedDatabase } from '../src/seed.js';
import Question from '../src/models/Question.js';
import Activity from '../src/models/Activity.js';
import ChatMessage from '../src/models/ChatMessage.js';

let mongo;
let app;
let studentToken;
let adminToken;

process.env.JWT_SECRET = 'test-secret';
delete process.env.OPENAI_API_KEY;
delete process.env.OPENAI_BASE_URL;
delete process.env.OPENAI_MODEL;

before(async () => {
  mongo = await MongoMemoryServer.create();
  await mongoose.connect(mongo.getUri('edusaathi_test'));
  await seedDatabase({ reset: true });
  app = createApp();
  const login = await request(app).post('/api/auth/login').send({ email: 'demo@edusaathi.app', password: 'Demo@1234' });
  studentToken = login.body.token;
  const admin = await request(app).post('/api/auth/login').send({ email: 'admin@edusaathi.app', password: 'Admin@1234' });
  adminToken = admin.body.token;
});

after(async () => {
  await mongoose.disconnect();
  await mongo.stop();
});

const auth = (req, token = studentToken) => req.set('Authorization', `Bearer ${token}`);

// ------------------------------------------------------------------ health & auth
test('health endpoint responds', async () => {
  const res = await request(app).get('/api/health');
  assert.equal(res.status, 200);
  assert.equal(res.body.status, 'ok');
});

test('demo logins work and return a token and public user', async () => {
  assert.ok(studentToken);
  assert.ok(adminToken);
  const me = await auth(request(app).get('/api/auth/me'));
  assert.equal(me.status, 200);
  assert.equal(me.body.user.email, 'demo@edusaathi.app');
  assert.equal(me.body.user.role, 'student');
  assert.equal(me.body.user.passwordHash, undefined);
});

test('registration validates input and creates a hashed-password account', async () => {
  const bad = await request(app).post('/api/auth/register').send({ name: 'A', email: 'not-an-email', password: '123' });
  assert.equal(bad.status, 400);
  const res = await request(app).post('/api/auth/register').send({ name: 'Neha Patil', email: 'neha@example.com', password: 'Password123' });
  assert.equal(res.status, 201);
  assert.ok(res.body.token);
  assert.equal(res.body.user.name, 'Neha Patil');
  const dup = await request(app).post('/api/auth/register').send({ name: 'Neha Again', email: 'neha@example.com', password: 'Password123' });
  assert.equal(dup.status, 409);
});

test('login rejects a wrong password', async () => {
  const res = await request(app).post('/api/auth/login').send({ email: 'demo@edusaathi.app', password: 'wrong-password' });
  assert.equal(res.status, 401);
});

test('forgot password validates email and answers neutrally', async () => {
  const bad = await request(app).post('/api/auth/forgot-password').send({ email: 'nope' });
  assert.equal(bad.status, 400);
  const res = await request(app).post('/api/auth/forgot-password').send({ email: 'demo@edusaathi.app' });
  assert.equal(res.status, 200);
  assert.match(res.body.message, /If an account exists/);
});

test('protected routes require a valid token', async () => {
  const noToken = await request(app).get('/api/dashboard');
  assert.equal(noToken.status, 401);
  const badToken = await request(app).get('/api/dashboard').set('Authorization', 'Bearer not-a-token');
  assert.equal(badToken.status, 401);
});

test('profile can be updated and invalid values are rejected', async () => {
  const bad = await auth(request(app).patch('/api/profile')).send({ dailyGoalMinutes: 5 });
  assert.equal(bad.status, 400);
  const res = await auth(request(app).patch('/api/profile')).send({ name: 'Aarav S.', dailyGoalMinutes: 75, preferredLanguage: 'hi' });
  assert.equal(res.status, 200);
  assert.equal(res.body.user.name, 'Aarav S.');
  assert.equal(res.body.user.dailyGoalMinutes, 75);
  assert.equal(res.body.user.preferredLanguage, 'hi');
  // restore for later tests
  await auth(request(app).patch('/api/profile')).send({ name: 'Aarav Sharma', dailyGoalMinutes: 60, preferredLanguage: 'en' });
});

// ------------------------------------------------------------------ courses & progress
test('courses endpoint lists six courses with per-user progress', async () => {
  const res = await auth(request(app).get('/api/courses'));
  assert.equal(res.status, 200);
  assert.equal(res.body.courses.length, 6);
  const pf = res.body.courses.find((c) => c.slug === 'programming-fundamentals');
  assert.equal(pf.enrolled, true);
  assert.ok(pf.progress.completed > 0);
  assert.ok(pf.progress.percent > 0 && pf.progress.percent <= 100);
  assert.equal(pf.enrolled, true);
  const ai = res.body.courses.find((c) => c.slug === 'artificial-intelligence');
  assert.equal(ai.enrolled, false);
});

test('course detail includes chapters, lessons and notes', async () => {
  const res = await auth(request(app).get('/api/courses/mathematics'));
  assert.equal(res.status, 200);
  assert.equal(res.body.course.title, 'Mathematics');
  assert.equal(res.body.course.chapters.length, 3);
  const first = res.body.course.chapters[0].lessons[0];
  assert.ok(first.title);
  assert.ok(first.notes.length > 40);
  assert.equal(typeof first.completed, 'boolean');
});

test('unknown course returns 404', async () => {
  const res = await auth(request(app).get('/api/courses/does-not-exist'));
  assert.equal(res.status, 404);
});

test('enrolling in a new course updates the dashboard enrolled count', async () => {
  const before = await auth(request(app).get('/api/dashboard'));
  const res = await auth(request(app).post('/api/courses/artificial-intelligence/enroll'));
  assert.equal(res.status, 200);
  assert.equal(res.body.course.enrolled, true);
  const afterDash = await auth(request(app).get('/api/dashboard'));
  assert.equal(afterDash.body.stats.coursesEnrolled, before.body.stats.coursesEnrolled + 1);
  // enrolling again is idempotent
  const again = await auth(request(app).post('/api/courses/artificial-intelligence/enroll'));
  assert.equal(again.status, 200);
  const dash2 = await auth(request(app).get('/api/dashboard'));
  assert.equal(dash2.body.stats.coursesEnrolled, afterDash.body.stats.coursesEnrolled);
});

test('completing a lesson updates progress, activity and the course detail', async () => {
  const detail = await auth(request(app).get('/api/courses/science'));
  const lesson = detail.body.course.chapters[0].lessons[0];
  assert.equal(lesson.completed, false);

  const before = await auth(request(app).get('/api/dashboard'));
  const res = await auth(request(app).post(`/api/courses/science/lessons/${lesson.id}/complete`)).send({ completed: true });
  assert.equal(res.status, 200);
  assert.equal(res.body.activityCreated, true);
  assert.ok(res.body.progress.completed >= 1);
  assert.equal(res.body.progress.total, 6);

  const after = await auth(request(app).get('/api/courses/science'));
  assert.equal(after.body.course.chapters[0].lessons[0].completed, true);

  const dash = await auth(request(app).get('/api/dashboard'));
  assert.equal(dash.body.stats.lessonsCompleted, before.body.stats.lessonsCompleted + 1);

  // marking the same lesson complete again does not duplicate the activity
  const again = await auth(request(app).post(`/api/courses/science/lessons/${lesson.id}/complete`)).send({ completed: true });
  assert.equal(again.body.activityCreated, false);

  // un-completing the lesson reduces progress again
  const undo = await auth(request(app).post(`/api/courses/science/lessons/${lesson.id}/complete`)).send({ completed: false });
  assert.equal(undo.status, 200);
  assert.equal(undo.body.progress.completed, 0);
});

test('completing a lesson in an unknown course or invalid id returns 404/400', async () => {
  const bad = await auth(request(app).post('/api/courses/science/lessons/not-an-id/complete')).send({ completed: true });
  assert.equal(bad.status, 400);
  const missing = await auth(request(app).post('/api/courses/nope/lessons/507f1f77bcf86cd799439011/complete')).send({ completed: true });
  assert.equal(missing.status, 404);
});

test('dashboard returns all required statistics and weekly data for the demo student', async () => {
  const res = await auth(request(app).get('/api/dashboard'));
  assert.equal(res.status, 200);
  const { stats, weekly, recentActivity, recommendations, continueLearning, user } = res.body;
  assert.equal(user.name, 'Aarav Sharma');
  assert.equal(stats.coursesEnrolled, 4);
  assert.ok(stats.learningHours > 0);
  assert.ok(stats.lessonsCompleted >= 10);
  assert.ok(typeof stats.quizAverage === 'number' && stats.quizAverage > 0 && stats.quizAverage <= 100);
  assert.ok(stats.overallProgress > 0 && stats.overallProgress <= 100);
  assert.equal(stats.dailyGoalMinutes, 60);
  assert.equal(weekly.length, 7);
  assert.ok(weekly.some((w) => w.minutes > 0));
  assert.ok(Array.isArray(recentActivity) && recentActivity.length > 0);
  assert.ok(Array.isArray(recommendations) && recommendations.length > 0);
  assert.equal(continueLearning.length, 4);
  assert.ok(continueLearning.every((c) => typeof c.percent === 'number'));
});

// ------------------------------------------------------------------ quiz
test('quiz topics list topics with question counts', async () => {
  const res = await auth(request(app).get('/api/quiz/topics'));
  assert.equal(res.status, 200);
  const algebra = res.body.topics.find((t) => t.courseSlug === 'mathematics' && t.topic === 'Algebra');
  assert.ok(algebra);
  assert.equal(algebra.count, 3);
  assert.equal(algebra.courseTitle, 'Mathematics');
});

test('quiz questions never expose the answer key', async () => {
  const res = await auth(request(app).get('/api/quiz/questions').query({ courseSlug: 'programming-fundamentals', topic: 'Variables and Data Types', count: 3 }));
  assert.equal(res.status, 200);
  assert.equal(res.body.questions.length, 3);
  for (const q of res.body.questions) {
    assert.equal(q.options.length, 4);
    assert.equal(q.answerIndex, undefined);
    assert.equal(q.explanation, undefined);
  }
});

test('quiz questions support mixed practice across a course', async () => {
  const res = await auth(request(app).get('/api/quiz/questions').query({ courseSlug: 'science', topic: 'all', count: 6 }));
  assert.equal(res.status, 200);
  assert.equal(res.body.questions.length, 6);
});

test('submitting all-correct answers scores 100% and stores the attempt', async () => {
  const quiz = await auth(request(app).get('/api/quiz/questions').query({ courseSlug: 'science', topic: 'Physics', count: 3 }));
  const ids = quiz.body.questions.map((q) => q.id);
  const dbQuestions = await Question.find({ _id: { $in: ids } });
  const byId = new Map(dbQuestions.map((q) => [String(q._id), q]));
  const answers = ids.map((id) => ({ questionId: id, selectedIndex: byId.get(id).answerIndex }));
  const res = await auth(request(app).post('/api/quiz/submit')).send({ courseSlug: 'science', topic: 'Physics', answers });
  assert.equal(res.status, 200);
  assert.equal(res.body.score, 3);
  assert.equal(res.body.total, 3);
  assert.equal(res.body.percent, 100);
  assert.ok(res.body.results.every((r) => r.isCorrect));
  assert.ok(res.body.results.every((r) => r.explanation.length > 0));
  assert.equal(res.body.recommendations.some((r) => r.topic === 'Biology' || r.topic === 'Chemistry'), true);

  const history = await auth(request(app).get('/api/quiz/history'));
  assert.ok(history.body.attempts.some((a) => a.topic === 'Physics' && a.score === 3 && a.courseTitle === 'Science'));
});

test('submitting wrong answers scores 0 and recommends the topic for revision', async () => {
  const quiz = await auth(request(app).get('/api/quiz/questions').query({ courseSlug: 'database-management', topic: 'Design', count: 3 }));
  const ids = quiz.body.questions.map((q) => q.id);
  const dbQuestions = await Question.find({ _id: { $in: ids } });
  const byId = new Map(dbQuestions.map((q) => [String(q._id), q]));
  const answers = ids.map((id) => ({ questionId: id, selectedIndex: (byId.get(id).answerIndex + 1) % 4 }));
  const res = await auth(request(app).post('/api/quiz/submit')).send({ courseSlug: 'database-management', topic: 'Design', answers });
  assert.equal(res.status, 200);
  assert.equal(res.body.score, 0);
  assert.equal(res.body.percent, 0);
  assert.ok(res.body.results.every((r) => !r.isCorrect));
  assert.ok(res.body.results.every((r) => r.correctIndex !== r.selectedIndex));
  assert.ok(res.body.recommendations.some((r) => r.topic === 'Design'));
});

test('unanswered questions count as incorrect and empty submissions are rejected', async () => {
  const quiz = await auth(request(app).get('/api/quiz/questions').query({ courseSlug: 'science', topic: 'Chemistry', count: 3 }));
  const ids = quiz.body.questions.map((q) => q.id);
  const res = await auth(request(app).post('/api/quiz/submit')).send({ courseSlug: 'science', topic: 'Chemistry', answers: ids.map((id) => ({ questionId: id, selectedIndex: null })) });
  assert.equal(res.status, 200);
  assert.equal(res.body.score, 0);
  assert.ok(res.body.results.every((r) => r.selectedIndex === null));
  const bad = await auth(request(app).post('/api/quiz/submit')).send({ courseSlug: 'science', topic: 'Chemistry', answers: [] });
  assert.equal(bad.status, 400);
});

test('quiz history is private to each student', async () => {
  const reg = await request(app).post('/api/auth/register').send({ name: 'New Student', email: 'fresh@example.com', password: 'Password123' });
  const freshToken = reg.body.token;
  const history = await auth(request(app).get('/api/quiz/history'), freshToken);
  assert.equal(history.status, 200);
  assert.equal(history.body.attempts.length, 0);
});

// ------------------------------------------------------------------ learning path
test('learning path returns profile, recommendations, topics and a weekly timetable', async () => {
  const res = await auth(request(app).get('/api/learning-path'));
  assert.equal(res.status, 200);
  const { profile, subjects, weakTopics, recommendedTopics, timetable, completedTopics, pendingTopics, topics } = res.body;
  assert.equal(profile.level, 'intermediate');
  assert.equal(profile.dailyGoalMinutes, 60);
  assert.equal(subjects.length, 6);
  assert.ok(weakTopics.length >= 1, 'demo student has weak quiz topics');
  assert.ok(weakTopics.some((w) => w.topic === 'Calculus Basics'));
  assert.ok(recommendedTopics.length >= 3);
  assert.equal(timetable.length, 7);
  assert.equal(timetable[0].day, 'Monday');
  assert.equal(timetable.filter((d) => d.today).length, 1, 'exactly one timetable day is marked today');
  assert.ok(timetable[0].blocks.length === 2);
  assert.equal(timetable[0].blocks.reduce((s, b) => s + b.minutes, 0), 60);
  assert.ok(completedTopics.length >= 1);
  assert.ok(pendingTopics.length >= 1);
  assert.equal(topics.length, completedTopics.length + pendingTopics.length);
});

test('saving learning preferences updates level, subjects and the timetable', async () => {
  const bad = await auth(request(app).post('/api/learning-path')).send({ level: 'expert' });
  assert.equal(bad.status, 400);
  const res = await auth(request(app).post('/api/learning-path')).send({
    selectedSubjects: ['science', 'mathematics', 'not-a-course'],
    level: 'beginner',
    dailyGoalMinutes: 45,
  });
  assert.equal(res.status, 200);
  assert.equal(res.body.profile.level, 'beginner');
  assert.equal(res.body.profile.dailyGoalMinutes, 45);
  assert.deepEqual(res.body.profile.selectedSubjects, ['science', 'mathematics']);
  // with 45 minutes per day the timetable has a single 45-minute block
  assert.equal(res.body.timetable[0].blocks.length, 1);
  assert.equal(res.body.timetable[0].blocks[0].minutes, 45);
  // restore demo preference
  await auth(request(app).post('/api/learning-path')).send({
    selectedSubjects: ['programming-fundamentals', 'mathematics', 'data-structures', 'artificial-intelligence'],
    level: 'intermediate',
    dailyGoalMinutes: 60,
  });
});

// ------------------------------------------------------------------ AI tutor
test('tutor history returns seeded chat and mode flags', async () => {
  const res = await auth(request(app).get('/api/tutor/messages'));
  assert.equal(res.status, 200);
  assert.ok(res.body.messages.length >= 2);
  assert.equal(res.body.aiEnabled, false);
  assert.ok(res.body.suggestedQuestions.length >= 3);
  assert.ok(res.body.topics.length >= 10);
});

test('tutor explains a topic in demo mode and saves both messages', async () => {
  const before = await ChatMessage.countDocuments();
  const res = await auth(request(app).post('/api/tutor/chat')).send({ message: 'Explain machine learning' });
  assert.equal(res.status, 200);
  assert.equal(res.body.reply.source, 'demo');
  assert.equal(res.body.reply.topic, 'machine-learning');
  assert.match(res.body.reply.content, /Machine learning/);
  assert.ok(res.body.reply.suggestions.length > 0);
  assert.equal(await ChatMessage.countDocuments(), before + 2);
});

test('tutor gives a hint first, then steps as a follow-up', async () => {
  const hint = await auth(request(app).post('/api/tutor/chat')).send({ message: 'Give me a hint about quadratic equations' });
  assert.equal(hint.status, 200);
  assert.equal(hint.body.reply.type, 'hint');
  assert.equal(hint.body.reply.topic, 'quadratic-equations');
  assert.match(hint.body.reply.content, /hint/i);

  const steps = await auth(request(app).post('/api/tutor/chat')).send({ message: 'Show me the steps' });
  assert.equal(steps.body.reply.type, 'steps');
  assert.equal(steps.body.reply.topic, 'quadratic-equations');
  assert.match(steps.body.reply.content, /1\./);
});

test('tutor follow-up example reuses the previous topic', async () => {
  await auth(request(app).post('/api/tutor/chat')).send({ message: 'What is photosynthesis?' });
  const res = await auth(request(app).post('/api/tutor/chat')).send({ message: 'Give an example' });
  assert.equal(res.status, 200);
  assert.equal(res.body.reply.type, 'example');
  assert.equal(res.body.reply.topic, 'photosynthesis');
  assert.match(res.body.reply.content, /leaf|plant|glucose/i);
});

test('tutor treats "Show me an example" as an example request, not steps', async () => {
  await auth(request(app).post('/api/tutor/chat')).send({ message: 'Explain machine learning' });
  const res = await auth(request(app).post('/api/tutor/chat')).send({ message: 'Show me an example' });
  assert.equal(res.status, 200);
  assert.equal(res.body.reply.type, 'example');
  assert.equal(res.body.reply.topic, 'machine-learning');
  assert.match(res.body.reply.content, /example/i);
});

test('tutor answers in Hindi and Marathi', async () => {
  const hi = await auth(request(app).post('/api/tutor/chat')).send({ message: 'मशीन लर्निंग समझाइए', language: 'hi' });
  assert.equal(hi.status, 200);
  assert.equal(hi.body.reply.language, 'hi');
  assert.equal(hi.body.reply.topic, 'machine-learning');
  assert.match(hi.body.reply.content, /[\u0900-\u097F]/);
  assert.match(hi.body.reply.content, /मशीन लर्निंग/);

  const mr = await auth(request(app).post('/api/tutor/chat')).send({ message: 'प्रकाशसंश्लेषण काय आहे?', language: 'mr' });
  assert.equal(mr.status, 200);
  assert.equal(mr.body.reply.language, 'mr');
  assert.equal(mr.body.reply.topic, 'photosynthesis');
  assert.match(mr.body.reply.content, /प्रकाशसंश्लेषण/);
});

test('tutor handles a linear equation with hint-first and then the solution', async () => {
  const hint = await auth(request(app).post('/api/tutor/chat')).send({ message: 'Solve 2x + 3 = 11' });
  assert.equal(hint.status, 200);
  assert.equal(hint.body.reply.type, 'hint');
  assert.match(hint.body.reply.content, /Hint/);
  const steps = await auth(request(app).post('/api/tutor/chat')).send({ message: 'Show me the steps' });
  assert.equal(steps.body.reply.type, 'steps');
  assert.match(steps.body.reply.content, /x = 4/);
});

test('tutor gives a clear fallback for unknown topics and rejects empty messages', async () => {
  const res = await auth(request(app).post('/api/tutor/chat')).send({ message: 'Who won the football world cup in 2018?' });
  assert.equal(res.status, 200);
  assert.equal(res.body.reply.type, 'fallback');
  assert.match(res.body.reply.content, /don't have a prepared note/);
  const empty = await auth(request(app).post('/api/tutor/chat')).send({ message: '   ' });
  assert.equal(empty.status, 400);
});

test('tutor history can be cleared', async () => {
  const res = await auth(request(app).delete('/api/tutor/messages'));
  assert.equal(res.status, 200);
  const history = await auth(request(app).get('/api/tutor/messages'));
  assert.equal(history.body.messages.length, 0);
});

// ------------------------------------------------------------------ LLM integration (stub server)
test('tutor uses the OpenAI-compatible API when configured and labels the reply as llm', async () => {
  const stub = http.createServer((req, res) => {
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify({ choices: [{ message: { role: 'assistant', content: 'LLM answer: machine learning learns patterns from data.' } }] }));
  });
  await new Promise((resolve) => stub.listen(0, '127.0.0.1', resolve));
  const port = stub.address().port;
  process.env.OPENAI_API_KEY = 'test-key';
  process.env.OPENAI_BASE_URL = `http://127.0.0.1:${port}/v1`;
  process.env.OPENAI_MODEL = 'stub-model';
  try {
    const res = await auth(request(app).post('/api/tutor/chat')).send({ message: 'Can you tell me about machine learning?' });
    assert.equal(res.status, 200);
    assert.equal(res.body.reply.source, 'llm');
    assert.match(res.body.reply.content, /LLM answer/);
    assert.equal(res.body.aiEnabled, true);
  } finally {
    delete process.env.OPENAI_API_KEY;
    delete process.env.OPENAI_BASE_URL;
    delete process.env.OPENAI_MODEL;
    await new Promise((resolve) => stub.close(resolve));
  }
});

test('tutor falls back to the demo tutor when the AI API fails', async () => {
  process.env.OPENAI_API_KEY = 'test-key';
  process.env.OPENAI_BASE_URL = 'http://127.0.0.1:1/v1';
  try {
    const res = await auth(request(app).post('/api/tutor/chat')).send({ message: 'Explain photosynthesis' });
    assert.equal(res.status, 200);
    assert.equal(res.body.reply.source, 'demo');
    assert.match(res.body.reply.content, /photosynthesis/i);
    assert.match(res.body.reply.notice || '', /could not be reached/);
  } finally {
    delete process.env.OPENAI_API_KEY;
    delete process.env.OPENAI_BASE_URL;
  }
});

// ------------------------------------------------------------------ admin
test('students cannot access admin endpoints', async () => {
  const res = await auth(request(app).get('/api/admin/students'));
  assert.equal(res.status, 403);
  const noAuth = await request(app).get('/api/admin/students');
  assert.equal(noAuth.status, 401);
});

test('admin overview, students and performance endpoints return data', async () => {
  const overview = await auth(request(app).get('/api/admin/overview'), adminToken);
  assert.equal(overview.status, 200);
  assert.ok(overview.body.stats.students >= 2);
  assert.equal(overview.body.stats.courses, 6);
  assert.ok(overview.body.stats.questions >= 54);
  assert.ok(overview.body.recentAttempts.length > 0);

  const students = await auth(request(app).get('/api/admin/students'), adminToken);
  assert.equal(students.status, 200);
  const demo = students.body.students.find((s) => s.email === 'demo@edusaathi.app');
  assert.ok(demo);
  assert.ok(demo.completedLessons >= 10);
  assert.ok(demo.progressPercent > 0);
  assert.ok(typeof demo.quizAverage === 'number');

  const perf = await auth(request(app).get('/api/admin/performance'), adminToken);
  assert.equal(perf.status, 200);
  assert.equal(perf.body.performance.length, 6);
  const math = perf.body.performance.find((p) => p.slug === 'mathematics');
  assert.ok(math.enrolled >= 1);
  assert.ok(math.quizAttempts >= 2);
});

test('admin can create a course, add a lesson and a question, then delete them', async () => {
  const bad = await auth(request(app).post('/api/admin/courses'), adminToken).send({ title: 'x' });
  assert.equal(bad.status, 400);

  const created = await auth(request(app).post('/api/admin/courses'), adminToken).send({
    title: 'Web Development Basics',
    description: 'HTML, CSS and JavaScript from scratch.',
    category: 'Computer Science',
    level: 'beginner',
    hours: 8,
  });
  assert.equal(created.status, 201);
  assert.equal(created.body.course.slug, 'web-development-basics');
  const courseId = created.body.course._id;

  const lesson = await auth(request(app).post(`/api/admin/courses/${courseId}/lessons`), adminToken).send({
    chapterTitle: 'HTML Foundations',
    title: 'Structure of a web page',
    minutes: 25,
    notes: 'HTML describes the structure of a page using elements and attributes.',
    summary: 'HTML gives a page its structure.',
  });
  assert.equal(lesson.status, 201);
  assert.equal(lesson.body.course.chapters.length, 1);
  assert.equal(lesson.body.course.chapters[0].lessons[0].title, 'Structure of a web page');

  const newCourse = await auth(request(app).get('/api/courses/web-development-basics'));
  assert.equal(newCourse.status, 200);
  assert.equal(newCourse.body.course.lessonCount, 1);

  const badQuestion = await auth(request(app).post('/api/admin/questions'), adminToken).send({
    courseSlug: 'web-development-basics', topic: 'HTML Foundations', question: 'What does HTML stand for?', options: ['a', 'b'], answerIndex: 0,
  });
  assert.equal(badQuestion.status, 400);

  const question = await auth(request(app).post('/api/admin/questions'), adminToken).send({
    courseSlug: 'web-development-basics',
    topic: 'HTML Foundations',
    question: 'Which tag creates the largest heading in HTML?',
    options: ['<h1>', '<h6>', '<head>', '<title>'],
    answerIndex: 0,
    explanation: 'h1 is the largest heading; h6 is the smallest.',
    difficulty: 'easy',
  });
  assert.equal(question.status, 201);
  const qid = question.body.question._id;

  const list = await auth(request(app).get('/api/admin/questions').query({ courseSlug: 'web-development-basics' }), adminToken);
  assert.equal(list.body.questions.length, 1);

  const delQ = await auth(request(app).delete(`/api/admin/questions/${qid}`), adminToken);
  assert.equal(delQ.status, 200);
  const delCourse = await auth(request(app).delete(`/api/admin/courses/${courseId}`), adminToken);
  assert.equal(delCourse.status, 200);
  const gone = await auth(request(app).get('/api/courses/web-development-basics'));
  assert.equal(gone.status, 404);
});

test('activity log records recent lesson, quiz and tutor events', async () => {
  const activities = await Activity.find({ type: { $in: ['lesson', 'quiz', 'tutor'] } }).limit(1);
  assert.ok(activities.length >= 1);
});
