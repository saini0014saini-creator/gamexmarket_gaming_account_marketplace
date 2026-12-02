import React from 'react';
import { Zap } from 'lucide-react';

export const PayoutBreakdown = ({ priceNum, platformFee, sellerReceives }) => {
  return (
    <div style={{ background: 'rgba(15, 19, 29, 0.9)', border: '1px solid var(--border-subtle)', borderRadius: '12px', padding: '1.25rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '8px' }}>
        <span>Listing Price:</span>
        <span style={{ color: '#fff', fontWeight: 600 }}>₹{priceNum.toLocaleString('en-IN')}</span>
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '8px' }}>
        <span>GameX Escrow Fee (5%):</span>
        <span style={{ color: 'var(--neon-red)' }}>- ₹{platformFee.toLocaleString('en-IN')}</span>
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.1rem', color: '#fff', fontWeight: 800, paddingTop: '10px', borderTop: '1px solid var(--border-subtle)' }}>
        <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <Zap size={16} color="var(--neon-emerald)" /> You Receive (95% via UPI):
        </span>
        <span className="inr-price" style={{ color: 'var(--neon-emerald)' }}>
          ₹{sellerReceives.toLocaleString('en-IN')}
        </span>
      </div>
    </div>
  );
};
