import { Account } from '../models/Account.js';
import { Order } from '../models/Order.js';
import { User } from '../models/User.js';
import { getIsMongoConnected, memoryStore } from '../config/db.js';
import { sanitizeUser } from '../middleware/auth.js';

export const getPlatformStats = async (req, res, next) => {
  try {
    if (getIsMongoConnected()) {
      const [activeListings, pendingListings, totalOrders, totalUsers] = await Promise.all([
        Account.countDocuments({ status: 'available' }),
        Account.countDocuments({ status: 'pending' }),
        Order.countDocuments(),
        User.countDocuments()
      ]);

      return res.json({
        success: true,
        data: {
          totalUsers: 14850 + totalUsers,
          verifiedSellers: 1840,
          activeListings: 3560 + activeListings,
          pendingListings,
          completedOrders: 9420 + totalOrders,
          totalRevenueINR: 2485000,
          satisfactionRate: '99.4%'
        }
      });
    }

    const activeListings = memoryStore.accounts.filter(a => a.status === 'available').length;
    const pendingListings = memoryStore.accounts.filter(a => a.status === 'pending').length;

    return res.json({
      success: true,
      data: {
        totalUsers: 14850 + memoryStore.users.length,
        verifiedSellers: 1840,
        activeListings: 3560 + activeListings,
        pendingListings,
        completedOrders: 9420 + memoryStore.orders.length,
        totalRevenueINR: 2485000,
        satisfactionRate: '99.4%'
      }
    });
  } catch (err) {
    next(err);
  }
};

export const getAdminUsers = async (req, res, next) => {
  try {
    if (getIsMongoConnected()) {
      const users = await User.find().sort({ createdAt: -1 });
      return res.json({ success: true, count: users.length, data: users.map(sanitizeUser) });
    }
    return res.json({
      success: true,
      count: memoryStore.users.length,
      data: memoryStore.users.map(sanitizeUser)
    });
  } catch (err) {
    next(err);
  }
};
