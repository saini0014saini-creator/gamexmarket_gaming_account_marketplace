import mongoose from 'mongoose';

const orderSchema = new mongoose.Schema(
  {
    id: {
      type: String,
      required: true,
      unique: true,
      index: true
    },
    buyerId: {
      type: String,
      required: true,
      index: true
    },
    buyerEmail: {
      type: String
    },
    accountId: {
      type: String,
      required: true
    },
    accountTitle: {
      type: String,
      required: true
    },
    game: {
      type: String,
      required: true
    },
    gameId: {
      type: String
    },
    image: {
      type: String
    },
    amount: {
      type: Number,
      required: true,
      min: 1
    },
    paymentMethod: {
      type: String,
      required: true
    },
    paymentStatus: {
      type: String,
      default: 'Paid (₹ INR Escrow Locked)'
    },
    orderStatus: {
      type: String,
      enum: ['Credentials Delivered', 'Completed', 'Cancelled', 'Disputed'],
      default: 'Credentials Delivered'
    },
    escrowLocked: {
      type: Boolean,
      default: true
    },
    seller: {
      type: String,
      default: 'Verified Seller'
    },
    date: {
      type: String
    },
    credentials: {
      loginId: String,
      plainPassword: String,
      backupCodes: String,
      handoverNotes: String
    }
  },
  { timestamps: true }
);

export const Order = mongoose.model('Order', orderSchema);
