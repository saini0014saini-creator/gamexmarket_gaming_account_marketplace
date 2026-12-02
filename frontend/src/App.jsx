import React from 'react';
import { BrowserRouter, Routes, Route } from './router/Router';
import { MarketplaceProvider } from './context/MarketplaceContext';
import { Navbar, Footer, ToastContainer, CheckoutModal, ContactSellerModal, OrderDetailsModal } from './components';

// Pages
import { HomePage } from './pages/HomePage';
import { MarketplacePage } from './pages/MarketplacePage';
import { SellAccountPage } from './pages/SellAccountPage';
import { UserDashboardPage } from './pages/UserDashboardPage';
import { AccountDetailsPage } from './pages/AccountDetailsPage';
import { WalletPage } from './pages/WalletPage';
import { OrdersPage } from './pages/OrdersPage';
import { AuthPage } from './pages/AuthPage';
import { AdminDashboardPage } from './pages/AdminDashboardPage';
import { ContactSupportPage } from './pages/ContactSupportPage';
import { AboutUsPage } from './pages/AboutUsPage';
import { LegalPages } from './pages/LegalPages';

export function App() {
  return (
    <BrowserRouter>
      <MarketplaceProvider>
        <div className="app-container min-h-screen flex flex-col bg-background text-on-surface">
          
          {/* Top Fixed Navbar */}
          <Navbar />

          {/* Toast Notification Container */}
          <ToastContainer />

          {/* Interactive Global Escrow Modals */}
          <CheckoutModal />
          <ContactSellerModal />
          <OrderDetailsModal />

          {/* Dynamic Route Content (offset for fixed header height) */}
          <main className="flex-1 pt-[110px]">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/marketplace" element={<MarketplacePage />} />
              <Route path="/buy" element={<MarketplacePage />} />
              <Route path="/sell" element={<SellAccountPage />} />
              <Route path="/dashboard" element={<UserDashboardPage />} />
              <Route path="/account/:id" element={<AccountDetailsPage />} />
              <Route path="/wallet" element={<WalletPage />} />
              <Route path="/orders" element={<OrdersPage />} />
              <Route path="/auth" element={<AuthPage />} />
              <Route path="/login" element={<AuthPage />} />
              <Route path="/register" element={<AuthPage />} />
              <Route path="/admin" element={<AdminDashboardPage />} />
              <Route path="/contact" element={<ContactSupportPage />} />
              <Route path="/about" element={<AboutUsPage />} />
              <Route path="/legal" element={<LegalPages />} />
              <Route path="/terms" element={<LegalPages />} />
              <Route path="/privacy" element={<LegalPages />} />
              <Route path="/escrow-policy" element={<LegalPages />} />
              <Route path="*" element={<HomePage />} />
            </Routes>
          </main>

          {/* Footer */}
          <Footer />

        </div>
      </MarketplaceProvider>
    </BrowserRouter>
  );
}

export default App;
