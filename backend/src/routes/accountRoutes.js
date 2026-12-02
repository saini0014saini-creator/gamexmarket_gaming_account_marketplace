import express from 'express';
import {
  getAccounts,
  getAccountById,
  createAccountListing,
  updateAccountListing,
  updateListingStatus,
  deleteAccountListing
} from '../controllers/accountController.js';
import { protect, authorize } from '../middleware/auth.js';
import { validateAccountPayload } from '../middleware/validate.js';

const router = express.Router();

router.get('/', getAccounts);
router.get('/:id', getAccountById);
router.post('/', protect, validateAccountPayload, createAccountListing);
router.put('/:id', protect, updateAccountListing);
router.patch('/:id', protect, updateAccountListing);
router.patch('/:id/status', protect, authorize('admin'), updateListingStatus);
router.delete('/:id', protect, deleteAccountListing);

export default router;
