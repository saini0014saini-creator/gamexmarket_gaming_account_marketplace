import React from 'react';

export const LiveListingPreview = ({ formData, tagsList, priceNum }) => {
  return (
    <div className="glass-card" style={{ padding: '1.25rem', borderRadius: '16px' }}>
      <span style={{ fontSize: '0.75rem', color: 'var(--text-dim)', textTransform: 'uppercase', letterSpacing: '0.5px', display: 'block', marginBottom: '0.75rem', fontWeight: 700 }}>
        Live Marketplace Preview
      </span>

      <div style={{ borderRadius: '12px', overflow: 'hidden', background: '#0e1322', border: '1px solid var(--border-subtle)' }}>
        <div style={{ position: 'relative', height: '140px' }}>
          <img src={formData.images[0]} alt="Preview" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          <span className="badge badge-cyan" style={{ position: 'absolute', top: '8px', left: '8px' }}>
            {formData.game}
          </span>
          <span className="badge badge-purple" style={{ position: 'absolute', top: '8px', right: '8px' }}>
            LVL {formData.level || '0'}
          </span>
        </div>

        <div style={{ padding: '1rem' }}>
          <h4 style={{ fontSize: '0.95rem', color: '#fff', fontWeight: 700, lineHeight: 1.3, marginBottom: '6px' }}>
            {formData.title || 'Your Account Title Here'}
          </h4>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px', marginBottom: '10px' }}>
            {tagsList.slice(0, 2).map((t, i) => (
              <span key={i} style={{ fontSize: '0.7rem', background: 'rgba(255,255,255,0.05)', padding: '2px 6px', borderRadius: '4px', color: 'var(--text-muted)' }}>
                • {t}
              </span>
            ))}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: '8px', borderTop: '1px solid var(--border-subtle)' }}>
            <div>
              <span style={{ fontSize: '0.7rem', color: 'var(--text-dim)', display: 'block' }}>Asking Price</span>
              <span className="inr-price" style={{ fontSize: '1.25rem', color: 'var(--neon-cyan)', fontWeight: 800 }}>
                ₹{priceNum.toLocaleString('en-IN')}
              </span>
            </div>
            <span className="badge badge-emerald" style={{ fontSize: '0.7rem' }}>
              Escrow Verified
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
