import mongoose from 'mongoose';

const transactionSchema = new mongoose.Schema(
  {
    id: {
      type: String,
      required: true,
      unique: true,
      index: true
    },
    userId: {
      type: String,
      required: true,
      index: true
    },
    type: {
      type: String,
      required: true
    },
    description: {
      type: String,
      required: true
    },
    amount: {
      type: Number,
      required: true
    },
    method: {
      type: String,
      required: true
    },
    status: {
      type: String,
      enum: ['Pending', 'Completed', 'Refunded', 'Failed'],
      default: 'Completed'
    },
    date: {
      type: String
    }
  },
  { timestamps: true }
);

export const Transaction = mongoose.model('Transaction', transactionSchema);
