import React from 'react';
import { MessageSquare, Check, FileText } from 'lucide-react';

export const EscrowOrdersTable = ({ orders, onAction }) => {
  return (
    <div className="glass-card" style={{ padding: '1.5rem', borderRadius: '16px' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem', flexWrap: 'wrap', gap: '0.75rem' }}>
        <div>
          <h3 style={{ fontSize: '1.25rem', color: '#fff', fontWeight: 700, margin: 0 }}>
            Active Escrow Transactions
          </h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.82rem', margin: '3px 0 0' }}>
            Real-time status of locked funds, OTP releases, and automated inspection timers.
          </p>
        </div>
        <span className="badge badge-emerald" style={{ fontSize: '0.75rem' }}>
          Escrow Guard 24/7 Active
        </span>
      </div>

      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.85rem' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid var(--border-subtle)', textAlign: 'left', color: 'var(--text-dim)' }}>
              <th style={{ padding: '10px 12px', fontWeight: 600 }}>Order & Game</th>
              <th style={{ padding: '10px 12px', fontWeight: 600 }}>Counterparty</th>
              <th style={{ padding: '10px 12px', fontWeight: 600 }}>Amount (₹)</th>
              <th style={{ padding: '10px 12px', fontWeight: 600 }}>Escrow Status</th>
              <th style={{ padding: '10px 12px', fontWeight: 600, textAlign: 'right' }}>Action</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((ord, idx) => (
              <tr key={idx} style={{ borderBottom: '1px solid rgba(255, 255, 255, 0.04)', transition: 'background 0.2s' }}>
                <td style={{ padding: '14px 12px', verticalAlign: 'top' }}>
                  <span style={{ color: 'var(--neon-cyan)', fontWeight: 700, display: 'block', fontSize: '0.8rem' }}>
                    {ord.id} • {ord.game}
                  </span>
                  <span style={{ color: '#fff', fontWeight: 600, display: 'block', maxWidth: '320px', lineHeight: 1.4 }}>
                    {ord.title}
                  </span>
                </td>

                <td style={{ padding: '14px 12px', verticalAlign: 'top' }}>
                  <strong style={{ color: '#fff', display: 'block' }}>{ord.buyer}</strong>
                  <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>{ord.buyerBadge}</span>
                </td>

                <td style={{ padding: '14px 12px', verticalAlign: 'top' }}>
                  <span className="inr-price" style={{ color: '#fff', fontWeight: 800, fontSize: '1rem', display: 'block' }}>
                    ₹{ord.amount.toLocaleString('en-IN')}
                  </span>
                  {ord.net && (
                    <span style={{ fontSize: '0.7rem', color: 'var(--neon-emerald)' }}>
                      Net: ₹{ord.net.toLocaleString('en-IN')}
                    </span>
                  )}
                </td>

                <td style={{ padding: '14px 12px', verticalAlign: 'top' }}>
                  <span style={{ color: ord.statusColor, fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                    <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: ord.statusColor }}></span>
                    {ord.escrowStatus}
                  </span>
                  <span style={{ display: 'block', fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: '2px' }}>
                    {ord.statusDetail}
                  </span>
                </td>

                <td style={{ padding: '14px 12px', verticalAlign: 'top', textAlign: 'right' }}>
                  {ord.actionType === 'chat' && (
                    <button
                      onClick={() => onAction(ord)}
                      className="btn btn-outline btn-sm"
                      style={{ padding: '4px 10px', fontSize: '0.78rem' }}
                    >
                      <MessageSquare size={13} /> Escrow Room
                    </button>
                  )}
                  {ord.actionType === 'confirm' && (
                    <button
                      onClick={() => onAction(ord)}
                      className="btn btn-primary btn-sm"
                      style={{ padding: '4px 10px', fontSize: '0.78rem' }}
                    >
                      <Check size={13} /> Confirm Receipt
                    </button>
                  )}
                  {ord.actionType === 'invoice' && (
                    <button
                      onClick={() => onAction(ord)}
                      className="btn btn-outline btn-sm"
                      style={{ padding: '4px 10px', fontSize: '0.78rem' }}
                    >
                      <FileText size={13} /> Invoice
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
