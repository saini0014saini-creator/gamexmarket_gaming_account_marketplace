# GameXMarket – Indian Gaming Account Marketplace (React Frontend)

A modern, responsive, high-fidelity gaming account e-commerce and escrow platform built for Indian gamers using **React**, **Vite**, and **Cyber-Glassmorphism CSS**.

All account prices, wallet balances, sales, and escrow locks are displayed exclusively in **Indian Rupees (₹ INR)**, supporting Indian payment methods (**UPI, Google Pay, PhonePe, Paytm, RuPay, and Net Banking**).

---

## 🚀 Quick Start Guide

### 1. Installation
```bash
# Navigate to the frontend directory
cd frontend

# Install dependencies
npm install
```

### 2. Run Development Server
```bash
npm run dev
```
The application will launch at `http://localhost:3000`.

### 3. Production Build
```bash
npm run build
npm run preview
```

---

## 📁 Architecture & Folder Structure

```
frontend/
├── public/
│   ├── favicon.svg             # Neon GameX logo
│   └── assets/                 # Original Stitch design screenshots & graphics
├── src/
│   ├── components/             # Reusable UI component modules
│   │   ├── common/
│   │   │   ├── Navbar.jsx      # Top navigation with live ₹ INR balance & search
│   │   │   ├── Footer.jsx      # Indian payment badges & publisher disclaimer
│   │   │   └── Toast.jsx       # Global feedback & notification system
│   │   ├── marketplace/
│   │   │   ├── AccountCard.jsx # Cyber-glassmorphism game card with glow & escrow CTA
│   │   │   ├── CheckoutModal.jsx # UPI & Indian Net Banking escrow checkout
│   │   │   ├── ContactSellerModal.jsx # In-app buyer-to-seller inquiry channel
│   │   │   └── OrderDetailsModal.jsx  # Credentials & 2FA codes security vault
│   │   ├── sell/
│   │   └── dashboard/
│   ├── context/
│   │   └── MarketplaceContext.jsx # Global state (wallet, listings, escrow, wishlist)
│   ├── router/
│   │   ├── Router.jsx          # Browser-synced URL router (useNavigate, useLocation, useParams)
│   │   └── routes.js           # Route path constants
│   ├── pages/
│   │   ├── HomePage.jsx        # Landing page with hero, games grid, festive deals & reviews
│   │   ├── MarketplacePage.jsx # Buy Accounts with left sidebar filters, chips & pagination
│   │   ├── SellAccountPage.jsx # 5-step seller listing form with live 95% payout calculator
│   │   ├── UserDashboardPage.jsx # Vikram Rathore (V4 Verified), escrow orders table & stats
│   │   ├── AccountDetailsPage.jsx # Full account specifications, gallery & trust metrics
│   │   ├── WalletPage.jsx      # Available ₹ balance, deposit & instant UPI withdrawal
│   │   ├── OrdersPage.jsx      # Buyer order management & credentials vault
│   │   ├── AuthPage.jsx        # Login, registration & OTP verification
│   │   ├── AdminDashboardPage.jsx # Listing approvals, user verification & escrow oversight
│   │   ├── ContactSupportPage.jsx # Customer help desk & ticket submission
│   │   ├── AboutUsPage.jsx     # Company mission, trust & transparency
│   │   └── LegalPages.jsx      # Terms, Privacy Policy & Escrow Dispute Resolution
│   ├── data/
│   │   └── mockData.js         # Seed database of accounts, orders & transactions
│   ├── index.css               # Design system tokens, gradients & glassmorphism
│   ├── App.jsx                 # Main layout & route declarations
│   └── main.jsx                # React DOM root entry point
├── package.json
├── vite.config.js
└── index.html
```

---

## 🗺️ Application Routes

| Path | Page | Description |
|---|---|---|
| `/` | `HomePage` | Hero section, Popular Games (CoC, BGMI, Free Fire, CODM), Trending Drops |
| `/marketplace` or `/buy` | `MarketplacePage` | Filter by game, ₹ price range, account rank, instant delivery |
| `/sell` | `SellAccountPage` | 5-step listing form, asset tags, screenshot upload, 95% UPI payout |
| `/dashboard` | `UserDashboardPage` | Escrow transaction timers, lifetime volume, KYC status |
| `/account/:id` | `AccountDetailsPage` | Deep account specs, screenshots, seller reputation |
| `/wallet` | `WalletPage` | Instant UPI withdrawal, wallet top-up, ledger audit trail |
| `/orders` | `OrdersPage` | Handover vault, password reveal, 2FA inspection window |
| `/auth` | `AuthPage` | Login, Sign Up, and OTP simulation |
| `/admin` | `AdminDashboardPage` | Listing approval/rejection and transaction monitoring |
| `/contact` | `ContactSupportPage` | Help centre and 24/7 gamer support tickets |
| `/about` | `AboutUsPage` | Platform escrow safeguards and mission statement |
| `/legal` | `LegalPages` | Terms of Service, Privacy Policy, and Escrow Rules |

---

## 🎨 Design System

- **Background:** Deep Obsidian (`#090d16` / `#0f131d`)
- **Primary Glow:** Electric Cyan (`#00f0ff`)
- **Secondary Accent:** Neon Purple (`#ddb7ff`)
- **Success & Trust:** Mint / Emerald (`#65f2b5`)
- **Typography:** Plus Jakarta Sans (Headings), Inter (Body), Rajdhani (Gaming Badges)
