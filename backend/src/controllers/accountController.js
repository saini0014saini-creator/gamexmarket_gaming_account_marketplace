import { Account } from '../models/Account.js';
import { getIsMongoConnected, memoryStore } from '../config/db.js';

export const getAccounts = async (req, res, next) => {
  try {
    const { game, minPrice, maxPrice, minLevel, search, sort, verifiedOnly, instantOnly, status } = req.query;
    const targetStatus = status === 'all' ? null : (status || 'available');

    if (getIsMongoConnected()) {
      const query = {};
      if (targetStatus) query.status = targetStatus;
      if (game && game !== 'all') query.gameId = game;
      if (verifiedOnly === 'true') query.isVerifiedSeller = true;
      if (instantOnly === 'true') query.instantDelivery = true;
      if (minLevel) query.level = { $gte: Number(minLevel) };
      if (minPrice || maxPrice) {
        query.price = {};
        if (minPrice) query.price.$gte = Number(minPrice);
        if (maxPrice) query.price.$lte = Number(maxPrice);
      }
      if (search) {
        query.$or = [
          { title: { $regex: search, $options: 'i' } },
          { game: { $regex: search, $options: 'i' } },
          { features: { $regex: search, $options: 'i' } }
        ];
      }

      let sortObj = { isFeatured: -1, createdAt: -1 };
      if (sort === 'price-low') sortObj = { price: 1 };
      if (sort === 'price-high') sortObj = { price: -1 };
      if (sort === 'newest') sortObj = { createdAt: -1 };
      if (sort === 'level-high') sortObj = { level: -1 };

      const accounts = await Account.find(query).sort(sortObj);
      return res.json({ success: true, count: accounts.length, data: accounts });
    }

    // In-memory store
    let filtered = [...memoryStore.accounts];
    if (targetStatus) filtered = filtered.filter(a => a.status === targetStatus);
    if (game && game !== 'all') filtered = filtered.filter(a => a.gameId === game);
    if (verifiedOnly === 'true') filtered = filtered.filter(a => a.isVerifiedSeller);
    if (instantOnly === 'true') filtered = filtered.filter(a => a.instantDelivery);
    if (minLevel) filtered = filtered.filter(a => a.level >= Number(minLevel));
    if (minPrice) filtered = filtered.filter(a => a.price >= Number(minPrice));
    if (maxPrice) filtered = filtered.filter(a => a.price <= Number(maxPrice));
    if (search) {
      const q = search.toLowerCase();
      filtered = filtered.filter(
        a =>
          a.title.toLowerCase().includes(q) ||
          a.game.toLowerCase().includes(q) ||
          (a.features && a.features.some(f => f.toLowerCase().includes(q)))
      );
    }

    if (sort === 'price-low') filtered.sort((a, b) => a.price - b.price);
    else if (sort === 'price-high') filtered.sort((a, b) => b.price - a.price);
    else if (sort === 'level-high') filtered.sort((a, b) => b.level - a.level);
    else if (sort === 'newest') filtered.reverse();

    return res.json({ success: true, count: filtered.length, data: filtered });
  } catch (err) {
    next(err);
  }
};

export const getAccountById = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (getIsMongoConnected()) {
      const account = await Account.findOne({ $or: [{ id }, ...(id.match(/^[0-9a-fA-F]{24}$/) ? [{ _id: id }] : [])] });
      if (!account) return res.status(404).json({ success: false, error: 'Account listing not found.' });
      return res.json({ success: true, data: account });
    }

    const account = memoryStore.accounts.find(a => a.id === id || String(a._id) === id);
    if (!account) return res.status(404).json({ success: false, error: 'Account listing not found.' });
    return res.json({ success: true, data: account });
  } catch (err) {
    next(err);
  }
};

