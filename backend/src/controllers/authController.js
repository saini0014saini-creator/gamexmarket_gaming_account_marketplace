import bcrypt from 'bcryptjs';
import { User } from '../models/User.js';
import { getIsMongoConnected, memoryStore } from '../config/db.js';
import { signToken, sanitizeUser } from '../middleware/auth.js';

export const register = async (req, res, next) => {
  try {
    const { name, email, phone, password, role } = req.body;
    const normalizedEmail = email.toLowerCase().trim();
    const safeRole = ['buyer', 'seller'].includes(role) ? role : 'buyer';
    const passwordHash = await bcrypt.hash(password, 10);

    if (getIsMongoConnected()) {
      const existing = await User.findOne({ email: normalizedEmail });
      if (existing) {
        return res.status(409).json({ success: false, error: 'An account with this email already exists.' });
      }

      const created = await User.create({
        name: name.trim(),
        email: normalizedEmail,
        phone: String(phone).trim(),
        passwordHash,
        role: safeRole,
        walletBalance: 14250
      });

      const token = signToken(created);
      return res.status(201).json({
        success: true,
        token,
        user: sanitizeUser(created)
      });
    }

    // In-memory store
    if (memoryStore.users.some(u => u.email === normalizedEmail)) {
      return res.status(409).json({ success: false, error: 'An account with this email already exists.' });
    }

    const newUser = {
      _id: `usr-${Date.now()}`,
      name: name.trim(),
      email: normalizedEmail,
      phone: String(phone).trim(),
      passwordHash,
      role: safeRole,
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80',
      location: 'India',
      sellerStatus: safeRole === 'seller' ? 'Verified Seller' : 'Verified Buyer',
      walletBalance: 14250,
      escrowBalance: 0,
      lifetimeEarnings: 0,
      wishlist: []
    };

    memoryStore.users.push(newUser);
    const token = signToken(newUser);

    return res.status(201).json({
      success: true,
      token,
      user: sanitizeUser(newUser)
    });
  } catch (err) {
    next(err);
  }
};

export const login = async (req, res, next) => {
  try {
    const { identifier, email, password } = req.body;
    const lookup = String(identifier || email).trim();
    const lookupLower = lookup.toLowerCase();

    let user = null;
    if (getIsMongoConnected()) {
      user = await User.findOne({
        $or: [{ email: lookupLower }, { phone: lookup }]
      }).select('+passwordHash');
    } else {
      user = memoryStore.users.find(
        u => u.email === lookupLower || u.phone.replace(/\s+/g, '') === lookup.replace(/\s+/g, '')
      );
    }

    if (!user) {
      return res.status(401).json({ success: false, error: 'Invalid email/mobile or password.' });
    }

    const isMatch = await bcrypt.compare(password, user.passwordHash);
    if (!isMatch) {
      return res.status(401).json({ success: false, error: 'Invalid email/mobile or password.' });
    }

    const token = signToken(user);
    return res.json({
      success: true,
      token,
      user: sanitizeUser(user)
    });
  } catch (err) {
    next(err);
  }
};

export const demoSwitchRole = async (req, res, next) => {
  try {
    const { role } = req.body;
    if (!['buyer', 'seller', 'admin'].includes(role)) {
      return res.status(400).json({ success: false, error: 'Invalid demo role.' });
    }

    let user = null;
    if (getIsMongoConnected()) {
      user = await User.findOne({ role });
    } else {
      user = memoryStore.users.find(u => u.role === role);
    }

    if (!user) {
      return res.status(404).json({ success: false, error: 'Demo profile not found.' });
    }

    const token = signToken(user);
    return res.json({
      success: true,
      token,
      user: sanitizeUser(user)
    });
  } catch (err) {
    next(err);
  }
};

export const getMe = async (req, res) => {
  res.json({
    success: true,
    user: sanitizeUser(req.user)
  });
};

export const updateProfile = async (req, res, next) => {
  try {
    const { name, phone, location } = req.body;
    const userId = String(req.user._id || req.user.id);

    if (getIsMongoConnected()) {
      const updated = await User.findByIdAndUpdate(
        userId,
        {
          ...(name && { name: name.trim() }),
          ...(phone && { phone: String(phone).trim() }),
          ...(location && { location: location.trim() })
        },
        { new: true, runValidators: true }
      );
      return res.json({ success: true, user: sanitizeUser(updated) });
    }

    const target = memoryStore.users.find(u => String(u._id) === userId);
    if (!target) return res.status(404).json({ success: false, error: 'User not found' });
    if (name) target.name = name.trim();
    if (phone) target.phone = String(phone).trim();
    if (location) target.location = location.trim();

    return res.json({ success: true, user: sanitizeUser(target) });
  } catch (err) {
    next(err);
  }
};

export const toggleWishlist = async (req, res, next) => {
  try {
    const { accountId } = req.params;
    const userId = String(req.user._id || req.user.id);

    if (getIsMongoConnected()) {
      const user = await User.findById(userId);
      const exists = user.wishlist.includes(accountId);
      user.wishlist = exists
        ? user.wishlist.filter(id => id !== accountId)
        : [...user.wishlist, accountId];
      await user.save();
      return res.json({ success: true, wishlist: user.wishlist, added: !exists });
    }

    const user = memoryStore.users.find(u => String(u._id) === userId);
    const exists = user.wishlist.includes(accountId);
    user.wishlist = exists
      ? user.wishlist.filter(id => id !== accountId)
      : [...user.wishlist, accountId];
    return res.json({ success: true, wishlist: user.wishlist, added: !exists });
  } catch (err) {
    next(err);
  }
};
