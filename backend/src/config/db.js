import mongoose from 'mongoose';
import { User } from '../models/User.js';
import { Account } from '../models/Account.js';
import { Order } from '../models/Order.js';
import { Transaction } from '../models/Transaction.js';
import {
  SEED_ACCOUNTS,
  SEED_ORDERS,
  SEED_TRANSACTIONS,
  buildSeedUsers
} from '../data/seedData.js';

let isMongoConnected = false;

export const memoryStore = {
  users: [],
  accounts: SEED_ACCOUNTS.map(a => ({ ...a })),
  orders: SEED_ORDERS.map(o => ({ ...o })),
  transactions: SEED_TRANSACTIONS.map(t => ({ ...t })),
  tickets: []
};

export async function initMemoryStore() {
  if (memoryStore.users.length === 0) {
    memoryStore.users = await buildSeedUsers();
  }
}

export async function seedMongoIfEmpty() {
  const userCount = await User.countDocuments();
  if (userCount === 0) {
    const seedUsers = await buildSeedUsers();
    // Map custom string ids out so MongoDB assigns clean ObjectIds
    const cleanUsers = seedUsers.map(({ _id, ...rest }) => rest);
    await User.insertMany(cleanUsers);
    console.log('[Seed] Inserted demo users into MongoDB.');
  }

  const accCount = await Account.countDocuments();
  if (accCount === 0) {
    await Account.insertMany(SEED_ACCOUNTS);
    console.log(`[Seed] Inserted ${SEED_ACCOUNTS.length} gaming account listings into MongoDB.`);
  }

  const ordCount = await Order.countDocuments();
  if (ordCount === 0) {
    await Order.insertMany(SEED_ORDERS);
    console.log(`[Seed] Inserted ${SEED_ORDERS.length} sample escrow orders into MongoDB.`);
  }

  const txnCount = await Transaction.countDocuments();
  if (txnCount === 0) {
    await Transaction.insertMany(SEED_TRANSACTIONS);
    console.log(`[Seed] Inserted ${SEED_TRANSACTIONS.length} wallet transactions into MongoDB.`);
  }
}

export const connectDB = async () => {
  await initMemoryStore();

  const uri = process.env.MONGODB_URI;
  if (!uri) {
    console.warn('[Database] MONGODB_URI not set in .env — running with in-memory fallback store.');
    isMongoConnected = false;
    return;
  }

  const isLocal = uri.includes('127.0.0.1') || uri.includes('localhost');
  const maskedUri = uri.replace(/:\/\/([^:]+):([^@]+)@/, '://$1:***@');

  try {
    const conn = await mongoose.connect(uri, {
      serverSelectionTimeoutMS: isLocal ? 2500 : 12000
    });
    isMongoConnected = true;
    console.log(`[Database] MongoDB Connected: ${conn.connection.host}/${conn.connection.name}`);
    await seedMongoIfEmpty();
  } catch (error) {
    isMongoConnected = false;
    console.warn(`[Database] MongoDB unreachable at ${maskedUri} (${error.message}).`);
    console.warn('[Database] Running in resilient in-memory fallback mode with hashed auth & CRUD store.');
  }
};

export const getIsMongoConnected = () => isMongoConnected;
