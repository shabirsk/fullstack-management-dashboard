import { createContext, useContext } from 'react';
import toast from 'react-hot-toast';

const ToastContext = createContext();

export const useToast = () => useContext(ToastContext);

export function ToastProvider({ children }) {
  const success = (msg) => toast.success(msg, { duration: 3000 });
  const error = (msg) => toast.error(msg, { duration: 4000 });
  const loading = (msg) => toast.loading(msg);

  return (
    <ToastContext.Provider value={{ success, error, loading }}>
      {children}
    </ToastContext.Provider>
  );
}
