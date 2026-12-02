import React from 'react';
import { Lock, CheckCircle2 } from 'lucide-react';

export const DashboardStatsGrid = ({ walletBalance, escrowBalance, lifetimeEarnings, ordersCount, onOpenWithdraw }) => {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: '1.25rem' }}>
      {/* Available Wallet Balance */}
      <div className="glass-card" style={{ padding: '1.25rem', borderRadius: '14px', borderLeft: '4px solid var(--neon-emerald)' }}>
        <span style={{ fontSize: '0.75rem', color: 'var(--text-dim)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
          Available Wallet Balance
        </span>
        <div className="inr-price" style={{ fontSize: '1.8rem', color: 'var(--neon-emerald)', fontWeight: 800, margin: '6px 0' }}>
          ₹{walletBalance.toLocaleString('en-IN')}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.78rem' }}>
          <span style={{ color: 'var(--text-muted)' }}>Linked to UPI</span>
          <button
            onClick={onOpenWithdraw}
            style={{ background: 'none', border: 'none', color: 'var(--neon-cyan)', fontWeight: 700, cursor: 'pointer' }}
          >
            Withdraw →
          </button>
        </div>
      </div>

      {/* Escrow Locked Vault */}
      <div className="glass-card" style={{ padding: '1.25rem', borderRadius: '14px', borderLeft: '4px solid var(--neon-cyan)' }}>
        <span style={{ fontSize: '0.75rem', color: 'var(--text-dim)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
          Escrow Vault (In Trade)
        </span>
        <div className="inr-price" style={{ fontSize: '1.8rem', color: 'var(--neon-cyan)', fontWeight: 800, margin: '6px 0' }}>
          ₹{escrowBalance.toLocaleString('en-IN')}
        </div>
        <div style={{ fontSize: '0.78rem', color: 'var(--neon-cyan)', display: 'flex', alignItems: 'center', gap: '4px' }}>
          <Lock size={12} /> {ordersCount} Active Orders
        </div>
      </div>

      {/* Lifetime Volume */}
      <div className="glass-card" style={{ padding: '1.25rem', borderRadius: '14px', borderLeft: '4px solid var(--neon-purple)' }}>
        <span style={{ fontSize: '0.75rem', color: 'var(--text-dim)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
          Lifetime Sales Volume
        </span>
        <div className="inr-price" style={{ fontSize: '1.8rem', color: 'var(--neon-purple)', fontWeight: 800, margin: '6px 0' }}>
          ₹{lifetimeEarnings.toLocaleString('en-IN')}
        </div>
        <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
          24 Accounts Sold
        </div>
      </div>

      {/* Trust Score */}
      <div className="glass-card" style={{ padding: '1.25rem', borderRadius: '14px', borderLeft: '4px solid var(--neon-amber)' }}>
        <span style={{ fontSize: '0.75rem', color: 'var(--text-dim)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
          Merchant Trust Score
        </span>
        <div style={{ fontSize: '1.8rem', color: 'var(--neon-amber)', fontWeight: 800, margin: '6px 0' }}>
          99.4%
        </div>
        <div style={{ fontSize: '0.78rem', color: 'var(--neon-emerald)', display: 'flex', alignItems: 'center', gap: '3px' }}>
          <CheckCircle2 size={12} /> 0 Disputes Lost (58 Reviews)
        </div>
      </div>
    </div>
  );
};
