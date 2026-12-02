import { Order } from '../models/Order.js';
import { Account } from '../models/Account.js';
import { User } from '../models/User.js';
import { Transaction } from '../models/Transaction.js';
import { getIsMongoConnected, memoryStore } from '../config/db.js';

export const getOrders = async (req, res, next) => {
  try {
    const userId = String(req.user._id || req.user.id);
    const isAdmin = req.user.role === 'admin';

    if (getIsMongoConnected()) {
      const filter = isAdmin ? {} : { buyerId: userId };
      const orders = await Order.find(filter).sort({ createdAt: -1 });
      return res.json({ success: true, count: orders.length, data: orders });
    }

    const filtered = isAdmin
      ? memoryStore.orders
      : memoryStore.orders.filter(o => o.buyerId === userId || o.buyerEmail === req.user.email);

    return res.json({ success: true, count: filtered.length, data: filtered });
  } catch (err) {
    next(err);
  }
};

export const createOrder = async (req, res, next) => {
  try {
    const { accountId, paymentMethod, title, game, amount, sellerName } = req.body;
    const buyer = req.user;
    const buyerId = String(buyer._id || buyer.id);

    let account = null;
    if (getIsMongoConnected()) {
      account = await Account.findOne({ id: accountId });
    } else {
      account = memoryStore.accounts.find(a => a.id === accountId);
    }

    const finalAmount = account ? account.price : Number(amount);
    if (!finalAmount || finalAmount <= 0) {
      return res.status(400).json({ success: false, error: 'Valid account amount in INR is required.' });
    }

    // Deduct wallet balance if paid via wallet
    if (paymentMethod === 'wallet') {
      if (buyer.walletBalance < finalAmount) {
        return res.status(400).json({
          success: false,
          error: 'Insufficient wallet balance! Please add INR funds or use UPI.'
        });
      }
      if (getIsMongoConnected()) {
        await User.findByIdAndUpdate(buyerId, { $inc: { walletBalance: -finalAmount } });
      } else {
        buyer.walletBalance -= finalAmount;
      }
    }

    const orderId = `GXM-${Math.floor(10000 + Math.random() * 90000)}`;
    const now = new Date();
    const formattedDate = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    const generatedPass = `GameX#${Math.floor(1000 + Math.random() * 9000)}!Vault`;

    const orderDoc = {
      id: orderId,
      buyerId,
      buyerEmail: buyer.email,
      accountId: account ? account.id : accountId,
      accountTitle: account ? account.title : (title || 'Gaming Account Purchase'),
      game: account ? account.game : (game || 'PUBG Mobile / BGMI'),
      gameId: account ? account.gameId : 'bgmi',
      image: account?.images?.[0] || '',
      amount: finalAmount,
      date: formattedDate,
      paymentMethod: paymentMethod === 'wallet' ? 'GameXMarket Wallet' : `UPI / Gateway (${String(paymentMethod).toUpperCase()})`,
      paymentStatus: 'Paid (₹ INR Escrow Locked)',
      orderStatus: 'Credentials Delivered',
      escrowLocked: true,
      seller: account?.seller?.name || sellerName || 'Verified Seller',
      credentials: {
        loginId: `${account?.gameId || 'gamer'}_${orderId.toLowerCase()}@gamexvault.in`,
        plainPassword: generatedPass,
        backupCodes: `${Math.floor(100000 + Math.random() * 900000)}, ${Math.floor(100000 + Math.random() * 900000)}`,
        handoverNotes: 'Login through private browser. Change email & mobile OTP within the 24h escrow inspection window.'
      }
    };

    const txnDoc = {
      id: `TXN-${Math.floor(100000 + Math.random() * 900000)}`,
      userId: buyerId,
      type: 'Escrow Purchase',
      description: `Escrow Lock: ${orderDoc.game} - ${orderDoc.accountTitle.substring(0, 32)}...`,
      amount: -finalAmount,
      method: String(paymentMethod).toUpperCase(),
      status: 'Completed',
      date: formattedDate
    };

    if (getIsMongoConnected()) {
      const savedOrder = await Order.create(orderDoc);
      const savedTxn = await Transaction.create(txnDoc);
      return res.status(201).json({ success: true, data: savedOrder, transaction: savedTxn });
    }

    memoryStore.orders.unshift(orderDoc);
    memoryStore.transactions.unshift(txnDoc);
    return res.status(201).json({ success: true, data: orderDoc, transaction: txnDoc });
  } catch (err) {
    next(err);
  }
};

export const confirmOrUpdateOrder = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { orderStatus } = req.body;
    const nextStatus = orderStatus || 'Completed';
    const userId = String(req.user._id || req.user.id);
    const isAdmin = req.user.role === 'admin';

    if (getIsMongoConnected()) {
      const order = await Order.findOne({ id });
      if (!order) return res.status(404).json({ success: false, error: 'Order not found.' });
      if (!isAdmin && order.buyerId !== userId) {
        return res.status(403).json({ success: false, error: 'Not authorized to update this order.' });
      }
      order.orderStatus = nextStatus;
      order.escrowLocked = nextStatus === 'Credentials Delivered';
      await order.save();
      return res.json({ success: true, data: order });
    }

    const order = memoryStore.orders.find(o => o.id === id);
    if (!order) return res.status(404).json({ success: false, error: 'Order not found.' });
    if (!isAdmin && order.buyerId !== userId) {
      return res.status(403).json({ success: false, error: 'Not authorized to update this order.' });
    }
    order.orderStatus = nextStatus;
    order.escrowLocked = nextStatus === 'Credentials Delivered';
    return res.json({ success: true, data: order });
  } catch (err) {
    next(err);
  }
};

export const deleteOrder = async (req, res, next) => {
  try {
    const { id } = req.params;
    const userId = String(req.user._id || req.user.id);
    const isAdmin = req.user.role === 'admin';

    if (getIsMongoConnected()) {
      const existing = await Order.findOne({ id });
      if (!existing) return res.status(404).json({ success: false, error: 'Order not found.' });
      if (!isAdmin && existing.buyerId !== userId) {
        return res.status(403).json({ success: false, error: 'Not authorized to delete this order.' });
      }
      await Order.deleteOne({ id });
      return res.json({ success: true, message: `Order ${id} cancelled & removed.` });
    }

    const idx = memoryStore.orders.findIndex(o => o.id === id);
    if (idx === -1) return res.status(404).json({ success: false, error: 'Order not found.' });
    if (!isAdmin && memoryStore.orders[idx].buyerId !== userId) {
      return res.status(403).json({ success: false, error: 'Not authorized to delete this order.' });
    }
    memoryStore.orders.splice(idx, 1);
    return res.json({ success: true, message: `Order ${id} cancelled & removed.` });
  } catch (err) {
    next(err);
  }
};
