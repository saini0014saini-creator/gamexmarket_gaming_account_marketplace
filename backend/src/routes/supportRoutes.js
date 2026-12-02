import express from 'express';
import {
  getSupportTickets,
  createSupportTicket,
  updateSupportTicketStatus
} from '../controllers/supportController.js';
import { protect, optionalAuth, authorize } from '../middleware/auth.js';
import { validateSupportPayload } from '../middleware/validate.js';

const router = express.Router();

router.get('/', protect, authorize('admin'), getSupportTickets);
router.post('/', optionalAuth, validateSupportPayload, createSupportTicket);
router.patch('/:id', protect, authorize('admin'), updateSupportTicketStatus);

export default router;