export const createAccountListing = async (req, res, next) => {
  try {
    const body = req.body;
    const isAdmin = req.user?.role === 'admin';
    const newId = `acc-${Date.now()}`;
    const featuresArr = Array.isArray(body.features)
      ? body.features
      : typeof body.features === 'string' && body.features.trim()
        ? body.features.split(',').map(s => s.trim()).filter(Boolean)
        : ['Verified Indian Game Account', 'Clean Login Ownership'];

    const newListing = {
      id: newId,
      title: body.title.trim(),
      game: body.game || 'PUBG Mobile / BGMI',
      gameId: body.gameId || 'bgmi',
      level: Number(body.level) || 50,
      price: Number(body.price),
      originalPrice: body.originalPrice ? Number(body.originalPrice) : Math.round(Number(body.price) * 1.25),
      discountPercentage: 20,
      isFeatured: false,
      isTrending: true,
      isBestSeller: false,
      isVerifiedSeller: true,
      instantDelivery: body.canChangeEmail === 'yes' || Boolean(body.instantDelivery),
      images: Array.isArray(body.images) && body.images.length > 0
        ? body.images
        : ['https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=1000&q=80'],
      features: featuresArr,
      specs: {
        accountLevel: `Level ${body.level || 50}`,
        tier: body.tier || 'Ace / Master',
        skinsCount: body.skinsCount || 120,
        characters: body.characters || 'Standard All Unlocked',
        mythicItems: body.mythicItems || 5,
        serverRegion: 'India Local',
        loginMethod: body.loginMethod || 'Single Social Link'
      },
      description: body.description || 'Verified Indian gaming account protected under GameXMarket Escrow.',
      sellerId: req.user ? String(req.user._id || req.user.id) : 'usr-seller',
      sellerContact: body.sellerContact || req.user?.phone || '+91 98765 43210',
      seller: {
        id: req.user ? String(req.user._id || req.user.id) : 'sel-custom',
        name: body.sellerName || req.user?.name || 'Verified Indian Seller',
        rating: 5.0,
        reviewsCount: 1,
        completedOrders: 1,
        location: req.user?.location || 'India',
        badge: 'Verified Merchant',
        avatar: req.user?.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80'
      },
      status: isAdmin ? 'available' : 'pending',
      submittedAt: new Date().toISOString().replace('T', ' ').substring(0, 16)
    };

    if (getIsMongoConnected()) {
      const saved = await Account.create(newListing);
      return res.status(201).json({ success: true, data: saved });
    }

    memoryStore.accounts.unshift(newListing);
    return res.status(201).json({ success: true, data: newListing });
  } catch (err) {
    next(err);
  }
};

export const updateAccountListing = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { title, price, level, description, status, rejectionReason } = req.body;
    const userId = String(req.user._id || req.user.id);
    const isAdmin = req.user.role === 'admin';

    if (getIsMongoConnected()) {
      const existing = await Account.findOne({ id });
      if (!existing) return res.status(404).json({ success: false, error: 'Listing not found.' });

      if (!isAdmin && existing.sellerId !== userId) {
        return res.status(403).json({ success: false, error: 'You are not authorized to modify this listing.' });
      }

      if (title) existing.title = title.trim();
      if (price) existing.price = Number(price);
      if (level) existing.level = Number(level);
      if (description) existing.description = description;
      if (status && isAdmin) existing.status = status;
      if (rejectionReason) existing.rejectionReason = rejectionReason;

      await existing.save();
      return res.json({ success: true, data: existing });
    }

    const idx = memoryStore.accounts.findIndex(a => a.id === id);
    if (idx === -1) return res.status(404).json({ success: false, error: 'Listing not found.' });

    const existing = memoryStore.accounts[idx];
    if (!isAdmin && existing.sellerId !== userId) {
      return res.status(403).json({ success: false, error: 'You are not authorized to modify this listing.' });
    }

    if (title) existing.title = title.trim();
    if (price) existing.price = Number(price);
    if (level) existing.level = Number(level);
    if (description) existing.description = description;
    if (status && isAdmin) existing.status = status;
    if (rejectionReason) existing.rejectionReason = rejectionReason;

    return res.json({ success: true, data: existing });
  } catch (err) {
    next(err);
  }
};

export const updateListingStatus = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { status, reason } = req.body;

    if (!['available', 'rejected', 'sold', 'pending'].includes(status)) {
      return res.status(400).json({ success: false, error: 'Invalid status value.' });
    }

    if (getIsMongoConnected()) {
      const updated = await Account.findOneAndUpdate(
        { id },
        { status, ...(reason && { rejectionReason: reason }) },
        { new: true }
      );
      if (!updated) return res.status(404).json({ success: false, error: 'Listing not found.' });
      return res.json({ success: true, data: updated });
    }

    const target = memoryStore.accounts.find(a => a.id === id);
    if (!target) return res.status(404).json({ success: false, error: 'Listing not found.' });
    target.status = status;
    if (reason) target.rejectionReason = reason;
    return res.json({ success: true, data: target });
  } catch (err) {
    next(err);
  }
};

export const deleteAccountListing = async (req, res, next) => {
  try {
    const { id } = req.params;
    const userId = String(req.user._id || req.user.id);
    const isAdmin = req.user.role === 'admin';

    if (getIsMongoConnected()) {
      const existing = await Account.findOne({ id });
      if (!existing) return res.status(404).json({ success: false, error: 'Listing not found.' });
      if (!isAdmin && existing.sellerId !== userId) {
        return res.status(403).json({ success: false, error: 'Not authorized to delete this listing.' });
      }
      await Account.deleteOne({ id });
      return res.json({ success: true, message: `Listing ${id} deleted.` });
    }

    const idx = memoryStore.accounts.findIndex(a => a.id === id);
    if (idx === -1) return res.status(404).json({ success: false, error: 'Listing not found.' });
    if (!isAdmin && memoryStore.accounts[idx].sellerId !== userId) {
      return res.status(403).json({ success: false, error: 'Not authorized to delete this listing.' });
    }
    memoryStore.accounts.splice(idx, 1);
    return res.json({ success: true, message: `Listing ${id} deleted.` });
  } catch (err) {
    next(err);
  }
};
