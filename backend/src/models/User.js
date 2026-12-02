import mongoose from 'mongoose';

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Full name is required'],
      trim: true,
      minlength: 2,
      maxlength: 80
    },
    email: {
      type: String,
      required: [true, 'Email address is required'],
      unique: true,
      lowercase: true,
      trim: true
    },
    phone: {
      type: String,
      required: [true, 'Mobile number is required'],
      trim: true
    },
    passwordHash: {
      type: String,
      required: true,
      select: false
    },
    role: {
      type: String,
      enum: ['buyer', 'seller', 'admin'],
      default: 'buyer'
    },
    avatar: {
      type: String,
      default: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80'
    },
    location: {
      type: String,
      default: 'Mumbai, Maharashtra'
    },
    sellerStatus: {
      type: String,
      default: 'Verified Gamer'
    },
    walletBalance: {
      type: Number,
      default: 14250,
      min: 0
    },
    escrowBalance: {
      type: Number,
      default: 0,
      min: 0
    },
    lifetimeEarnings: {
      type: Number,
      default: 0,
      min: 0
    },
    wishlist: {
      type: [String],
      default: []
    }
  },
  { timestamps: true }
);

export const User = mongoose.model('User', userSchema);
