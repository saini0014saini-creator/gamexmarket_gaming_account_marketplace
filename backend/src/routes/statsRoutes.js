import express from 'express';
import { getPlatformStats, getAdminUsers } from '../controllers/statsController.js';
import { protect, authorize } from '../middleware/auth.js';

const router = express.Router();

router.get('/stats', getPlatformStats);
router.get('/admin/users', protect, authorize('admin'), getAdminUsers);

export default router;
