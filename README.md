# GameXMarket – Indian Gaming Account Marketplace (Full-Stack MERN)

A modern, responsive peer-to-peer gaming account marketplace designed for Indian gamers, built with **React + Vite + Tailwind CSS** (`frontend/`) and **Node.js + Express + MongoDB** (`backend/`).

All prices, wallet balances, commissions, and escrow settlements operate exclusively in **Indian Rupees (₹ INR)** with support for **UPI, Google Pay, PhonePe, Paytm, RuPay/Visa/Mastercard, and Net Banking**.

---

## 📁 Project Structure

```text
gamexmarket_gaming_account_marketplace/
├── frontend/          # React + Vite + Tailwind CSS client app
│   ├── public/        # Favicon & Stitch reference assets
│   ├── src/
│   │   ├── components/# Navbar, Footer, AccountCard, CheckoutModal, Dashboard & Sell modules
│   │   ├── context/   # Global MarketplaceContext synced with REST APIs
│   │   ├── pages/     # Home, Marketplace, Sell, Dashboard, Details, Wallet, Orders, Auth, Admin
│   │   ├── router/    # Client-side URL router
│   │   └── services/  # API client with Bearer JWT auth
│   ├── .env.example
│   └── package.json
└── backend/           # Node.js + Express + Mongoose REST API
    ├── src/
    │   ├── config/    # MongoDB connector & automatic seeding + resilient fallback
    │   ├── controllers/
    │   ├── middleware/# JWT protect/authorize, validation, error handler
    │   ├── models/    # User, Account, Order, Transaction, SupportTicket schemas
    │   ├── routes/    # /api/auth, /api/accounts, /api/orders, /api/wallet, /api/support, /api/stats
    │   └── utils/     # Seed runner & API integration test suite
    ├── .env.example
    └── package.json
```

---

## 🚀 Getting Started

### 1. Backend Setup
```bash
cd backend
npm install
cp .env.example .env
# Edit backend/.env with your MONGODB_URI and strong JWT_SECRET
npm run dev
```
Backend runs on `http://localhost:5000` (`GET /api/health`).

### 2. Frontend Setup
```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```
Frontend runs on `http://localhost:3000`.

### 3. Run API Integration Tests
```bash
cd backend
npm run test:api
```
