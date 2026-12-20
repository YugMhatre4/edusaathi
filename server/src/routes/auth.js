import { Router } from 'express';
import bcrypt from 'bcryptjs';
import User from '../models/User.js';
import Activity from '../models/Activity.js';
import { requireAuth, signToken } from '../middleware/auth.js';

const router = Router();
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateEmail(email) {
  return typeof email === 'string' && EMAIL_RE.test(email.trim());
}

router.post('/register', async (req, res, next) => {
  try {
    const { name, email, password } = req.body || {};
    const errors = [];
    if (!name || String(name).trim().length < 2) errors.push('Please enter your name (at least 2 characters).');
    if (!validateEmail(email)) errors.push('Please enter a valid email address.');
    if (!password || String(password).length < 8) errors.push('Password must be at least 8 characters long.');
    if (errors.length) return res.status(400).json({ message: errors[0], errors });

    const cleanEmail = String(email).trim().toLowerCase();
    const existing = await User.findOne({ email: cleanEmail });
    if (existing) {
      return res.status(409).json({ message: 'An account with this email already exists. Try logging in.' });
    }
    const passwordHash = await bcrypt.hash(String(password), 10);
    const user = await User.create({
      name: String(name).trim(),
      email: cleanEmail,
      passwordHash,
      role: 'student',
      selectedSubjects: [],
      enrolledCourses: [],
      avatarColor: ['violet', 'blue', 'indigo', 'emerald', 'rose'][Math.floor(Math.random() * 5)],
    });
    await Activity.create({ user: user._id, type: 'profile', text: 'Created a new EduSaathi account', minutes: 0 });
    return res.status(201).json({ token: signToken(user), user: user.toPublic() });
  } catch (err) {
    return next(err);
  }
});

router.post('/login', async (req, res, next) => {
  try {
    const { email, password } = req.body || {};
    if (!email || !password) {
      return res.status(400).json({ message: 'Please enter your email and password.' });
    }
    const user = await User.findOne({ email: String(email).trim().toLowerCase() });
    if (!user) {
      return res.status(401).json({ message: 'Incorrect email or password.' });
    }
    const ok = await bcrypt.compare(String(password), user.passwordHash);
    if (!ok) {
      return res.status(401).json({ message: 'Incorrect email or password.' });
    }
    return res.json({ token: signToken(user), user: user.toPublic() });
  } catch (err) {
    return next(err);
  }
});

/**
 * Forgot password interface. This demo does not send email; it always answers
 * with the same neutral message so it does not reveal whether an account exists.
 */
router.post('/forgot-password', async (req, res, next) => {
  try {
    const { email } = req.body || {};
    if (!validateEmail(email)) {
      return res.status(400).json({ message: 'Please enter a valid email address.' });
    }
    return res.json({
      message:
        'If an account exists for that email, a password reset link has been sent. (Demo mode: no email is actually sent — ask the admin to reset your password.)',
    });
  } catch (err) {
    return next(err);
  }
});

router.get('/me', requireAuth, async (req, res) => {
  res.json({ user: req.user.toPublic() });
});

export default router;
