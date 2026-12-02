import express from 'express';
import {
  register,
  login,
  demoSwitchRole,
  getMe,
  updateProfile,
  toggleWishlist
} from '../controllers/authController.js';
import { protect } from '../middleware/auth.js';
import { validateRegister, validateLogin } from '../middleware/validate.js';

const router = express.Router();

router.post('/register', validateRegister, register);
router.post('/login', validateLogin, login);
router.post('/demo-login', demoSwitchRole);
router.get('/me', protect, getMe);
router.patch('/profile', protect, updateProfile);
router.post('/wishlist/:accountId', protect, toggleWishlist);

export default router;
