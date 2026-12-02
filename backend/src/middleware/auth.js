import jwt from 'jsonwebtoken';
import { User } from '../models/User.js';
import { getIsMongoConnected, memoryStore } from '../config/db.js';

export function signToken(user) {
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw new Error('JWT_SECRET environment variable is not configured');
  }
  const expiresIn = process.env.JWT_EXPIRES_IN || '7d';
  return jwt.sign(
    {
      id: String(user._id || user.id),
      email: user.email,
      role: user.role
    },
    secret,
    { expiresIn }
  );
}

export function sanitizeUser(user) {
  if (!user) return null;
  const plain = typeof user.toObject === 'function' ? user.toObject() : { ...user };
  delete plain.passwordHash;
  return {
    id: String(plain._id || plain.id),
    name: plain.name,
    email: plain.email,
    phone: plain.phone,
    role: plain.role,
    avatar: plain.avatar,
    location: plain.location,
    sellerStatus: plain.sellerStatus,
    walletBalance: plain.walletBalance,
    escrowBalance: plain.escrowBalance,
    lifetimeEarnings: plain.lifetimeEarnings,
    wishlist: plain.wishlist || []
  };
}

async function resolveUserFromToken(token) {
  const secret = process.env.JWT_SECRET;
  if (!secret) throw new Error('JWT_SECRET environment variable is not configured');

  const decoded = jwt.verify(token, secret);

  if (getIsMongoConnected()) {
    const user = await User.findById(decoded.id);
    return user;
  }

  return memoryStore.users.find(
    u => String(u._id) === String(decoded.id) || u.email === decoded.email
  ) || null;
}

export const protect = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({
        success: false,
        error: 'Authentication required. Please provide a Bearer token.'
      });
    }

    const token = authHeader.split(' ')[1];
    const user = await resolveUserFromToken(token);

    if (!user) {
      return res.status(401).json({
        success: false,
        error: 'Invalid token or user account no longer exists.'
      });
    }

    req.user = user;
    next();
  } catch (err) {
    return res.status(401).json({
      success: false,
      error: 'Invalid or expired authentication token.'
    });
  }
};

export const optionalAuth = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    if (authHeader && authHeader.startsWith('Bearer ')) {
      const token = authHeader.split(' ')[1];
      const user = await resolveUserFromToken(token);
      if (user) req.user = user;
    }
  } catch (_) {
    // Guest pass-through if token invalid or omitted
  }
  next();
};

export const authorize = (...roles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        error: 'Authentication required.'
      });
    }
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        error: `Access denied. Requires one of roles: ${roles.join(', ')}`
      });
    }
    next();
  };
};
