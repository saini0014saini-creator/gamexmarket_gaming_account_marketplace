import { SupportTicket } from '../models/SupportTicket.js';
import { getIsMongoConnected, memoryStore } from '../config/db.js';

export const getSupportTickets = async (req, res, next) => {
  try {
    if (getIsMongoConnected()) {
      const tickets = await SupportTicket.find().sort({ createdAt: -1 });
      return res.json({ success: true, count: tickets.length, data: tickets });
    }
    return res.json({ success: true, count: memoryStore.tickets.length, data: memoryStore.tickets });
  } catch (err) {
    next(err);
  }
};

export const createSupportTicket = async (req, res, next) => {
  try {
    const { name, email, phone, subject, category, message } = req.body;
    const ticket = {
      id: `TKT-${Math.floor(1000 + Math.random() * 9000)}`,
      userId: req.user ? String(req.user._id || req.user.id) : null,
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      subject: subject.trim(),
      category: category || 'Escrow & Payments',
      message: message.trim(),
      status: 'Open',
      createdAt: new Date().toISOString()
    };

    if (getIsMongoConnected()) {
      const saved = await SupportTicket.create(ticket);
      return res.status(201).json({ success: true, data: saved });
    }

    memoryStore.tickets.unshift(ticket);
    return res.status(201).json({ success: true, data: ticket });
  } catch (err) {
    next(err);
  }
};

export const updateSupportTicketStatus = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    if (!['Open', 'In Progress', 'Resolved'].includes(status)) {
      return res.status(400).json({ success: false, error: 'Invalid ticket status.' });
    }

    if (getIsMongoConnected()) {
      const updated = await SupportTicket.findOneAndUpdate({ id }, { status }, { new: true });
      if (!updated) return res.status(404).json({ success: false, error: 'Ticket not found.' });
      return res.json({ success: true, data: updated });
    }

    const t = memoryStore.tickets.find(item => item.id === id);
    if (!t) return res.status(404).json({ success: false, error: 'Ticket not found.' });
    t.status = status;
    return res.json({ success: true, data: t });
  } catch (err) {
    next(err);
  }
};
