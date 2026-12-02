import bcrypt from 'bcryptjs';

export const SEED_ACCOUNTS = [
  {
    id: 'acc-1',
    title: 'BGMI Conqueror S19 | Glacier M416 Lv7 Max | Pharaoh X-Suit 6-Star | 18 Upgradables',
    game: 'PUBG Mobile / BGMI',
    gameId: 'bgmi',
    level: 78,
    price: 18499,
    originalPrice: 24999,
    discountPercentage: 26,
    isFeatured: true,
    isTrending: true,
    isBestSeller: true,
    isVerifiedSeller: true,
    instantDelivery: true,
    status: 'available',
    images: [
      'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=1000&q=80'
    ],
    features: [
      'Glacier M416 (Level 7 Max with On-Hit Effect)',
      'Pharaoh X-Suit (6-Star Radiant Max)',
      'Conqueror S19 & C1S3 Frame & Title',
      'Fool M416 Lv4 Kill Message',
      'Godzilla AWM Lv4',
      'Single Link Twitter (Fully Safe & Changeable)'
    ],
    specs: {
      accountLevel: 'Level 78',
      tier: 'Ace Dominator / Ex-Conqueror',
      skinsCount: 240,
      characters: 'Sara, Andy, Victor, Carlo (All Max)',
      mythicItems: 34,
      serverRegion: 'India Local',
      loginMethod: 'Twitter Link (Email & Phone changeable)'
    },
    description: 'One of the most stacked BGMI accounts in India! Level 7 Glacier M416 with custom hit and loot crate effects, 6-Star Pharaoh X-Suit, 34 Mythic outfits, and pure Indian server MMR.',
    sellerId: 'usr-seller',
    seller: {
      id: 'sel-101',
      name: 'Vikram "Godfather" Gaming',
      rating: 4.96,
      reviewsCount: 312,
      completedOrders: 420,
      memberSince: 'March 2022',
      location: 'Pune, Maharashtra',
      badge: 'Pro Tier Seller',
      avatar: 'https://images.unsplash.com/photo-1566492031773-4f4e44671857?auto=format&fit=crop&w=150&q=80'
    }
  },
  {
    id: 'acc-2',
    title: 'Free Fire MAX | Yellow & Red Criminal Bundles | Cobra MP40 Max Lv7 | Season 2 Elite Pass',
    game: 'Free Fire MAX',
    gameId: 'freefire',
    level: 74,
    price: 9499,
    originalPrice: 13000,
    discountPercentage: 27,
    isFeatured: true,
    isTrending: true,
    isBestSeller: false,
    isVerifiedSeller: true,
    instantDelivery: true,
    status: 'available',
    images: [
      'https://images.unsplash.com/photo-1538481199705-c710c4e965fc?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1579373903781-fd5c0c30c4cd?auto=format&fit=crop&w=1000&q=80'
    ],
    features: [
      'Original Yellow & Red Criminal Bundles',
      'Predatory Cobra MP40 Level 7 Max',
      'Blue Flame Draco AK Lv7',
      'Season 2 Hip Hop Elite Pass & Old Badges',
      'Grandmaster Rank S24 Star Pin',
      'Google Login with Full Ownership Transfer'
    ],
    specs: {
      accountLevel: 'Level 74',
      tier: 'Grandmaster (32 Stars)',
      skinsCount: 310,
      characters: 'Alok, Chrono, K, Homer (All Awakened)',
      mythicItems: 48,
      serverRegion: 'India Server (IN)',
      loginMethod: 'Google Account (Password & 2FA Transfer)'
    },
    description: 'Rare OG Free Fire MAX profile featuring both Yellow and Red Criminal sets along with maxed Cobra MP40 and Draco AK.',
    sellerId: 'sel-102',
    seller: {
      id: 'sel-102',
      name: 'Aditya "Shadow" Roy',
      rating: 4.88,
      reviewsCount: 184,
      completedOrders: 215,
      memberSince: 'July 2022',
      location: 'Kolkata, West Bengal',
      badge: 'Verified Merchant',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80'
    }
  },
  {
    id: 'acc-3',
    title: 'Clash of Clans Town Hall 16 Max Base | 95/95/70/45 Heroes | 12k Gems | India Local',
    game: 'Clash of Clans',
    gameId: 'coc',
    level: 242,
    price: 11999,
    originalPrice: 15999,
    discountPercentage: 25,
    isFeatured: true,
    isTrending: false,
    isBestSeller: true,
    isVerifiedSeller: true,
    instantDelivery: true,
    status: 'available',
    images: [
      'https://images.unsplash.com/photo-1563089145-599997674d42?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1000&q=80'
    ],
    features: [
      'Town Hall 16 Max Defense & Walls',
      'Barbarian King 95, Archer Queen 95, Grand Warden 70, RC 45',
      'Giant Gauntlet & Frozen Arrow Epic Equipments Maxed',
      '12,400+ Green Gems in Reserve',
      'Supercell ID on Fresh Dedicated Gmail'
    ],
    specs: {
      accountLevel: 'Level 242 (TH16)',
      tier: 'Legend League (5400+ Trophies)',
      skinsCount: 22,
      characters: '4 Maxed Heroes + 6 Pets Lv10',
      mythicItems: 14,
      serverRegion: 'India Local Leaderboard',
      loginMethod: 'Supercell ID with dedicated Gmail'
    },
    description: 'Competitive CoC TH16 account! Defense 100% maxed, epic hero equipment Lv27 max, 12,000+ gems ready.',
    sellerId: 'sel-103',
    seller: {
      id: 'sel-103',
      name: 'Rohan "ClashKing" Sharma',
      rating: 4.98,
      reviewsCount: 520,
      completedOrders: 680,
      memberSince: 'January 2021',
      location: 'Delhi NCR',
      badge: 'Super Elite Seller',
      avatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=150&q=80'
    }
  },
  {
    id: 'acc-4',
    title: 'CODM Mythic M13 Morningstar Max | Mythic Krig 6 Ice Drake | Legendary Ghost | 14 Legendaries',
    game: 'Call of Duty Mobile',
    gameId: 'codm',
    level: 200,
    price: 14500,
    originalPrice: 19000,
    discountPercentage: 24,
    isFeatured: true,
    isTrending: true,
    isBestSeller: false,
    isVerifiedSeller: true,
    instantDelivery: false,
    status: 'available',
    images: [
      'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=1000&q=80'
    ],
    features: [
      'Mythic M13 Morningstar Level 7 Max',
      'Mythic Krig 6 Ice Drake Max',
      'Legendary Ghost with Riley Dog Companion',
      'Damascus Camo Unlocked on All Primaries',
      'Activision Account Single Link'
    ],
    specs: {
      accountLevel: 'Level 200 (Max)',
      tier: 'Legendary Ranked MP & BR 12x',
      skinsCount: 190,
      characters: 'Legendary Ghost, Nikto Dark Side, Siren',
      mythicItems: 3,
      serverRegion: 'India / South Asia',
      loginMethod: 'Activision Account Link (Email changeable)'
    },
    description: 'Premium CODM account with 3 top-tier Mythics maxed out, 14 Legendary blueprints, and Damascus mastery skin on Indian billing region.',
    sellerId: 'sel-104',
    seller: {
      id: 'sel-104',
      name: 'Karan "SniperX" Mehta',
      rating: 4.91,
      reviewsCount: 95,
      completedOrders: 110,
      memberSince: 'October 2023',
      location: 'Bengaluru, Karnataka',
      badge: 'Verified Merchant',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80'
    }
  },
  {
    id: 'acc-5',
    title: 'BGMI Glacier M416 Lv5 Kill Feed | Blood Raven X-Suit 4-Star | Fool Set | S14 Ace',
    game: 'PUBG Mobile / BGMI',
    gameId: 'bgmi',
    level: 69,
    price: 8999,
    originalPrice: 11500,
    discountPercentage: 22,
    isFeatured: false,
    isTrending: true,
    isBestSeller: true,
    isVerifiedSeller: true,
    instantDelivery: true,
    status: 'available',
    images: [
      'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=1000&q=80'
    ],
    features: [
      'Glacier M416 Level 5 (Broadcast Kill Message)',
      'Blood Raven X-Suit 4-Star',
      'The Fool Set with Mask & Backpack',
      'Ace Title in 5 Consecutive Seasons'
    ],
    specs: {
      accountLevel: 'Level 69',
      tier: 'Ace Master',
      skinsCount: 165,
      characters: 'Sara & Victor Lv10',
      mythicItems: 18,
      serverRegion: 'India Server',
      loginMethod: 'Twitter Link Only'
    },
    description: 'High value BGMI account ready for rank pushing with Glacier M416 broadcast kill feed and Blood Raven X-Suit.',
    sellerId: 'usr-seller',
    seller: {
      id: 'sel-101',
      name: 'Vikram "Godfather" Gaming',
      rating: 4.96,
      reviewsCount: 312,
      completedOrders: 420,
      memberSince: 'March 2022',
      location: 'Pune, Maharashtra',
      badge: 'Pro Tier Seller',
      avatar: 'https://images.unsplash.com/photo-1566492031773-4f4e44671857?auto=format&fit=crop&w=150&q=80'
    }
  },
  {
    id: 'acc-6',
    title: 'Clash of Clans Town Hall 15 Semi-Max | 85/85/60/35 Heroes | Local IN | 4,200 Gems',
    game: 'Clash of Clans',
    gameId: 'coc',
    level: 215,
    price: 6499,
    originalPrice: 8500,
    discountPercentage: 24,
    isFeatured: false,
    isTrending: false,
    isBestSeller: false,
    isVerifiedSeller: true,
    instantDelivery: true,
    status: 'available',
    images: [
      'https://images.unsplash.com/photo-1563089145-599997674d42?auto=format&fit=crop&w=1000&q=80'
    ],
    features: [
      'Town Hall 15 Strong Defenses',
      'High level heroes & pets',
      '4,200+ Gems saved for free name change',
      'Clean Supercell ID linked to brand new Gmail'
    ],
    specs: {
      accountLevel: 'Level 215 (TH15)',
      tier: 'Titan 1 / Champion',
      skinsCount: 15,
      characters: '4 Heroes + 4 Pets',
      mythicItems: 8,
      serverRegion: 'India Local',
      loginMethod: 'Supercell ID'
    },
    description: 'Competitive clan war TH15 base with clean Supercell ID transfer.',
    sellerId: 'sel-103',
    seller: {
      id: 'sel-103',
      name: 'Rohan "ClashKing" Sharma',
      rating: 4.98,
      reviewsCount: 520,
      completedOrders: 680,
      memberSince: 'January 2021',
      location: 'Delhi NCR',
      badge: 'Super Elite Seller',
      avatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=150&q=80'
    }
  },
  {
    id: 'acc-7',
    title: 'Free Fire MAX Budget Master | Green Criminal | Draco AK Lv4 | Season 5 Pass | 5,000 Likes',
    game: 'Free Fire MAX',
    gameId: 'freefire',
    level: 68,
    price: 3499,
    originalPrice: 4800,
    discountPercentage: 27,
    isFeatured: false,
    isTrending: true,
    isBestSeller: true,
    isVerifiedSeller: false,
    instantDelivery: true,
    status: 'available',
    images: [
      'https://images.unsplash.com/photo-1538481199705-c710c4e965fc?auto=format&fit=crop&w=1000&q=80'
    ],
    features: [
      'Original Green Criminal Outfit',
      'Blue Flame Draco AK47 Level 4 Kill Feed',
      'Old Season 5 Elite Pass',
      'Facebook login with full email change'
    ],
    specs: {
      accountLevel: 'Level 68',
      tier: 'Heroic 3-Star',
      skinsCount: 145,
      characters: 'Alok, Wukong, Kelly, Moco',
      mythicItems: 12,
      serverRegion: 'India Server',
      loginMethod: 'Facebook Primary Link'
    },
    description: 'Great budget Free Fire account with Green Criminal suit and Draco AK.',
    sellerId: 'sel-105',
    seller: {
      id: 'sel-105',
      name: 'Mohit "ProGamer" Yadav',
      rating: 4.75,
      reviewsCount: 44,
      completedOrders: 52,
      memberSince: 'June 2023',
      location: 'Lucknow, Uttar Pradesh',
      badge: 'Active Seller',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80'
    }
  },
  {
    id: 'acc-8',
    title: 'CODM Budget Legendary | DL Q33 Bass Booster | AK-47 Wrath Black & Gold | 6x Legendary',
    game: 'Call of Duty Mobile',
    gameId: 'codm',
    level: 185,
    price: 4999,
    originalPrice: 6500,
    discountPercentage: 23,
    isFeatured: false,
    isTrending: false,
    isBestSeller: false,
    isVerifiedSeller: true,
    instantDelivery: true,
    status: 'available',
    images: [
      'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=1000&q=80'
    ],
    features: [
      'Legendary DL Q33 Bass Booster Sniper',
      'Legendary AK-47 Wrath Black & Gold',
      '6 Battle Passes fully completed',
      'Indian Server Region'
    ],
    specs: {
      accountLevel: 'Level 185',
      tier: 'Master 5 / Ex-Legendary',
      skinsCount: 110,
      characters: 'Urban Tracker, Manta Ray, Ghost Jawbone',
      mythicItems: 2,
      serverRegion: 'India',
      loginMethod: 'Activision ID'
    },
    description: 'Clean COD Mobile account with two legendary weapons for sniper mains.',
    sellerId: 'sel-104',
    seller: {
      id: 'sel-104',
      name: 'Karan "SniperX" Mehta',
      rating: 4.91,
      reviewsCount: 95,
      completedOrders: 110,
      memberSince: 'October 2023',
      location: 'Bengaluru, Karnataka',
      badge: 'Verified Merchant',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80'
    }
  },
  {
    id: 'pend-1',
    title: 'Free Fire MAX | Evo MP40 Cobra Lv6 | Golden Criminal | 12 Elite Passes',
    game: 'Free Fire MAX',
    gameId: 'freefire',
    level: 70,
    price: 7499,
    description: 'Level 70, 180 Skins, Google Login with full proof screenshots.',
    features: ['Evo MP40 Cobra Lv6', 'Golden Criminal', '12 Elite Passes'],
    sellerId: 'usr-seller',
    sellerContact: '+91 98210 44321',
    seller: {
      id: 'usr-seller',
      name: 'Sameer Khan',
      rating: 4.85,
      reviewsCount: 18,
      location: 'Jaipur, Rajasthan',
      badge: 'KYC Pending',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80'
    },
    status: 'pending',
    submittedAt: '2026-11-21 11:15'
  },
  {
    id: 'pend-2',
    title: 'Clash of Clans TH16 Semi-Max | Local India | 5 Hero Equipments Epic',
    game: 'Clash of Clans',
    gameId: 'coc',
    level: 228,
    price: 9999,
    description: 'Level 228, 4 Max Heroes, Supercell ID with India leaderboard verification.',
    features: ['TH16 Semi-Max', '5 Epic Hero Equipments', 'Supercell ID'],
    sellerId: 'usr-seller',
    sellerContact: '+91 97112 88410',
    seller: {
      id: 'usr-seller',
      name: 'Nitin Rawat',
      rating: 4.92,
      reviewsCount: 29,
      location: 'Chandigarh',
      badge: 'Verified Seller',
      avatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=150&q=80'
    },
    status: 'pending',
    submittedAt: '2026-11-21 12:40'
  }
];

