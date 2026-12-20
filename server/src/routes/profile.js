import { Router } from 'express';
import User from '../models/User.js';
import Activity from '../models/Activity.js';
import { requireAuth } from '../middleware/auth.js';
import { validateEmail } from './auth.js';

const router = Router();

const ALLOWED_LANGUAGES = ['en', 'hi', 'mr'];
const ALLOWED_LEVELS = ['beginner', 'intermediate', 'advanced'];
const ALLOWED_COLORS = ['violet', 'blue', 'indigo', 'emerald', 'rose', 'amber'];

router.patch('/', requireAuth, async (req, res, next) => {
  try {
    const body = req.body || {};
    const user = req.user;

    if (body.name !== undefined) {
      const name = String(body.name).trim();
      if (name.length < 2) return res.status(400).json({ message: 'Name must be at least 2 characters.' });
      user.name = name;
    }
    if (body.email !== undefined) {
      const email = String(body.email).trim().toLowerCase();
      if (!validateEmail(email)) return res.status(400).json({ message: 'Please enter a valid email address.' });
      if (email !== user.email) {
        const taken = await User.findOne({ email });
        if (taken) return res.status(409).json({ message: 'That email is already used by another account.' });
        user.email = email;
      }
    }
    if (body.preferredLanguage !== undefined) {
      if (!ALLOWED_LANGUAGES.includes(body.preferredLanguage)) {
        return res.status(400).json({ message: 'Language must be en, hi or mr.' });
      }
      user.preferredLanguage = body.preferredLanguage;
    }
    if (body.level !== undefined) {
      if (!ALLOWED_LEVELS.includes(body.level)) {
        return res.status(400).json({ message: 'Level must be beginner, intermediate or advanced.' });
      }
      user.level = body.level;
    }
    if (body.dailyGoalMinutes !== undefined) {
      const minutes = Number(body.dailyGoalMinutes);
      if (!Number.isFinite(minutes) || minutes < 10 || minutes > 480) {
        return res.status(400).json({ message: 'Daily study goal must be between 10 and 480 minutes.' });
      }
      user.dailyGoalMinutes = Math.round(minutes);
    }
    if (body.avatarColor !== undefined && ALLOWED_COLORS.includes(body.avatarColor)) {
      user.avatarColor = body.avatarColor;
    }
    if (body.avatarUrl !== undefined) {
      const url = String(body.avatarUrl).trim();
      if (url && !/^https?:\/\//i.test(url)) {
        return res.status(400).json({ message: 'Profile picture URL must start with http:// or https://' });
      }
      user.avatarUrl = url.slice(0, 500);
    }
    if (body.notifications !== undefined && typeof body.notifications === 'object') {
      if (body.notifications.email !== undefined) user.notifications.email = Boolean(body.notifications.email);
      if (body.notifications.push !== undefined) user.notifications.push = Boolean(body.notifications.push);
      if (body.notifications.weeklyReport !== undefined) user.notifications.weeklyReport = Boolean(body.notifications.weeklyReport);
    }
    if (body.selectedSubjects !== undefined && Array.isArray(body.selectedSubjects)) {
      user.selectedSubjects = body.selectedSubjects.map(String).slice(0, 12);
    }

    await user.save();
    await Activity.create({ user: user._id, type: 'profile', text: 'Updated profile settings', minutes: 0 });
    return res.json({ user: user.toPublic(), message: 'Profile updated successfully.' });
  } catch (err) {
    return next(err);
  }
});

export default router;
