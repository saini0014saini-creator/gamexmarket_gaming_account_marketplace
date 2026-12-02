# GameXMarket – Node.js + Express + MongoDB Backend

RESTful API server for the GameXMarket Indian Gaming Account Marketplace (`₹ INR` Escrow, Auth, Listings CRUD, Orders, Wallet & Support).

---

## 🛠️ Setup & Installation

### 1. Install Dependencies
```bash
cd backend
npm install
```

### 2. Configure Environment Variables (`.env`)
Copy `.env.example` to `.env` and set your environment values:
```bash
cp .env.example .env
```

Required variables:
- `PORT`: API server port (default `5000`)
- `MONGODB_URI`: Your MongoDB connection string (e.g., `mongodb://127.0.0.1:27017/gamexmarket` or MongoDB Atlas `mongodb+srv://<user>:<pass>@cluster.mongodb.net/gamexmarket`)
- `JWT_SECRET`: Cryptographically strong secret used to sign JWT auth tokens
- `CLIENT_URL`: Allowed CORS origin for the React frontend (default `http://localhost:3000`)
- `DEMO_USER_SEED_PASS`: Password used when auto-seeding local demo accounts

### 3. Start Backend Server
```bash
# Development mode (auto-reload)
npm run dev

# Production mode
npm start

# Run API endpoint test suite
npm run test:api
```

---

## 📡 API Endpoints

### Health & Platform Stats
- `GET /api/health` – Service & database connectivity status
- `GET /api/stats` – Aggregated platform metrics

### Authentication & User Profile (`/api/auth`)
- `POST /api/auth/register` – Register buyer/seller account (password hashed via `bcryptjs`)
- `POST /api/auth/login` – Authenticate via email/mobile & password, returns JWT
- `POST /api/auth/demo-login` – Instant demo session (`buyer`, `seller`, `admin`)
- `GET /api/auth/me` *(Protected)* – Retrieve current authenticated user
- `PATCH /api/auth/profile` *(Protected)* – Update profile info
- `POST /api/auth/wishlist/:accountId` *(Protected)* – Toggle wishlist item

### Gaming Accounts CRUD (`/api/accounts`)
- `GET /api/accounts` – Query listings (`game`, `minPrice`, `maxPrice`, `search`, `sort`, `status`)
- `GET /api/accounts/:id` – Retrieve single account details
- `POST /api/accounts` *(Protected)* – Create listing (`pending` review unless admin)
- `PATCH /api/accounts/:id` *(Protected)* – Update own listing
- `PATCH /api/accounts/:id/status` *(Admin Only)* – Approve (`available`) or reject listing
- `DELETE /api/accounts/:id` *(Owner / Admin)* – Delete/unlist listing

### Orders & Escrow (`/api/orders`)
- `GET /api/orders` *(Protected)* – List user escrow orders
- `POST /api/orders` *(Protected)* – Lock funds in escrow & generate credentials
- `PATCH /api/orders/:id/confirm` *(Protected)* – Confirm receipt & release escrow
- `DELETE /api/orders/:id` *(Protected)* – Cancel order

### Wallet & INR Transactions (`/api/wallet`)
- `GET /api/wallet` *(Protected)* – Fetch ₹ INR balance & ledger
- `POST /api/wallet/deposit` *(Protected)* – Top-up INR via UPI/Card/NetBanking
- `POST /api/wallet/withdraw` *(Protected)* – Withdraw INR to UPI/Bank

### Support Tickets (`/api/support`)
- `POST /api/support` – Submit support inquiry
- `GET /api/support` *(Admin)* – View support queue
