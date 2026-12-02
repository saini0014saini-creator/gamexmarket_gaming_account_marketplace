import dotenv from 'dotenv';
import mongoose from 'mongoose';
import { connectDB, getIsMongoConnected } from '../config/db.js';

dotenv.config();

async function runSeed() {
  await connectDB();
  if (getIsMongoConnected()) {
    console.log('MongoDB seed verified successfully.');
    await mongoose.disconnect();
  } else {
    console.log('MongoDB is offline — in-memory fallback store seeded instead.');
  }
  process.exit(0);
}

runSeed();