export const SEED_ORDERS = [
  {
    id: 'GXM-89421',
    buyerId: 'usr-seller',
    buyerEmail: 'vikram.rathore@gmail.com',
    accountId: 'acc-5',
    accountTitle: 'BGMI Glacier M416 Lv5 Kill Feed | Blood Raven X-Suit',
    game: 'PUBG Mobile / BGMI',
    gameId: 'bgmi',
    image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=1000&q=80',
    date: '2026-11-19 18:42',
    amount: 8999,
    paymentMethod: 'UPI (Google Pay)',
    paymentStatus: 'Paid',
    orderStatus: 'Credentials Delivered',
    escrowLocked: true,
    seller: 'Vikram "Godfather" Gaming',
    credentials: {
      loginId: 'bgmi_godfather_sec8@gmail.com',
      plainPassword: 'GamerXSecure2026#',
      backupCodes: '482910, 938201, 104928',
      handoverNotes: 'Please change password immediately and link your Indian phone number under Twitter account settings.'
    }
  },
  {
    id: 'GXM-88104',
    buyerId: 'usr-seller',
    buyerEmail: 'vikram.rathore@gmail.com',
    accountId: 'acc-7',
    accountTitle: 'Free Fire MAX Budget Master | Green Criminal | Draco AK Lv4',
    game: 'Free Fire MAX',
    gameId: 'freefire',
    image: 'https://images.unsplash.com/photo-1538481199705-c710c4e965fc?auto=format&fit=crop&w=1000&q=80',
    date: '2026-11-12 14:15',
    amount: 3499,
    paymentMethod: 'PhonePe UPI',
    paymentStatus: 'Paid',
    orderStatus: 'Completed',
    escrowLocked: false,
    seller: 'Mohit "ProGamer" Yadav',
    credentials: {
      loginId: 'mohit.ff.trade99@facebook.com',
      plainPassword: 'FreeFireMax#2026India',
      backupCodes: '849102, 192834',
      handoverNotes: 'Facebook email primary address swapped to customer email. Escrow successfully completed.'
    }
  }
];

