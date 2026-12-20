import express from 'express';
import cors from 'cors';
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';

import authRoutes from './routes/auth.js';
import profileRoutes from './routes/profile.js';
import dashboardRoutes from './routes/dashboard.js';
import coursesRoutes from './routes/courses.js';
import quizRoutes from './routes/quiz.js';
import learningPathRoutes from './routes/learningPath.js';
import tutorRoutes from './routes/tutor.js';
import adminRoutes from './routes/admin.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export function createApp() {
  const app = express();
  app.use(cors());
  app.use(express.json({ limit: '1mb' }));

  app.get('/api/health', (_req, res) => res.json({ status: 'ok', app: 'EduSaathi' }));

  app.use('/api/auth', authRoutes);
  app.use('/api/profile', profileRoutes);
  app.use('/api/dashboard', dashboardRoutes);
  app.use('/api/courses', coursesRoutes);
  app.use('/api/quiz', quizRoutes);
  app.use('/api/learning-path', learningPathRoutes);
  app.use('/api/tutor', tutorRoutes);
  app.use('/api/admin', adminRoutes);

  // Unknown API routes return JSON 404
  app.use('/api', (_req, res) => res.status(404).json({ message: 'API route not found.' }));

  // Serve the built React app when client/dist exists (single-port demo)
  const clientDist = path.resolve(__dirname, '..', '..', 'client', 'dist');
  if (fs.existsSync(clientDist)) {
    app.use(express.static(clientDist));
    app.get(/^(?!\/api).*/, (_req, res) => res.sendFile(path.join(clientDist, 'index.html')));
  }

  // Central error handler
  // eslint-disable-next-line no-unused-vars
  app.use((err, _req, res, _next) => {
    if (err && err.name === 'ValidationError') {
      const first = Object.values(err.errors || {})[0];
      return res.status(400).json({ message: first ? first.message : 'Invalid input.' });
    }
    if (err && err.code === 11000) {
      return res.status(409).json({ message: 'That value is already in use.' });
    }
    console.error('[server error]', err);
    return res.status(500).json({ message: 'Something went wrong on the server. Please try again.' });
  });

  return app;
}
