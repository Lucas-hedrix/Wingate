import React, { createContext, useContext, useState, useCallback } from 'react';
import { X, CheckCircle, AlertCircle, Info } from 'lucide-react';

const ToastContext = createContext();

export const useToast = () => useContext(ToastContext);

export const ToastProvider = ({ children }) => {
  const [toasts, setToasts] = useState([]);

  const addToast = useCallback((message, type = 'info') => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message, type }]);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
      removeToast(id);
    }, 5000);
  }, []);

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter(toast => toast.id !== id));
  }, []);

  return (
    <ToastContext.Provider value={{ addToast }}>
      {children}
      <div style={{
        position: 'fixed',
        bottom: '24px',
        right: '24px',
        zIndex: 9999,
        display: 'flex',
        flexDirection: 'column',
        gap: '12px'
      }}>
        {toasts.map(toast => (
          <div
            key={toast.id}
            className="glass-panel animate-slide-up"
            style={{
              padding: '16px 20px',
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              minWidth: '300px',
              maxWidth: '400px',
              borderLeft: `4px solid ${
                toast.type === 'success' ? 'var(--color-green)' : 
                toast.type === 'error' ? '#ef4444' : 
                'var(--color-teal)'
              }`
            }}
          >
            {toast.type === 'success' && <CheckCircle color="var(--color-green)" size={24} />}
            {toast.type === 'error' && <AlertCircle color="#ef4444" size={24} />}
            {toast.type === 'info' && <Info color="var(--color-teal)" size={24} />}
            
            <span style={{ flex: 1, fontWeight: 500 }}>{toast.message}</span>
            
            <button 
              onClick={() => removeToast(toast.id)}
              style={{ background: 'transparent', color: 'var(--text-color)' }}
            >
              <X size={20} />
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
};
