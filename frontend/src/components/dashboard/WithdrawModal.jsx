import React from 'react';
import { X, Zap } from 'lucide-react';

export const WithdrawModal = ({
  isOpen,
  onClose,
  walletBalance,
  withdrawAmount,
  setWithdrawAmount,
  upiVpa,
  setUpiVpa,
  onSubmit
}) => {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="glass-card"
        onClick={(e) => e.stopPropagation()}
        style={{ maxWidth: '440px', width: '100%', padding: '2rem', borderRadius: '16px', position: 'relative' }}
      >
        <button
          onClick={onClose}
          style={{ position: 'absolute', top: '16px', right: '16px', background: 'none', border: 'none', color: 'var(--text-dim)', cursor: 'pointer' }}
        >
          <X size={20} />
        </button>

        <h3 style={{ color: '#fff', fontSize: '1.3rem', fontWeight: 800, marginBottom: '6px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Zap size={20} color="var(--neon-emerald)" /> Instant UPI Withdrawal
        </h3>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '1.25rem' }}>
          Funds will be directly credited to your Indian UPI VPA via IMPS within 5 minutes.
        </p>

        <form onSubmit={onSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          <div>
            <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '6px' }}>
              Amount in ₹ INR (Available: ₹{walletBalance.toLocaleString('en-IN')})
            </label>
            <div style={{ position: 'relative' }}>
              <span style={{ position: 'absolute', left: '12px', top: '10px', fontSize: '1.1rem', color: 'var(--neon-cyan)', fontWeight: 800 }}>₹</span>
              <input
                type="number"
                value={withdrawAmount}
                onChange={(e) => setWithdrawAmount(e.target.value)}
                max={walletBalance}
                min={100}
                className="input-field"
                style={{ paddingLeft: '2.4rem', fontSize: '1.1rem', fontWeight: 700, width: '100%' }}
                required
              />
            </div>
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '6px' }}>
              Destination UPI ID / VPA
            </label>
            <input
              type="text"
              value={upiVpa}
              onChange={(e) => setUpiVpa(e.target.value)}
              className="input-field"
              style={{ width: '100%', fontSize: '0.9rem' }}
              required
            />
          </div>

          <div style={{ background: 'rgba(101, 242, 181, 0.1)', border: '1px solid rgba(101, 242, 181, 0.3)', borderRadius: '8px', padding: '0.75rem', fontSize: '0.78rem', color: 'var(--neon-emerald)' }}>
            ✓ Payout Fee: ₹0 (Zero Platform Withdrawal Fee)
          </div>

          <div style={{ display: 'flex', gap: '8px', marginTop: '0.5rem' }}>
            <button type="button" onClick={onClose} className="btn btn-outline" style={{ flex: 1 }}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>
              Confirm Payout
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
