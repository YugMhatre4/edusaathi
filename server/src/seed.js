import bcrypt from 'bcryptjs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import mongoose from 'mongoose';
import User from './models/User.js';
import Course from './models/Course.js';
import Question from './models/Question.js';
import LessonProgress from './models/LessonProgress.js';
import Activity from './models/Activity.js';
import QuizAttempt from './models/QuizAttempt.js';
import ChatMessage from './models/ChatMessage.js';
import { COURSES, QUESTIONS, DEMO_USERS } from './data/seedData.js';
import { TOPICS } from './data/tutorKnowledge.js';
import { connectDB, disconnectDB } from './db.js';

const DAY_MS = 24 * 60 * 60 * 1000;

async function createWithDate(Model, doc, date) {
  const created = await Model.create(doc);
  await Model.collection.updateOne({ _id: created._id }, { $set: { createdAt: date, updatedAt: date } });
  return created;
}

function daysAgo(days, hour = 18) {
  const d = new Date(Date.now() - days * DAY_MS);
  d.setUTCHours(hour, 0, 0, 0);
  return d;
}

async function seedProgressForStudent(student, courses) {
  const bySlug = Object.fromEntries(courses.map((c) => [c.slug, c]));
  const plan = [
    ['programming-fundamentals', 0, 3],
    ['programming-fundamentals', 1, 2],
    ['mathematics', 0, 3],
    ['data-structures', 0, 2],
  ];
  let dayOffset = 5;
  let created = 0;
  for (const [slug, chapterIndex, count] of plan) {
    const course = bySlug[slug];
    const chapter = course.chapters[chapterIndex];
    for (let i = 0; i < count && i < chapter.lessons.length; i += 1) {
      const lesson = chapter.lessons[i];
      const when = daysAgo(dayOffset, 17 + (i % 3));
      await createWithDate(
        LessonProgress,
        {
          user: student._id,
          courseSlug: course.slug,
          lessonId: lesson._id,
          chapterTitle: chapter.title,
          lessonTitle: lesson.title,
          minutes: lesson.minutes,
        },
        when
      );
      await createWithDate(
        Activity,
        {
          user: student._id,
          type: 'lesson',
          text: `Completed “${lesson.title}” in ${course.title}`,
          minutes: lesson.minutes,
        },
        when
      );
      created += 1;
      dayOffset = Math.max(0, dayOffset - (i % 2 === 0 ? 1 : 0));
    }
  }
  return created;
}

async function seedQuizAttemptsForStudent(student) {
  const plan = [
    { courseSlug: 'programming-fundamentals', topic: 'Variables and Data Types', correct: 3, ago: 5 },
    { courseSlug: 'mathematics', topic: 'Algebra', correct: 2, ago: 4 },
    { courseSlug: 'programming-fundamentals', topic: 'Control Flow', correct: 3, ago: 3 },
    { courseSlug: 'mathematics', topic: 'Calculus Basics', correct: 1, ago: 2 },
    { courseSlug: 'data-structures', topic: 'Linear Structures', correct: 1, ago: 1 },
    { courseSlug: 'programming-fundamentals', topic: 'Working with Data', correct: 2, ago: 0 },
  ];
  let attempts = 0;
  for (const item of plan) {
    const questions = await Question.find({ courseSlug: item.courseSlug, topic: item.topic }).limit(5);
    if (!questions.length) continue;
    const answers = questions.slice(0, Math.max(3, Math.min(5, questions.length))).map((q, i) => {
      const isCorrect = i < item.correct;
      const selectedIndex = isCorrect ? q.answerIndex : (q.answerIndex + 1) % 4;
      return {
        questionId: q._id,
        question: q.question,
        selectedIndex,
        selectedText: q.options[selectedIndex] || '',
        correctIndex: q.answerIndex,
        correctText: q.options[q.answerIndex],
        isCorrect,
        explanation: q.explanation,
      };
    });
    const total = answers.length;
    const score = answers.filter((a) => a.isCorrect).length;
    const percent = Math.round((score / total) * 100);
    const when = daysAgo(item.ago, 19);
    const attempt = await createWithDate(
      QuizAttempt,
      { user: student._id, courseSlug: item.courseSlug, topic: item.topic, answers, score, total, percent },
      when
    );
    await createWithDate(
      Activity,
      { user: student._id, type: 'quiz', text: `Scored ${score}/${total} on “${item.topic}” quiz`, minutes: Math.max(5, total * 2) },
      new Date(when.getTime() + 5 * 60 * 1000)
    );
    attempts += 1;
    void attempt;
  }
  return attempts;
}

