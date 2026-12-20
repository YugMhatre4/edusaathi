import jwt from 'jsonwebtoken';
import User from '../models/User.js';

export function jwtSecret() {
  return process.env.JWT_SECRET || 'edusaathi-dev-secret-change-in-production';
}

export function signToken(user) {
  return jwt.sign({ sub: user._id.toString(), role: user.role }, jwtSecret(), { expiresIn: '7d' });
}

export async function requireAuth(req, res, next) {
  try {
    const header = req.headers.authorization || '';
    const token = header.startsWith('Bearer ') ? header.slice(7) : null;
    if (!token) {
      return res.status(401).json({ message: 'Please log in to continue.' });
    }
    const payload = jwt.verify(token, jwtSecret());
    const user = await User.findById(payload.sub);
    if (!user) {
      return res.status(401).json({ message: 'Your session is no longer valid. Please log in again.' });
    }
    req.user = user;
    return next();
  } catch (err) {
    return res.status(401).json({ message: 'Your session has expired. Please log in again.' });
  }
}

export function requireAdmin(req, res, next) {
  if (!req.user || req.user.role !== 'admin') {
    return res.status(403).json({ message: 'Admin access is required for this action.' });
  }
  return next();
}
