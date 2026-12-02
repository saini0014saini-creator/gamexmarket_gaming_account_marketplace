import React, { useState } from 'react';
import {
  Layers,
  Wallet,
  Heart,
  Package,
  Settings,
  LogOut,
  ShieldCheck,
  Gamepad2,
  Zap,
  ArrowRight,
  Lock,
  CheckCircle2,
  KeyRound,
  Smartphone
} from 'lucide-react';
import { useMarketplace } from '../context/MarketplaceContext';
import { DashboardStatsGrid } from '../components/dashboard/DashboardStatsGrid';
import { EscrowOrdersTable } from '../components/dashboard/EscrowOrdersTable';
import { WithdrawModal } from '../components/dashboard/WithdrawModal';
import { AccountCard } from '../components/AccountCard';

export const UserDashboardPage = () => {
  const {
    currentUser,
    walletBalance,
    escrowBalance,
    lifetimeEarnings,
    orders,
    pendingListings,
    accounts,
    wishlist,
    navigate,
    setActiveOrderModal,
    showToast,
    withdrawMoney
  } = useMarketplace();

  const [activeTab, setActiveTab] = useState('orders'); // 'orders' | 'listings' | 'wishlist' | 'kyc' | 'settings'
  const [showWithdrawModal, setShowWithdrawModal] = useState(false);
  const [withdrawAmount, setWithdrawAmount] = useState('5000');
  const [upiVpa, setUpiVpa] = useState('vikram.rathore@okhdfcbank');
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(true);
  const [smsAlertsEnabled, setSmsAlertsEnabled] = useState(true);

  const wishlistedAccounts = accounts.filter(acc => wishlist.includes(acc.id));

  // Stitch Escrow Orders Showcase
  const stitchEscrowOrders = [
    {
      id: '#GX-8924',
      game: 'BGMI / PUBG',
      title: 'BGMI Conqueror Account • 7 Upgradable Guns • Glacier M416 Lv5',
      buyer: 'Rohan_M',
      buyerBadge: 'Aadhaar Verified Buyer',
      amount: 12500,
      escrowStatus: 'Escrow In-Vault',
      statusDetail: 'Buyer Inspecting (14h 22m left) • Auto-release upon timeout',
      statusColor: 'var(--neon-cyan)',
      action: 'Escrow Room',
      actionType: 'chat'
    },
    {
      id: '#GX-8911',
      game: 'Clash of Clans',
      title: 'COC TH16 Maxed Base • Supercell ID • 8,500 Gems • 6 Builders',
      buyer: 'Supercell_Deals',
      buyerBadge: 'Trusted Seller V3',
      amount: 7800,
      escrowStatus: 'Credentials Sent',
      statusDetail: 'Verify OTP • Waiting on Buyer Confirmation',
      statusColor: 'var(--neon-amber)',
      action: 'Confirm Receipt',
      actionType: 'confirm'
    },
    {
      id: '#GX-8890',
      game: 'Free Fire MAX',
      title: 'Free Fire Max Cobra MP40 • Evo Gun Lv7 • Old Elite Passes',
      buyer: 'Amit_K',
      buyerBadge: 'Order Settled',
      amount: 4500,
      fee: 225,
      net: 4275,
      escrowStatus: 'Released via UPI',
      statusDetail: 'Ref: UPI/402919481023 • Transferred to HDFC',
      statusColor: 'var(--neon-emerald)',
      action: 'Invoice',
      actionType: 'invoice'
    }
  ];

  const handleOrderTableAction = (ord) => {
    if (ord.actionType === 'chat') {
      showToast(`Opening secure escrow chat room for ${ord.id} with ${ord.buyer}...`, 'info');
    } else if (ord.actionType === 'confirm') {
      showToast(`Escrow receipt confirmed for ${ord.id}! Seller payout initiated.`, 'success');
    } else {
      showToast(`Downloading GST/Escrow Settlement Invoice for ${ord.id}...`, 'info');
    }
  };

  const handleQuickWithdraw = (e) => {
    e.preventDefault();
    const num = Number(withdrawAmount);
    if (isNaN(num) || num <= 0) {
      showToast('Please enter a valid amount.', 'error');
      return;
    }
    if (withdrawMoney(num, `UPI: ${upiVpa}`)) {
      setShowWithdrawModal(false);
    }
  };

  return (
    <div className="dashboard-page page-wrapper" style={{ paddingTop: '2rem', minHeight: 'calc(100vh - 200px)' }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: '260px 1fr', gap: '2rem' }} className="dashboard-layout">

          {/* LEFT SIDEBAR */}
          <aside style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <div className="glass-card" style={{ padding: '1.5rem', borderRadius: '16px' }}>
              <div style={{ textAlign: 'center', paddingBottom: '1.25rem', borderBottom: '1px solid var(--border-subtle)', marginBottom: '1.25rem' }}>
                <div style={{ position: 'relative', width: '70px', height: '70px', margin: '0 auto 0.75rem' }}>
                  <img
                    src={currentUser.avatar}
                    alt={currentUser.name}
                    style={{ width: '100%', height: '100%', borderRadius: '50%', objectFit: 'cover', border: '2px solid var(--neon-cyan)' }}
                  />
                  <div style={{ position: 'absolute', bottom: 0, right: 0, width: '18px', height: '18px', borderRadius: '50%', background: 'var(--neon-emerald)', border: '2px solid #0f131d' }}></div>
                </div>
                <h3 style={{ fontSize: '1.15rem', color: '#fff', fontWeight: 800 }}>{currentUser.name}</h3>
                <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Level 38 Merchant • {currentUser.location}</p>

                <div style={{ display: 'flex', justifyContent: 'center', gap: '6px', marginTop: '8px' }}>
                  <span className="badge badge-cyan" style={{ fontSize: '0.68rem', padding: '2px 8px' }}>
                    <ShieldCheck size={11} style={{ display: 'inline', marginRight: '2px' }} /> V4 Verified
                  </span>
                  <span className="badge badge-emerald" style={{ fontSize: '0.68rem', padding: '2px 8px' }}>
                    Aadhaar KYC
                  </span>
                </div>
              </div>

              <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                {[
                  { id: 'orders', label: 'Escrow Orders', icon: Package, badge: stitchEscrowOrders.length },
                  { id: 'listings', label: 'My Listings', icon: Layers, badge: pendingListings.length },
                  { id: 'wishlist', label: 'Wishlist Vault', icon: Heart, badge: wishlistedAccounts.length },
                  { id: 'wallet', label: 'Wallet & UPI', icon: Wallet },
                  { id: 'kyc', label: 'KYC Verification', icon: ShieldCheck },
                  { id: 'settings', label: 'Security Settings', icon: Settings }
                ].map(item => {
                  const Icon = item.icon;
                  const isActive = activeTab === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => {
                        if (item.id === 'wallet') navigate('wallet');
                        else setActiveTab(item.id);
                      }}
                      style={{
                        background: isActive ? 'rgba(0, 240, 255, 0.12)' : 'transparent',
                        color: isActive ? 'var(--neon-cyan)' : 'var(--text-muted)',
                        border: 'none',
                        borderRadius: '8px',
                        padding: '0.7rem 0.9rem',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        cursor: 'pointer',
                        fontSize: '0.92rem',
                        fontWeight: isActive ? 700 : 500,
                        textAlign: 'left',
                        transition: 'all 0.2s ease'
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        <Icon size={17} color={isActive ? 'var(--neon-cyan)' : 'var(--text-muted)'} />
                        <span>{item.label}</span>
                      </div>
                      {item.badge > 0 && (
                        <span className="badge badge-cyan" style={{ fontSize: '0.65rem', padding: '1px 6px' }}>
                          {item.badge}
                        </span>
                      )}
                    </button>
                  );
                })}

                <button
                  onClick={() => navigate('marketplace')}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: 'var(--text-dim)',
                    padding: '0.7rem 0.9rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.75rem',
                    cursor: 'pointer',
                    fontSize: '0.88rem',
                    marginTop: '0.5rem'
                  }}
                >
                  <ArrowRight size={16} /> Return to Market
                </button>

                <button
                  onClick={() => {
                    showToast('Logged out of session.', 'info');
                    navigate('auth');
                  }}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: 'var(--neon-red)',
                    padding: '0.7rem 0.9rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.75rem',
                    cursor: 'pointer',
                    fontSize: '0.88rem',
                    marginTop: '0.5rem',
                    borderTop: '1px solid var(--border-subtle)'
                  }}
                >
                  <LogOut size={16} /> Logout
                </button>
              </nav>
            </div>
          </aside>

          {/* MAIN CONTENT AREA */}
          <main style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>

            {/* Top Escrow Banner */}
            <div style={{
              background: 'linear-gradient(135deg, rgba(22, 28, 42, 0.9) 0%, rgba(15, 19, 29, 0.9) 100%)',
              border: '1px solid var(--border-subtle)',
              borderRadius: '16px',
              padding: '1.5rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '1rem'
            }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                  <h1 style={{ fontSize: '1.6rem', color: '#fff', fontWeight: 800 }}>{currentUser.name}</h1>
                  <span className="badge badge-cyan" style={{ fontSize: '0.72rem' }}>
                    100% Escrow Rating
                  </span>
                </div>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', margin: 0 }}>
                  Active Escrow Session ID: #GX-AUTH-9042 • Aadhaar & UPI Linked
                </p>
              </div>

              <div style={{ display: 'flex', gap: '0.75rem' }}>
                <button onClick={() => setShowWithdrawModal(true)} className="btn btn-primary" style={{ padding: '0.65rem 1.25rem', fontSize: '0.88rem' }}>
                  <Zap size={15} /> Instant UPI Payout
                </button>
                <button onClick={() => navigate('sell')} className="btn btn-outline" style={{ padding: '0.65rem 1.25rem', fontSize: '0.88rem' }}>
                  <Gamepad2 size={15} /> Sell New Account
                </button>
              </div>
            </div>

            {/* 4 Metric Cards */}
            <DashboardStatsGrid
              walletBalance={walletBalance}
              escrowBalance={escrowBalance}
              lifetimeEarnings={lifetimeEarnings}
              ordersCount={stitchEscrowOrders.length}
              onOpenWithdraw={() => setShowWithdrawModal(true)}
            />

            {/* TAB: ESCROW ORDERS */}
            {activeTab === 'orders' && (
              <>
                <EscrowOrdersTable orders={stitchEscrowOrders} onAction={handleOrderTableAction} />

                {/* Buyer Purchase Credentials Quick Access */}
                {orders.length > 0 && (
                  <div className="glass-card" style={{ padding: '1.5rem', borderRadius: '16px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                      <h3 style={{ fontSize: '1.1rem', color: '#fff', fontWeight: 700, margin: 0 }}>
                        My Purchased Credentials Vault
                      </h3>
                      <button onClick={() => navigate('orders')} className="btn btn-outline btn-sm">
                        View All Orders →
                      </button>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1rem' }}>
                      {orders.slice(0, 2).map(ord => (
                        <div key={ord.id} style={{ padding: '1rem', borderRadius: '12px', background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border-subtle)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem' }}>
                          <div>
                            <span className="badge badge-cyan" style={{ fontSize: '0.65rem', marginBottom: '4px' }}>{ord.game}</span>
                            <div style={{ color: '#fff', fontSize: '0.88rem', fontWeight: 700 }}>{ord.accountTitle || ord.title}</div>
                            <div style={{ color: 'var(--neon-emerald)', fontSize: '0.78rem', fontWeight: 700, marginTop: '2px' }}>₹{ord.amount.toLocaleString('en-IN')}</div>
                          </div>
                          <button onClick={() => setActiveOrderModal(ord)} className="btn btn-primary btn-sm" style={{ flexShrink: 0 }}>
                            Credentials
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Bottom 2 Widgets */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.5rem' }}>
                  <div className="glass-card" style={{ padding: '1.5rem', borderRadius: '16px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
                      <h4 style={{ fontSize: '1.05rem', color: '#fff', fontWeight: 700, margin: 0, display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <Wallet size={18} color="var(--neon-cyan)" /> INR Wallet & Payouts
                      </h4>
                      <span className="badge badge-emerald" style={{ fontSize: '0.7rem' }}>Instant Payout Active</span>
                    </div>

                    <div style={{ background: 'rgba(0, 0, 0, 0.3)', borderRadius: '12px', padding: '1rem', marginBottom: '1rem', border: '1px solid var(--border-subtle)' }}>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '4px' }}>Linked Verified UPI VPA</div>
                      <div style={{ fontSize: '0.95rem', color: '#fff', fontWeight: 700, fontFamily: 'monospace' }}>
                        {upiVpa}
                      </div>
                      <span style={{ fontSize: '0.72rem', color: 'var(--neon-emerald)', marginTop: '4px', display: 'block' }}>
                        ✓ 5-Min UPI Transfer • 0% Transaction Fee
                      </span>
                    </div>

                    <div style={{ display: 'flex', gap: '8px' }}>
                      <button onClick={() => setShowWithdrawModal(true)} className="btn btn-primary" style={{ flex: 1, padding: '0.65rem', fontSize: '0.85rem' }}>
                        <Zap size={14} /> Instant UPI Withdrawal
                      </button>
                      <button onClick={() => navigate('wallet')} className="btn btn-outline" style={{ padding: '0.65rem 1rem', fontSize: '0.85rem' }}>
                        Ledger
                      </button>
                    </div>
                  </div>

                  <div className="glass-card" style={{ padding: '1.5rem', borderRadius: '16px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
                      <h4 style={{ fontSize: '1.05rem', color: '#fff', fontWeight: 700, margin: 0, display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <ShieldCheck size={18} color="var(--neon-emerald)" /> Identity & KYC Verification
                      </h4>
                      <span className="badge badge-cyan" style={{ fontSize: '0.7rem' }}>Level 3 KYC</span>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '1rem' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem', padding: '8px 10px', background: 'rgba(255,255,255,0.02)', borderRadius: '6px' }}>
                        <span style={{ color: 'var(--text-muted)' }}>Aadhaar Card (UIDAI):</span>
                        <span style={{ color: 'var(--neon-emerald)', fontWeight: 700 }}>Verified (•••• •••• 8291)</span>
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem', padding: '8px 10px', background: 'rgba(255,255,255,0.02)', borderRadius: '6px' }}>
                        <span style={{ color: 'var(--text-muted)' }}>PAN Tax Status:</span>
                        <span style={{ color: 'var(--neon-emerald)', fontWeight: 700 }}>Verified (•••••721J)</span>
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem', padding: '8px 10px', background: 'rgba(255,255,255,0.02)', borderRadius: '6px' }}>
                        <span style={{ color: 'var(--text-muted)' }}>Daily Payout Limit:</span>
                        <span style={{ color: '#fff', fontWeight: 700 }}>₹2,00,000 / day</span>
                      </div>
                    </div>

                    <p style={{ fontSize: '0.72rem', color: 'var(--text-dim)', margin: 0 }}>
                      Compliant under Indian Information Technology & digital escrow norms.
                    </p>
                  </div>
                </div>
              </>
            )}

            {/* TAB: MY LISTINGS */}
            {activeTab === 'listings' && (
              <div className="glass-card" style={{ padding: '1.5rem', borderRadius: '16px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
                  <h3 style={{ fontSize: '1.2rem', color: '#fff', fontWeight: 700 }}>My Active & Pending Listings ({pendingListings.length})</h3>
                  <button onClick={() => navigate('sell')} className="btn btn-primary btn-sm">
                    + List New Account
                  </button>
                </div>
                {pendingListings.length === 0 ? (
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>No pending listings found. Create one in the Seller Portal!</p>
                ) : (
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1rem' }}>
                    {pendingListings.map(item => (
                      <div key={item.id} style={{ padding: '1.2rem', borderRadius: '12px', background: 'rgba(255,255,255,0.02)', border: '1px solid var(--border-subtle)' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                          <span className="badge badge-amber">{item.status}</span>
                          <span className="inr-price" style={{ color: 'var(--neon-cyan)', fontSize: '1.15rem' }}>₹{item.price.toLocaleString('en-IN')}</span>
                        </div>
                        <h4 style={{ color: '#fff', fontSize: '0.95rem', fontWeight: 700, marginBottom: '4px' }}>{item.title}</h4>
                        <p style={{ color: 'var(--text-muted)', fontSize: '0.78rem' }}>{item.game} • Submitted {item.submittedAt}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* TAB: WISHLIST VAULT */}
            {activeTab === 'wishlist' && (
              <div className="glass-card" style={{ padding: '1.5rem', borderRadius: '16px' }}>
                <h3 style={{ fontSize: '1.2rem', color: '#fff', fontWeight: 700, marginBottom: '1.25rem' }}>
                  Saved Wishlist Accounts ({wishlistedAccounts.length})
                </h3>
                {wishlistedAccounts.length === 0 ? (
                  <div style={{ textAlign: 'center', padding: '2rem' }}>
                    <p style={{ color: 'var(--text-muted)', marginBottom: '1rem' }}>Your wishlist vault is empty.</p>
                    <button onClick={() => navigate('buy')} className="btn btn-primary btn-sm">Browse Marketplace</button>
                  </div>
                ) : (
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.25rem' }}>
                    {wishlistedAccounts.map(acc => (
                      <AccountCard key={acc.id} account={acc} />
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* TAB: KYC VERIFICATION */}
            {activeTab === 'kyc' && (
              <div className="glass-card" style={{ padding: '1.75rem', borderRadius: '16px' }}>
                <h3 style={{ fontSize: '1.25rem', color: '#fff', fontWeight: 700, marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <ShieldCheck size={20} color="var(--neon-emerald)" /> Indian KYC & Seller Verification Center
                </h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', marginBottom: '1.5rem' }}>
                  Your Level 3 KYC enables ₹2,00,000 daily instant UPI withdrawals and gives your listings the blue Verified Escrow Seller badge.
                </p>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem' }}>
                  <div style={{ padding: '1.1rem', borderRadius: '12px', background: 'rgba(101, 242, 181, 0.06)', border: '1px solid rgba(101, 242, 181, 0.25)' }}>
                    <CheckCircle2 size={20} color="var(--neon-emerald)" style={{ marginBottom: '6px' }} />
                    <h4 style={{ color: '#fff', fontSize: '0.95rem', fontWeight: 700 }}>Aadhaar e-KYC</h4>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.78rem', margin: 0 }}>UIDAI verified ending •••• 8291</p>
                  </div>
                  <div style={{ padding: '1.1rem', borderRadius: '12px', background: 'rgba(101, 242, 181, 0.06)', border: '1px solid rgba(101, 242, 181, 0.25)' }}>
                    <CheckCircle2 size={20} color="var(--neon-emerald)" style={{ marginBottom: '6px' }} />
                    <h4 style={{ color: '#fff', fontSize: '0.95rem', fontWeight: 700 }}>PAN Verification</h4>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.78rem', margin: 0 }}>Verified •••••721J</p>
                  </div>
                  <div style={{ padding: '1.1rem', borderRadius: '12px', background: 'rgba(0, 240, 255, 0.06)', border: '1px solid rgba(0, 240, 255, 0.25)' }}>
                    <CheckCircle2 size={20} color="var(--neon-cyan)" style={{ marginBottom: '6px' }} />
                    <h4 style={{ color: '#fff', fontSize: '0.95rem', fontWeight: 700 }}>Bank UPI Penny-Drop</h4>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.78rem', margin: 0 }}>{upiVpa}</p>
                  </div>
                </div>
              </div>
            )}

            {/* TAB: SECURITY SETTINGS */}
            {activeTab === 'settings' && (
              <div className="glass-card" style={{ padding: '1.75rem', borderRadius: '16px' }}>
                <h3 style={{ fontSize: '1.25rem', color: '#fff', fontWeight: 700, marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Lock size={20} color="var(--neon-cyan)" /> Account Security & Preferences
                </h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem', background: 'rgba(255,255,255,0.03)', borderRadius: '10px', border: '1px solid var(--border-subtle)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <KeyRound size={18} color="var(--neon-cyan)" />
                      <div>
                        <h4 style={{ color: '#fff', fontSize: '0.95rem', fontWeight: 700, margin: 0 }}>2-Factor Escrow Approval (OTP)</h4>
                        <p style={{ color: 'var(--text-muted)', fontSize: '0.78rem', margin: 0 }}>Require SMS OTP before releasing ₹1,000+ UPI withdrawals</p>
                      </div>
                    </div>
                    <button
                      onClick={() => {
                        setTwoFactorEnabled(!twoFactorEnabled);
                        showToast(`2FA OTP protection ${!twoFactorEnabled ? 'enabled' : 'disabled'}.`, 'info');
                      }}
                      className={`btn btn-sm ${twoFactorEnabled ? 'btn-emerald' : 'btn-outline'}`}
                    >
                      {twoFactorEnabled ? 'Enabled' : 'Disabled'}
                    </button>
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem', background: 'rgba(255,255,255,0.03)', borderRadius: '10px', border: '1px solid var(--border-subtle)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <Smartphone size={18} color="var(--neon-purple)" />
                      <div>
                        <h4 style={{ color: '#fff', fontSize: '0.95rem', fontWeight: 700, margin: 0 }}>WhatsApp / SMS Escrow Alerts</h4>
                        <p style={{ color: 'var(--text-muted)', fontSize: '0.78rem', margin: 0 }}>Receive real-time alerts when buyers lock funds on +91 98765 43210</p>
                      </div>
                    </div>
                    <button
                      onClick={() => {
                        setSmsAlertsEnabled(!smsAlertsEnabled);
                        showToast(`SMS Escrow alerts ${!smsAlertsEnabled ? 'enabled' : 'paused'}.`, 'info');
                      }}
                      className={`btn btn-sm ${smsAlertsEnabled ? 'btn-primary' : 'btn-outline'}`}
                    >
                      {smsAlertsEnabled ? 'Active' : 'Off'}
                    </button>
                  </div>
                </div>
              </div>
            )}

          </main>
        </div>
      </div>

      <WithdrawModal
        isOpen={showWithdrawModal}
        onClose={() => setShowWithdrawModal(false)}
        walletBalance={walletBalance}
        withdrawAmount={withdrawAmount}
        setWithdrawAmount={setWithdrawAmount}
        upiVpa={upiVpa}
        setUpiVpa={setUpiVpa}
        onSubmit={handleQuickWithdraw}
      />
    </div>
  );
};