async function seedChatForStudent(student) {
  const topic = TOPICS[0];
  const when = daysAgo(3, 20);
  await createWithDate(
    ChatMessage,
    { user: student._id, sessionId: 'default', role: 'user', content: 'Explain machine learning', language: 'en' },
    when
  );
  await createWithDate(
    ChatMessage,
    {
      user: student._id,
      sessionId: 'default',
      role: 'assistant',
      content: `**${topic.title.en}**\n${topic.summary.en}\n\n${topic.explain.en}`,
      topic: topic.key,
      source: 'demo',
      type: 'explain',
      language: 'en',
      suggestions: ['Give an example', 'Show me the steps', 'Give me a hint', 'Summarise this topic'],
    },
    new Date(when.getTime() + 4000)
  );
  await createWithDate(
    Activity,
    { user: student._id, type: 'tutor', text: 'Asked the AI tutor about Machine Learning', minutes: 0 },
    new Date(when.getTime() + 5000)
  );
}

export async function seedDatabase({ reset = false } = {}) {
  if (!reset) {
    const existing = await Course.countDocuments();
    if (existing > 0) return { skipped: true };
  } else {
    await Promise.all([
      User.deleteMany({}),
      Course.deleteMany({}),
      Question.deleteMany({}),
      LessonProgress.deleteMany({}),
      Activity.deleteMany({}),
      QuizAttempt.deleteMany({}),
      ChatMessage.deleteMany({}),
    ]);
  }

  const courses = [];
  for (const c of COURSES) {
    courses.push(await Course.create(c));
  }
  await Question.insertMany(QUESTIONS);

  const studentHash = await bcrypt.hash(DEMO_USERS.student.password, 10);
  const adminHash = await bcrypt.hash(DEMO_USERS.admin.password, 10);

  const student = await User.create({
    name: DEMO_USERS.student.name,
    email: DEMO_USERS.student.email,
    passwordHash: studentHash,
    role: 'student',
    avatarColor: 'violet',
    level: 'intermediate',
    selectedSubjects: ['programming-fundamentals', 'mathematics', 'data-structures', 'artificial-intelligence'],
    enrolledCourses: ['programming-fundamentals', 'mathematics', 'data-structures'],
    preferredLanguage: 'en',
    dailyGoalMinutes: 60,
    notifications: { email: true, push: true, weeklyReport: true },
  });
  await createWithDate(
    Activity,
    { user: student._id, type: 'profile', text: 'Created a new EduSaathi account', minutes: 0 },
    daysAgo(6, 9)
  );
  await createWithDate(
    Activity,
    { user: student._id, type: 'enroll', text: 'Enrolled in Programming Fundamentals', minutes: 0 },
    daysAgo(6, 9)
  );
  await createWithDate(
    Activity,
    { user: student._id, type: 'enroll', text: 'Enrolled in Mathematics', minutes: 0 },
    daysAgo(6, 10)
  );
  await createWithDate(
    Activity,
    { user: student._id, type: 'enroll', text: 'Enrolled in Data Structures', minutes: 0 },
    daysAgo(5, 10)
  );

  await User.create({
    name: DEMO_USERS.admin.name,
    email: DEMO_USERS.admin.email,
    passwordHash: adminHash,
    role: 'admin',
    avatarColor: 'blue',
    level: 'advanced',
    preferredLanguage: 'en',
    dailyGoalMinutes: 60,
  });

  const lessonsCompleted = await seedProgressForStudent(student, courses);
  const attempts = await seedQuizAttemptsForStudent(student);
  await seedChatForStudent(student);

  return {
    skipped: false,
    courses: courses.length,
    questions: QUESTIONS.length,
    users: 2,
    lessonsCompleted,
    attempts,
    credentials: DEMO_USERS,
  };
}

export async function ensureSeeded() {
  return seedDatabase({ reset: false });
}

// Run as a script: node src/seed.js
if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  const { mode } = await connectDB();
  const result = await seedDatabase({ reset: true });
  console.log(`Database seeded (${mode === 'embedded' ? 'embedded MongoDB' : 'MONGODB_URI'}).`);
  console.log(`  courses: ${result.courses}, questions: ${result.questions}, users: ${result.users}`);
  console.log(`  lesson progress rows: ${result.lessonsCompleted}, quiz attempts: ${result.attempts}`);
  console.log('');
  console.log('Demo logins:');
  console.log(`  Student  ${DEMO_USERS.student.email}  /  ${DEMO_USERS.student.password}`);
  console.log(`  Admin    ${DEMO_USERS.admin.email}  /  ${DEMO_USERS.admin.password}`);
  await disconnectDB();
  await mongoose.disconnect().catch(() => {});
  process.exit(0);
}
