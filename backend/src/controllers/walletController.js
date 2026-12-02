import { User } from '../models/User.js';
import { Transaction } from '../models/Transaction.js';
import { getIsMongoConnected, memoryStore } from '../config/db.js';

export const getWallet = async (req, res, next) => {
  try {
    const user = req.user;
    const userId = String(user._id || user.id);

    if (getIsMongoConnected()) {
      const freshUser = await User.findById(userId);
      const txns = await Transaction.find({ userId }).sort({ createdAt: -1 });
      return res.json({
        success: true,
        data: {
          walletBalance: freshUser.walletBalance,
          escrowBalance: freshUser.escrowBalance,
          lifetimeEarnings: freshUser.lifetimeEarnings,
          transactions: txns
        }
      });
    }

    const txns = memoryStore.transactions.filter(t => t.userId === userId);
    return res.json({
      success: true,
      data: {
        walletBalance: user.walletBalance,
        escrowBalance: user.escrowBalance,
        lifetimeEarnings: user.lifetimeEarnings,
        transactions: txns
      }
    });
  } catch (err) {
    next(err);
  }
};

export const depositWallet = async (req, res, next) => {
  try {
    const { amount, method } = req.body;
    const num = Number(amount);
    const user = req.user;
    const userId = String(user._id || user.id);
    const formattedDate = new Date().toISOString().replace('T', ' ').substring(0, 16);

    const txnDoc = {
      id: `TXN-DEP-${Math.floor(100000 + Math.random() * 900000)}`,
      userId,
      type: 'Wallet Deposit',
      description: `Added ₹${num.toLocaleString('en-IN')} via ${method || 'UPI'}`,
      amount: num,
      method: method || 'UPI (Google Pay)',
      status: 'Completed',
      date: formattedDate
    };

    if (getIsMongoConnected()) {
      const updatedUser = await User.findByIdAndUpdate(
        userId,
        { $inc: { walletBalance: num } },
        { new: true }
      );
      const savedTxn = await Transaction.create(txnDoc);
      return res.status(201).json({
        success: true,
        data: { newBalance: updatedUser.walletBalance, transaction: savedTxn }
      });
    }

    user.walletBalance += num;
    memoryStore.transactions.unshift(txnDoc);
    return res.status(201).json({
      success: true,
      data: { newBalance: user.walletBalance, transaction: txnDoc }
    });
  } catch (err) {
    next(err);
  }
};

export const withdrawWallet = async (req, res, next) => {
  try {
    const { amount, destination } = req.body;
    const num = Number(amount);
    const user = req.user;
    const userId = String(user._id || user.id);

    if (num > user.walletBalance) {
      return res.status(400).json({
        success: false,
        error: 'Withdrawal amount exceeds your available INR wallet balance.'
      });
    }

    const formattedDate = new Date().toISOString().replace('T', ' ').substring(0, 16);
    const txnDoc = {
      id: `TXN-WTH-${Math.floor(100000 + Math.random() * 900000)}`,
      userId,
      type: 'Bank Withdrawal',
      description: `Instant Payout to ${destination || 'UPI'}`,
      amount: -num,
      method: 'Instant UPI Payout',
      status: 'Completed',
      date: formattedDate
    };

    if (getIsMongoConnected()) {
      const updatedUser = await User.findByIdAndUpdate(
        userId,
        { $inc: { walletBalance: -num } },
        { new: true }
      );
      const savedTxn = await Transaction.create(txnDoc);
      return res.status(201).json({
        success: true,
        data: { newBalance: updatedUser.walletBalance, transaction: savedTxn }
      });
    }

    user.walletBalance -= num;
    memoryStore.transactions.unshift(txnDoc);
    return res.status(201).json({
      success: true,
      data: { newBalance: user.walletBalance, transaction: txnDoc }
    });
  } catch (err) {
    next(err);
  }
};
