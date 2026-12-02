import React from 'react';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';
import { useMarketplace } from '../../context/MarketplaceContext';

export const ToastContainer = () => {
  const { toasts, removeToast } = useMarketplace();

  if (!toasts || toasts.length === 0) return null;

  return (
    <div
      style={{
        position: 'fixed',
        bottom: '24px',
        right: '24px',
        zIndex: 9999,
        display: 'flex',
        flexDirection: 'column',
        gap: '10px',
        maxWidth: '440px',
        width: 'calc(100% - 48px)'
      }}
    >
      {toasts.map((t) => {
        const isSuccess = t.type === 'success';
        const isError = t.type === 'error';
        const borderColor = isSuccess ? 'rgba(101, 242, 181, 0.4)' : isError ? 'rgba(255, 0, 85, 0.4)' : 'rgba(0, 240, 255, 0.4)';
        const glowColor = isSuccess ? 'rgba(101, 242, 181, 0.2)' : isError ? 'rgba(255, 0, 85, 0.2)' : 'rgba(0, 240, 255, 0.2)';

        return (
          <div
            key={t.id}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '12px',
              background: '#0e1322',
              border: `1px solid ${borderColor}`,
              borderRadius: '12px',
              padding: '14px 18px',
              boxShadow: `0 10px 30px rgba(0,0,0,0.8), 0 0 20px ${glowColor}`,
              color: '#fff',
              fontSize: '0.9rem',
              fontWeight: 500,
              animation: 'fadeIn 0.25s ease'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              {isSuccess && <CheckCircle2 size={18} color="var(--neon-emerald)" />}
              {isError && <AlertCircle size={18} color="var(--neon-red)" />}
              {!isSuccess && !isError && <Info size={18} color="var(--neon-cyan)" />}
              <span style={{ lineHeight: 1.4 }}>{t.message}</span>
            </div>
            <button
              onClick={() => removeToast && removeToast(t.id)}
              style={{ background: 'none', border: 'none', color: 'var(--text-dim)', cursor: 'pointer', display: 'flex', alignItems: 'center' }}
            >
              <X size={15} />
            </button>
          </div>
        );
      })}
    </div>
  );
};

export const Toast = ToastContainer;
export default ToastContainer;
