import React from 'react';
import { X, CheckCircle, AlertCircle, Info } from 'lucide-react';
import { useToast } from '../context/ToastContext';

const Toast = () => {
  const { toasts, removeToast } = useToast();

  if (toasts.length === 0) return null;

  return (
    <div style={styles.container}>
      {toasts.map((toast) => (
        <div 
          key={toast.id} 
          style={{
            ...styles.toast,
            ...styles[toast.type]
          }}
          className="animate-scale"
        >
          <span style={styles.iconContainer}>
            {toast.type === 'success' && <CheckCircle size={18} color="#10b981" />}
            {toast.type === 'error' && <AlertCircle size={18} color="#ef4444" />}
            {toast.type === 'info' && <Info size={18} color="#06b6d4" />}
          </span>
          <p style={styles.message}>{toast.message}</p>
          <button 
            onClick={() => removeToast(toast.id)} 
            style={styles.closeBtn}
          >
            <X size={14} />
          </button>
        </div>
      ))}
    </div>
  );
};

const styles = {
  container: {
    position: 'fixed',
    bottom: '24px',
    right: '24px',
    zIndex: 9999,
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
    maxWidth: '380px',
    width: 'calc(100vw - 48px)',
  },
  toast: {
    display: 'flex',
    alignItems: 'center',
    padding: '12px 16px',
    borderRadius: '12px',
    background: 'rgba(17, 24, 45, 0.85)',
    border: '1px solid rgba(255, 255, 255, 0.08)',
    boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.5)',
    backdropFilter: 'blur(12px)',
    WebkitBackdropFilter: 'blur(12px)',
    color: '#fff',
    transition: 'all 0.3s ease',
  },
  success: {
    borderLeft: '4px solid #10b981',
  },
  error: {
    borderLeft: '4px solid #ef4444',
  },
  info: {
    borderLeft: '4px solid #06b6d4',
  },
  iconContainer: {
    display: 'flex',
    alignItems: 'center',
    marginRight: '12px',
  },
  message: {
    flexGrow: 1,
    fontSize: '0.88rem',
    fontWeight: 500,
    marginRight: '12px',
    lineHeight: '1.4',
  },
  closeBtn: {
    background: 'none',
    border: 'none',
    color: '#9ca3af',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    padding: '4px',
    borderRadius: '6px',
    transition: 'background 0.2s',
    outline: 'none',
  }
};

export default Toast;
