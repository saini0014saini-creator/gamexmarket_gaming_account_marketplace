import React, { createContext, useContext, useState, useEffect } from 'react';
import { useNavigate, useLocation } from '../router/Router';
import { api, getAuthToken, setAuthToken } from '../services/api';
import {
  INITIAL_ACCOUNTS,
  INITIAL_USER_ORDERS,
  INITIAL_TRANSACTIONS,
  INITIAL_PENDING_LISTINGS,
  PLATFORM_STATS
} from '../data/mockData';

const MarketplaceContext = createContext();

export const MarketplaceProvider = ({ children }) => {
  const routerNavigate = useNavigate();
  const location = useLocation();

  const getPageKeyFromPath = (pathname) => {
    if (!pathname || pathname === '/' || pathname === '/home') return 'home';
    if (pathname.startsWith('/marketplace') || pathname.startsWith('/buy')) return 'buy';
    if (pathname.startsWith('/sell')) return 'sell';
    if (pathname.startsWith('/dashboard')) return 'dashboard';
    if (pathname.startsWith('/wallet')) return 'wallet';
    if (pathname.startsWith('/orders')) return 'orders';
    if (pathname.startsWith('/account')) return 'details';
    if (pathname.startsWith('/admin')) return 'admin';
    if (pathname.startsWith('/about')) return 'about';
    if (pathname.startsWith('/contact')) return 'contact';
    if (pathname.startsWith('/auth') || pathname.startsWith('/login') || pathname.startsWith('/register')) return 'auth';
    if (pathname.startsWith('/legal') || pathname.startsWith('/terms') || pathname.startsWith('/privacy') || pathname.startsWith('/escrow-policy')) return 'legal';
    return 'home';
  };

  const currentPage = getPageKeyFromPath(location.pathname);

  const [activeAccount, setActiveAccount] = useState(INITIAL_ACCOUNTS[0]);
  const [legalTab, setLegalTab] = useState('terms');

  // Auth & User State
  const [userRole, setUserRole] = useState('seller');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentUser, setCurrentUser] = useState({
    name: 'Vikram Rathore',
    email: 'vikram.rathore@gmail.com',
    phone: '+91 98765 43210',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80',
    location: 'Mumbai, Maharashtra',
    memberSince: 'March 2023',
    sellerStatus: 'Verified Pro Seller V4'
  });

  // Wallet & Marketplace Data
  const [walletBalance, setWalletBalance] = useState(14250);
  const [escrowBalance, setEscrowBalance] = useState(16499);
  const [lifetimeEarnings, setLifetimeEarnings] = useState(142800);
  const [accounts, setAccounts] = useState(INITIAL_ACCOUNTS);
  const [pendingListings, setPendingListings] = useState(INITIAL_PENDING_LISTINGS);
  const [orders, setOrders] = useState(INITIAL_USER_ORDERS);
  const [transactions, setTransactions] = useState(INITIAL_TRANSACTIONS);
  const [wishlist, setWishlist] = useState(['acc-1', 'acc-3']);
  const [stats, setStats] = useState(PLATFORM_STATS);
  const [backendOnline, setBackendOnline] = useState(false);

  const [notifications, setNotifications] = useState([
    {
      id: 'notif-1',
      title: 'Order Delivered!',
      message: 'Credentials for BGMI Glacier account have been delivered securely.',
      time: '10 mins ago',
      unread: true,
      type: 'order'
    },
    {
      id: 'notif-2',
      title: 'Wallet Credit',
      message: '₹3,955 credited to your wallet from completed CoC sale.',
      time: '1 hour ago',
      unread: true,
      type: 'wallet'
    }
  ]);

  const [filters, setFilters] = useState({
    game: 'all',
    search: '',
    minPrice: '',
    maxPrice: '',
    level: '',
    verifiedOnly: false,
    instantOnly: false,
    sortBy: 'featured'
  });

  const [checkoutModal, setCheckoutModal] = useState({ isOpen: false, account: null });
  const [contactModal, setContactModal] = useState({ isOpen: false, seller: null, account: null });
  const [activeOrderModal, setActiveOrderModal] = useState(null);
  const [toasts, setToasts] = useState([]);

  const showToast = (message, type = 'success') => {
    const id = Date.now() + Math.random();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 4000);
  };

  const removeToast = (id) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  // Sync user-scoped backend data (orders, wallet, pending)
  const syncUserSessionData = async (userObj) => {
    if (userObj) {
      setCurrentUser(userObj);
      setUserRole(userObj.role || 'buyer');
      setIsAuthenticated(true);
      if (userObj.walletBalance !== undefined) setWalletBalance(userObj.walletBalance);
      if (userObj.escrowBalance !== undefined) setEscrowBalance(userObj.escrowBalance);
      if (userObj.lifetimeEarnings !== undefined) setLifetimeEarnings(userObj.lifetimeEarnings);
      if (Array.isArray(userObj.wishlist)) setWishlist(userObj.wishlist);
    }

    try {
      const [ordRes, walRes, pendRes] = await Promise.all([
        api.orders.list(),
        api.wallet.get(),
        api.accounts.list({ status: 'pending' })
      ]);

      if (ordRes?.data) setOrders(ordRes.data);
      if (walRes?.data) {
        setWalletBalance(walRes.data.walletBalance ?? 0);
        setEscrowBalance(walRes.data.escrowBalance ?? 0);
        setLifetimeEarnings(walRes.data.lifetimeEarnings ?? 0);
        if (Array.isArray(walRes.data.transactions)) setTransactions(walRes.data.transactions);
      }
      if (pendRes?.data) setPendingListings(pendRes.data);
    } catch (_) {}
  };

  // Initial Hydrate from Backend API
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const initApp = async () => {
      try {
        const [healthRes, accRes, statsRes] = await Promise.all([
          api.health(),
          api.accounts.list({ status: 'available' }),
          api.stats.get()
        ]);

        if (healthRes?.status === 'online') {
          setBackendOnline(true);
        }
        if (accRes?.data) {
          setAccounts(accRes.data);
        }
        if (statsRes?.data) {
          setStats(statsRes.data);
        }

        const existingToken = getAuthToken();
        if (existingToken) {
          try {
            const meRes = await api.auth.me();
            if (meRes?.user) {
              await syncUserSessionData(meRes.user);
              return;
            }
          } catch (_) {
            setAuthToken(null);
          }
        }

        // Auto-initialize default demo seller session so full workspace routes work smoothly out of the box
        const demoRes = await api.auth.demoLogin('seller');
        if (demoRes?.token) {
          setAuthToken(demoRes.token);
          await syncUserSessionData(demoRes.user);
        }
      } catch (_) {
        setBackendOnline(false);
      }
    };

    initApp();
  }, []);

  const navigate = (page, options = {}) => {
    const safeOptions = options || {};
    if (safeOptions.account) {
      setActiveAccount(safeOptions.account);
      routerNavigate(`/account/${safeOptions.account.id || 'acc-1'}`, safeOptions.account);
      return;
    }

    if (safeOptions.legalTab || safeOptions.tab) {
      setLegalTab(safeOptions.legalTab || safeOptions.tab);
    }

    if (safeOptions.filterGame) {
      setFilters(prev => ({ ...prev, game: safeOptions.filterGame }));
    }

    const routeMap = {
      'home': '/',
      'marketplace': '/marketplace',
      'buy': '/marketplace',
      'sell': '/sell',
      'dashboard': '/dashboard',
      'wallet': '/wallet',
      'orders': '/orders',
      'auth': '/auth',
      'login': '/auth',
      'register': '/auth',
      'admin': '/admin',
      'contact': '/contact',
      'about': '/about',
      'legal': '/legal'
    };

    const targetUrl = routeMap[page] || (page.startsWith('/') ? page : `/${page}`);
    routerNavigate(targetUrl, safeOptions);
  };

  // Real Auth Flows
  const loginUser = async (identifier, password) => {
    const res = await api.auth.login({ identifier, password });
    setAuthToken(res.token);
    await syncUserSessionData(res.user);
    showToast(`Welcome back, ${res.user.name}! Signed in securely.`, 'success');
    return res.user;
  };

  const registerUser = async ({ name, email, phone, password, role = 'buyer' }) => {
    const res = await api.auth.register({ name, email, phone, password, role });
    setAuthToken(res.token);
    await syncUserSessionData(res.user);
    showToast(`Account created for ${res.user.name}! Welcome to GameXMarket.`, 'success');
    return res.user;
  };

  const logoutUser = () => {
    setAuthToken(null);
    setIsAuthenticated(false);
    showToast('Signed out cleanly.', 'info');
    navigate('auth');
  };

  const switchRole = async (newRole) => {
    setUserRole(newRole);
    try {
      if (backendOnline) {
        const res = await api.auth.demoLogin(newRole);
        if (res?.token) {
          setAuthToken(res.token);
          await syncUserSessionData(res.user);
        }
      }
    } catch (_) {}

    if (newRole === 'admin') {
      navigate('admin');
      showToast('Switched to Administrator Mode', 'info');
    } else if (newRole === 'seller') {
      navigate('sell');
      showToast('Switched to Seller Portal', 'info');
    } else {
      if (currentPage === 'admin') navigate('home');
      showToast('Switched to Buyer Experience', 'info');
    }
  };

  // Wishlist Toggle
  const toggleWishlist = async (accountId) => {
    try {
      if (backendOnline && getAuthToken()) {
        const res = await api.auth.toggleWishlist(accountId);
        setWishlist(res.wishlist);
        showToast(res.added ? 'Account saved to Wishlist Vault!' : 'Removed from wishlist.', res.added ? 'success' : 'info');
        return;
      }
    } catch (_) {}

    setWishlist(prev => {
      const exists = prev.includes(accountId);
      showToast(exists ? 'Removed account from your wishlist.' : 'Account saved to your Wishlist Vault!', exists ? 'info' : 'success');
      return exists ? prev.filter(id => id !== accountId) : [...prev, accountId];
    });
  };

  // Checkout & Orders
  const openCheckout = (account) => setCheckoutModal({ isOpen: true, account });
  const closeCheckout = () => setCheckoutModal({ isOpen: false, account: null });
  const openContactSeller = (seller, account) => setContactModal({ isOpen: true, seller, account });
  const closeContactSeller = () => setContactModal({ isOpen: false, seller: null, account: null });

  const completePurchase = async (account, paymentMethod = 'upi') => {
    try {
      if (backendOnline && getAuthToken()) {
        const res = await api.orders.create({
          accountId: account.id,
          paymentMethod,
          title: account.title,
          game: account.game,
          amount: account.price,
          sellerName: account.seller?.name
        });

        if (res?.data) {
          setOrders(prev => [res.data, ...prev]);
        }
        if (res?.transaction) {
          setTransactions(prev => [res.transaction, ...prev]);
        }
        if (paymentMethod === 'wallet') {
          setWalletBalance(prev => Math.max(0, prev - account.price));
        }

        closeCheckout();
        showToast(`₹${account.price.toLocaleString('en-IN')} locked in escrow! Order #${res.data.id} ready.`, 'success');
        navigate('orders');
        return true;
      }
    } catch (err) {
      showToast(err.message || 'Escrow checkout failed.', 'error');
      return false;
    }

    // Fallback offline state update
    if (paymentMethod === 'wallet') {
      if (walletBalance < account.price) {
        showToast('Insufficient wallet balance!', 'error');
        return false;
      }
      setWalletBalance(prev => prev - account.price);
    }
    const orderId = `GXM-${Math.floor(10000 + Math.random() * 90000)}`;
    const newOrder = {
      id: orderId,
      accountId: account.id,
      accountTitle: account.title,
      game: account.game,
      amount: account.price,
      date: new Date().toISOString().replace('T', ' ').substring(0, 16),
      paymentMethod: paymentMethod.toUpperCase(),
      paymentStatus: 'Paid (₹ INR Escrow Locked)',
      orderStatus: 'Credentials Delivered',
      seller: account.seller?.name || 'Verified Seller',
      credentials: {
        loginId: `${account.gameId}_${orderId.toLowerCase()}@gamexvault.in`,
        plainPassword: `GameX#${Math.floor(1000 + Math.random() * 9000)}!Pass`,
        backupCodes: '8921-4402, 5519-7821',
        handoverNotes: 'Login through private browser and change email immediately.'
      }
    };
    setOrders(prev => [newOrder, ...prev]);
    closeCheckout();
    showToast(`Order #${orderId} locked in escrow!`, 'success');
    navigate('orders');
    return true;
  };

  const confirmOrder = async (orderId) => {
    try {
      if (backendOnline && getAuthToken()) {
        const res = await api.orders.confirm(orderId, 'Completed');
        setOrders(prev => prev.map(o => (o.id === orderId ? res.data : o)));
        showToast(`Order #${orderId} marked Completed! Escrow released.`, 'success');
        return;
      }
    } catch (err) {
      showToast(err.message, 'error');
      return;
    }
    setOrders(prev => prev.map(o => (o.id === orderId ? { ...o, orderStatus: 'Completed' } : o)));
    showToast(`Order #${orderId} marked Completed!`, 'success');
  };

  const cancelOrder = async (orderId) => {
    try {
      if (backendOnline && getAuthToken()) {
        await api.orders.cancel(orderId);
      }
      setOrders(prev => prev.filter(o => o.id !== orderId));
      showToast(`Order #${orderId} cancelled.`, 'info');
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  // Listings CRUD (Create, Update, Admin Approve/Reject, Delete)
  const submitNewListing = async (listingData) => {
    try {
      if (backendOnline && getAuthToken()) {
        const res = await api.accounts.create(listingData);
        if (res?.data) {
          if (res.data.status === 'available') {
            setAccounts(prev => [res.data, ...prev]);
          } else {
            setPendingListings(prev => [res.data, ...prev]);
          }
        }
        showToast('Listing submitted to Admin Escrow Review!', 'success');
        return res.data;
      }
    } catch (err) {
      showToast(err.message || 'Failed to submit listing.', 'error');
      throw err;
    }

    const newListing = {
      id: `pend-${Date.now()}`,
      ...listingData,
      price: Number(listingData.price) || 2999,
      level: Number(listingData.level) || 50,
      sellerName: listingData.sellerName || currentUser.name,
      status: 'Pending Review',
      submittedAt: new Date().toISOString().replace('T', ' ').substring(0, 16)
    };
    setPendingListings(prev => [newListing, ...prev]);
    showToast('Listing submitted for review!', 'success');
    return newListing;
  };

  const deleteListing = async (listingId) => {
    try {
      if (backendOnline && getAuthToken()) {
        await api.accounts.remove(listingId);
      }
      setAccounts(prev => prev.filter(a => a.id !== listingId));
      setPendingListings(prev => prev.filter(p => p.id !== listingId));
      showToast(`Listing #${listingId} removed.`, 'info');
    } catch (err) {
      showToast(err.message || 'Could not remove listing.', 'error');
    }
  };

  const adminApproveListing = async (pendingId) => {
    try {
      if (backendOnline && getAuthToken()) {
        const res = await api.accounts.updateStatus(pendingId, 'available');
        if (res?.data) {
          setAccounts(prev => [res.data, ...prev]);
          setPendingListings(prev => prev.filter(p => p.id !== pendingId));
          showToast('Listing approved & published live!', 'success');
          return;
        }
      }
    } catch (err) {
      showToast(err.message || 'Admin authorization required.', 'error');
      return;
    }

    const item = pendingListings.find(p => p.id === pendingId);
    if (!item) return;
    setAccounts(prev => [{ ...item, id: `acc-${Date.now()}`, status: 'available' }, ...prev]);
    setPendingListings(prev => prev.filter(p => p.id !== pendingId));
    showToast('Listing approved!', 'success');
  };

  const adminRejectListing = async (pendingId, reason = 'Verification proof incomplete') => {
    try {
      if (backendOnline && getAuthToken()) {
        await api.accounts.updateStatus(pendingId, 'rejected', reason);
      }
      setPendingListings(prev => prev.filter(p => p.id !== pendingId));
      showToast(`Listing rejected: ${reason}`, 'info');
    } catch (err) {
      showToast(err.message || 'Admin authorization required.', 'error');
    }
  };

  // Wallet Deposit & Withdraw
  const depositToWallet = async (amount, method) => {
    const num = Number(amount);
    if (!num || num <= 0) return;

    try {
      if (backendOnline && getAuthToken()) {
        const res = await api.wallet.deposit(num, method);
        setWalletBalance(res.data.newBalance);
        setTransactions(prev => [res.data.transaction, ...prev]);
        showToast(`₹${num.toLocaleString('en-IN')} added via ${method}!`, 'success');
        return;
      }
    } catch (err) {
      showToast(err.message || 'Deposit failed.', 'error');
      return;
    }

    setWalletBalance(prev => prev + num);
    showToast(`₹${num.toLocaleString('en-IN')} deposited to INR Wallet!`, 'success');
  };

  const withdrawFromWallet = async (amount, destination) => {
    const num = Number(amount);
    if (!num || num <= 0) return false;
    if (num > walletBalance) {
      showToast('Withdrawal exceeds available wallet balance!', 'error');
      return false;
    }

    try {
      if (backendOnline && getAuthToken()) {
        const res = await api.wallet.withdraw(num, destination);
        setWalletBalance(res.data.newBalance);
        setTransactions(prev => [res.data.transaction, ...prev]);
        showToast(`₹${num.toLocaleString('en-IN')} payout initiated to ${destination}!`, 'success');
        return true;
      }
    } catch (err) {
      showToast(err.message || 'Withdrawal failed.', 'error');
      return false;
    }

    setWalletBalance(prev => prev - num);
    showToast(`Withdrawal of ₹${num.toLocaleString('en-IN')} initiated!`, 'success');
    return true;
  };

  const submitSupportTicket = async (ticketPayload) => {
    try {
      if (backendOnline) {
        const res = await api.support.createTicket(ticketPayload);
        showToast(`Ticket #${res.data.id} submitted! Support team will respond shortly.`, 'success');
        return res.data;
      }
    } catch (err) {
      showToast(err.message || 'Failed to create ticket.', 'error');
      throw err;
    }
    const id = `TKT-${Math.floor(1000 + Math.random() * 9000)}`;
    showToast(`Ticket #${id} submitted!`, 'success');
    return { id };
  };

  return (
    <MarketplaceContext.Provider
      value={{
        currentPage,
        activeAccount,
        setActiveAccount,
        legalTab,
        setLegalTab,
        userRole,
        setUserRole,
        switchRole,
        isAuthenticated,
        setIsAuthenticated,
        currentUser,
        setCurrentUser,
        loginUser,
        registerUser,
        logoutUser,
        walletBalance,
        escrowBalance,
        lifetimeEarnings,
        accounts,
        setAccounts,
        pendingListings,
        setPendingListings,
        orders,
        transactions,
        wishlist,
        notifications,
        setNotifications,
        filters,
        setFilters,
        checkoutModal,
        isCheckoutOpen: checkoutModal.isOpen,
        checkoutAccount: checkoutModal.account,
        openCheckout,
        closeCheckout,
        contactModal,
        setContactModal,
        isContactSellerOpen: contactModal.isOpen,
        contactSellerTarget: contactModal,
        openContactSeller,
        closeContactSeller,
        activeOrderModal,
        setActiveOrderModal,
        toasts,
        showToast,
        removeToast,
        navigate,
        toggleWishlist,
        completePurchase,
        confirmOrder,
        cancelOrder,
        submitNewListing,
        deleteListing,
        adminApproveListing,
        adminRejectListing,
        depositToWallet,
        addMoney: depositToWallet,
        withdrawFromWallet,
        withdrawMoney: withdrawFromWallet,
        submitSupportTicket,
        backendOnline,
        stats
      }}
    >
      {children}
    </MarketplaceContext.Provider>
  );
};

export const useMarketplace = () => {
  const context = useContext(MarketplaceContext);
  if (!context) {
    throw new Error('useMarketplace must be used within a MarketplaceProvider');
  }
  return context;
};
