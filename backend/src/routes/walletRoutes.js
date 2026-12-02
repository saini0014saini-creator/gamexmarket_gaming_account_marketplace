import express from 'express';
import {
  getWallet,
  depositWallet,
  withdrawWallet
} from '../controllers/walletController.js';
import { protect } from '../middleware/auth.js';
import { validateWalletAmount } from '../middleware/validate.js';

const router = express.Router();

router.use(protect);

router.get('/', getWallet);
router.post('/deposit', validateWalletAmount, depositWallet);
router.post('/withdraw', validateWalletAmount, withdrawWallet);

export default router;
