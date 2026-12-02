import mongoose from 'mongoose';

const accountSchema = new mongoose.Schema(
  {
    id: {
      type: String,
      required: true,
      unique: true,
      index: true
    },
    title: {
      type: String,
      required: [true, 'Listing title is required'],
      trim: true,
      maxlength: 140
    },
    game: {
      type: String,
      required: [true, 'Game name is required'],
      trim: true
    },
    gameId: {
      type: String,
      required: [true, 'Game category identifier is required'],
      enum: ['bgmi', 'freefire', 'coc', 'codm'],
      index: true
    },
    level: {
      type: Number,
      required: true,
      min: 1
    },
    price: {
      type: Number,
      required: [true, 'Price in INR is required'],
      min: 99
    },
    originalPrice: {
      type: Number
    },
    discountPercentage: {
      type: Number
    },
    isFeatured: { type: Boolean, default: false },
    isTrending: { type: Boolean, default: false },
    isBestSeller: { type: Boolean, default: false },
    isVerifiedSeller: { type: Boolean, default: true },
    instantDelivery: { type: Boolean, default: true },
    images: {
      type: [String],
      default: ['https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=1000&q=80']
    },
    features: {
      type: [String],
      default: []
    },
    specs: {
      accountLevel: String,
      tier: String,
      skinsCount: mongoose.Schema.Types.Mixed,
      characters: String,
      mythicItems: mongoose.Schema.Types.Mixed,
      serverRegion: { type: String, default: 'India Local' },
      loginMethod: String
    },
    description: {
      type: String,
      required: [true, 'Account description is required']
    },
    sellerId: {
      type: String,
      default: 'sel-101'
    },
    sellerContact: {
      type: String
    },
    seller: {
      id: String,
      name: String,
      rating: { type: Number, default: 4.9 },
      reviewsCount: { type: Number, default: 12 },
      completedOrders: { type: Number, default: 15 },
      memberSince: { type: String, default: '2024' },
      location: { type: String, default: 'India' },
      badge: { type: String, default: 'Verified Merchant' },
      avatar: String
    },
    status: {
      type: String,
      enum: ['available', 'pending', 'rejected', 'sold'],
      default: 'pending',
      index: true
    },
    rejectionReason: {
      type: String
    },
    submittedAt: {
      type: String
    }
  },
  { timestamps: true }
);

export const Account = mongoose.model('Account', accountSchema);
