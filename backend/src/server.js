import dotenv from 'dotenv';
import { connectDB } from './config/db.js';
import { createApp } from './app.js';

dotenv.config();

const PORT = process.env.PORT || 5000;

async function startServer() {
  await connectDB();

  const app = createApp();

  app.listen(PORT, () => {
    console.log('\n======================================================');
    console.log(`GameXMarket Backend API running on http://localhost:${PORT}`);
    console.log(`CORS Allowed Origin: ${process.env.CLIENT_URL || 'http://localhost:3000'}`);
    console.log(`Health Check: http://localhost:${PORT}/api/health`);
    console.log('======================================================\n');
  });
}

startServer().catch(err => {
  console.error('Fatal server startup failure:', err);
  process.exit(1);
});
