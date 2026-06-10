import { createContext, useContext, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, AlertCircle, X, Info } from 'lucide-react';

const ToastContext = createContext();

export const useToast = () => useContext(ToastContext);

const icons = {
  success: { icon: CheckCircle2, bg: 'bg-emerald-50 dark:bg-emerald-950/40', border: 'border-emerald-200 dark:border-emerald-900', text: 'text-emerald-700 dark:text-emerald-300', iconColor: 'text-emerald-500 dark:text-emerald-400' },
  error: { icon: AlertCircle, bg: 'bg-red-50 dark:bg-red-950/40', border: 'border-red-200 dark:border-red-900', text: 'text-red-700 dark:text-red-300', iconColor: 'text-red-500 dark:text-red-400' },
  info: { icon: Info, bg: 'bg-blue-50 dark:bg-blue-950/40', border: 'border-blue-200 dark:border-blue-900', text: 'text-blue-700 dark:text-blue-300', iconColor: 'text-blue-500 dark:text-blue-400' },
};

const Toast = ({ id, message, type, onClose }) => {
  const s = icons[type] || icons.info;
  const Icon = s.icon;
  return (
    <motion.div
      initial={{ opacity: 0, y: -16, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -8, scale: 0.96 }}
      transition={{ duration: 0.25, ease: 'easeOut' }}
      className={`flex items-start gap-3 p-4 rounded-2xl border shadow-lg shadow-slate-900/5 backdrop-blur-xl ${s.bg} ${s.border} min-w-[320px] max-w-[420px]`}
    >
      <Icon size={18} className={`shrink-0 mt-0.5 ${s.iconColor}`} />
      <p className={`text-sm font-medium leading-snug flex-1 ${s.text}`}>{message}</p>
      <button onClick={() => onClose(id)} className="shrink-0 p-0.5 rounded-lg hover:bg-black/5 dark:hover:bg-white/5 transition-colors opacity-60 hover:opacity-100">
        <X size={14} className={s.text} />
      </button>
    </motion.div>
  );
};

export const ToastProvider = ({ children }) => {
  const [toasts, setToasts] = useState([]);

  const addToast = useCallback((message, type = 'info', duration = 4000) => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => setToasts((prev) => prev.filter((t) => t.id !== id)), duration);
  }, []);

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  return (
    <ToastContext.Provider value={{ addToast }}>
      {children}
      <div className="fixed top-24 right-4 md:right-8 z-[100] flex flex-col gap-3 pointer-events-none">
        <AnimatePresence>
          {toasts.map((t) => (
            <div key={t.id} className="pointer-events-auto">
              <Toast {...t} onClose={removeToast} />
            </div>
          ))}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
};