export const SEED_TRANSACTIONS = [
  {
    id: 'TXN-994182',
    userId: 'usr-seller',
    type: 'Escrow Purchase',
    description: 'Purchased BGMI Glacier Account #acc-5',
    amount: -8999,
    date: '2026-11-19 18:42',
    method: 'UPI (GPay)',
    status: 'Completed'
  },
  {
    id: 'TXN-993410',
    userId: 'usr-seller',
    type: 'Wallet Deposit',
    description: 'Added money via Paytm UPI',
    amount: 10000,
    date: '2026-11-19 18:35',
    method: 'Paytm UPI',
    status: 'Completed'
  },
  {
    id: 'TXN-991204',
    userId: 'usr-seller',
    type: 'Seller Earnings',
    description: 'Sale payout for CoC TH14 Base (Post 5% Escrow Fee)',
    amount: 3955,
    date: '2026-11-15 11:20',
    method: 'Direct Escrow Release',
    status: 'Completed'
  },
  {
    id: 'TXN-988921',
    userId: 'usr-seller',
    type: 'Bank Withdrawal',
    description: 'Payout to HDFC Bank A/C ending in 4102',
    amount: -3500,
    date: '2026-11-16 16:40',
    method: 'IMPS Bank Transfer',
    status: 'Completed'
  }
];

