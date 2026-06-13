import React, { createContext, useContext, useState, useCallback } from 'react';
import styles from './Toast.module.css';

const ToastContext = createContext(null);

export function useToast() {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return context;
}

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const showToast = useCallback((message, type = 'success') => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev, { id, message, type }]);

    // Auto remove after 3.5s
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3500);
  }, []);

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      <div className={styles.toastContainer}>
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={`${styles.toast} ${
              toast.type === 'success' ? styles.success :
              toast.type === 'info' ? styles.info :
              toast.type === 'warning' ? styles.warning : styles.error
            }`}
            onClick={() => removeToast(toast.id)}
          >
            <span className={styles.icon}>
              {toast.type === 'success' ? '✓' :
               toast.type === 'info' ? 'ℹ' :
               toast.type === 'warning' ? '⚠' : '❌'}
            </span>
            <p className={styles.message}>{toast.message}</p>
            <button className={styles.closeBtn} aria-label="Close toast" onClick={(e) => { e.stopPropagation(); removeToast(toast.id); }}>×</button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}
