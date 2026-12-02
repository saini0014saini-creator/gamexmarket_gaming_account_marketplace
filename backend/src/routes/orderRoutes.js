import express from 'express';
import {
  getOrders,
  createOrder,
  confirmOrUpdateOrder,
  deleteOrder
} from '../controllers/orderController.js';
import { protect } from '../middleware/auth.js';
import { validateOrderPayload } from '../middleware/validate.js';

const router = express.Router();

router.use(protect);

router.get('/', getOrders);
router.post('/', validateOrderPayload, createOrder);
router.patch('/:id', confirmOrUpdateOrder);
router.patch('/:id/confirm', confirmOrUpdateOrder);
router.delete('/:id', deleteOrder);

export default router;