export async function buildSeedUsers() {
  const rawPass = process.env.DEMO_USER_SEED_PASS || 'DemoPass#2026';
  const passwordHash = await bcrypt.hash(rawPass, 10);

  return [
    {
      _id: 'usr-seller',
      name: 'Vikram Rathore',
      email: 'vikram.rathore@gmail.com',
      phone: '+91 98765 43210',
      passwordHash,
      role: 'seller',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80',
      location: 'Mumbai, Maharashtra',
      sellerStatus: 'Verified Pro Seller V4',
      walletBalance: 14250,
      escrowBalance: 16499,
      lifetimeEarnings: 142800,
      wishlist: ['acc-1', 'acc-3']
    },
    {
      _id: 'usr-buyer',
      name: 'Rahul Sharma',
      email: 'rahul.gamer2026@gmail.com',
      phone: '+91 98200 12345',
      passwordHash,
      role: 'buyer',
      avatar: 'https://images.unsplash.com/photo-1566492031773-4f4e44671857?auto=format&fit=crop&w=150&q=80',
      location: 'Delhi NCR',
      sellerStatus: 'Verified Buyer',
      walletBalance: 25000,
      escrowBalance: 0,
      lifetimeEarnings: 0,
      wishlist: ['acc-2']
    },
    {
      _id: 'usr-admin',
      name: 'Admin Controller',
      email: 'ops@gamexmarket.in',
      phone: '+91 99000 00001',
      passwordHash,
      role: 'admin',
      avatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=150&q=80',
      location: 'Bengaluru Ops HQ',
      sellerStatus: 'Master Admin',
      walletBalance: 50000,
      escrowBalance: 0,
      lifetimeEarnings: 2485000,
      wishlist: []
    }
  ];
}
