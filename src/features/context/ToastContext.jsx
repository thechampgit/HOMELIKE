import React, { createContext, useContext, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';

const ToastContext = createContext(null);

export const useToast = () => {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return context;
};

export const ToastProvider = ({ children }) => {
  const [toasts, setToasts] = useState([]);

  const showToast = useCallback((message, type = 'success') => {
    const id = Date.now() + Math.random().toString(36).substr(2, 9);
    setToasts((prev) => [...prev, { id, message, type }]);
    
    // Auto remove after 3.5 seconds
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
      
      {/* Toast Portal Container */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3 max-w-sm w-full pointer-events-none px-4 sm:px-0">
        <AnimatePresence>
          {toasts.map((t) => {
            let icon = <CheckCircle2 className="w-5 h-5 text-theme-sage shrink-0" />;
            let borderColor = 'border-theme-sage';
            let stampText = 'APPROVED';

            if (typeToStyles(t.type) === 'error') {
              icon = <AlertCircle className="w-5 h-5 text-theme-terracotta shrink-0" />;
              borderColor = 'border-theme-terracotta';
              stampText = 'WARNING';
            } else if (typeToStyles(t.type) === 'info') {
              icon = <Info className="w-5 h-5 text-theme-mustard shrink-0" />;
              borderColor = 'border-theme-mustard';
              stampText = 'LOGGED';
            }

            return (
              <motion.div
                key={t.id}
                initial={{ opacity: 0, y: 30, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8, transition: { duration: 0.2 } }}
                className={`pointer-events-auto bg-[#faf6eb] dark:bg-[#1c2027] border-2 ${borderColor} p-4 rounded shadow-xl flex items-start gap-3 relative overflow-hidden`}
              >
                <div className="absolute inset-0 bg-radial-gradient(var(--color-theme-ink) 0.8px, transparent 0.8px) bg-[size:16px_16px] opacity-5 pointer-events-none" />
                
                {icon}
                
                <div className="flex-1 text-left space-y-1 pr-6 font-serif">
                  <span className={`text-[8px] font-bold uppercase tracking-wider ${
                    t.type === 'error' ? 'text-theme-terracotta' : t.type === 'info' ? 'text-theme-mustard' : 'text-theme-sage'
                  }`}>
                    {stampText} HANDSHAKE
                  </span>
                  <p className="text-xs text-theme-ink dark:text-[#ede3cd] font-sans font-semibold leading-relaxed">
                    {t.message}
                  </p>
                </div>

                <button
                  onClick={() => removeToast(t.id)}
                  className="absolute top-2 right-2 text-theme-ink-light dark:text-[#ede3cd]/70 hover:text-theme-terracotta cursor-pointer transition-colors"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
};

function typeToStyles(type) {
  if (type === 'error' || type === 'warning') return 'error';
  if (type === 'info') return 'info';
  return 'success';
}
