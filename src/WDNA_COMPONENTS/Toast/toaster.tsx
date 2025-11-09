import { AlertColor } from '@mui/material';
import React, { createContext, ReactNode, use, useCallback } from 'react'
import Toast from './toast';

interface ToastOptions {
  title: string;
  description: string;
  variant?: AlertColor;
  destructive?: boolean;
  vertical?: 'top' | 'bottom';
  horizontal?: 'left' | 'center' | 'right';
  duration: number;
}
type ToastContextType = {
  toast: (options: ToastOptions) => void;
}
const ToastContext = createContext<ToastContextType | undefined>(undefined);
interface ToastState extends ToastOptions {
  id: string;
  open: boolean;
}

const ToastProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [toasts, setToasts] = React.useState<ToastState[]>([]);
  const removeToast = useCallback((id: string) => {
    setToasts((prevToasts) => prevToasts.filter((toast) => toast.id !== id));
  }, []);
  const toast = useCallback((options: ToastOptions) => {
    const id = Math.random().toString(36).substr(2, 9);
    const newToast: ToastState = {
      ...options,
      id,
      open: true,
      variant: options.variant || 'error',
      destructive: options.destructive || false,
      vertical: options.vertical,
      horizontal: options.horizontal,
    };
    setToasts((prevToasts) => [...prevToasts, newToast]);

    const duration = options.duration || 6000;
    const timeoutId = setTimeout(() => {
      removeToast(id);
    }, duration);
    return timeoutId;

  }, [removeToast]);

  const handleClose = useCallback((id: string) => {
    removeToast(id);
  }, [removeToast]);

  return (
    <ToastContext.Provider value={{ toast }}>
      {children}
      {toasts.map((toast) => (
        <Toast
          key={toast.id}
          open={toast.open}
          title={toast.title}
          description={toast.description}
          variant={toast.variant}
          destructive={toast.destructive}
          vertical={toast.vertical}
          horizontal={toast.horizontal}
          onClose={() => handleClose(toast.id)}
        />
      ))}
    </ToastContext.Provider>
  )
}




export { ToastContext, ToastProvider };