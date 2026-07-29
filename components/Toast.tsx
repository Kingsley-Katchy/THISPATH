import React from "react";
import { AlertType } from "./Alert";

interface ToastProps {
  id: string;
  type: AlertType;
  message: string;
  onClose: () => void;
}

const toastStyles = {
  success: {
    bg: "bg-green-600",
    icon: "✓",
  },
  error: {
    bg: "bg-red-600",
    icon: "✕",
  },
  warning: {
    bg: "bg-yellow-600",
    icon: "⚠",
  },
  info: {
    bg: "bg-blue-600",
    icon: "ℹ",
  },
};

export function Toast({ type, message, onClose, id }: ToastProps) {
  React.useEffect(() => {
    const timer = setTimeout(onClose, 3000);
    return () => clearTimeout(timer);
  }, [onClose]);

  const style = toastStyles[type];

  return (
    <div
      className={`${style.bg} text-white px-6 py-4 rounded-lg shadow-lg flex items-center gap-3 animate-slide-up`}
      role="alert"
    >
      <span className="text-xl">{style.icon}</span>
      <span className="font-semibold">{message}</span>
      <button
        onClick={onClose}
        className="ml-auto text-white/70 hover:text-white transition"
      >
        ✕
      </button>
    </div>
  );
}

interface ToastContextType {
  toasts: Array<{
    id: string;
    type: AlertType;
    message: string;
  }>;
  addToast: (type: AlertType, message: string) => string;
  removeToast: (id: string) => void;
  success: (message: string) => string;
  error: (message: string) => string;
  warning: (message: string) => string;
  info: (message: string) => string;
}

const ToastContext = React.createContext<ToastContextType | undefined>(undefined);

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = React.useState<
    Array<{
      id: string;
      type: AlertType;
      message: string;
    }>
  >([]);

  const addToast = (type: AlertType, message: string) => {
    const id = Math.random().toString(36).substr(2, 9);
    setToasts((prev) => [...prev, { id, type, message }]);
    return id;
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id));
  };

  const success = (message: string) => addToast("success", message);
  const error = (message: string) => addToast("error", message);
  const warning = (message: string) => addToast("warning", message);
  const info = (message: string) => addToast("info", message);

  return (
    <ToastContext.Provider
      value={{ toasts, addToast, removeToast, success, error, warning, info }}
    >
      {children}
      <ToastContainer toasts={toasts} onRemove={removeToast} />
    </ToastContext.Provider>
  );
}

export function ToastContainer() {
  const context = React.useContext(ToastContext);
  if (!context) return null;

  const { toasts, removeToast } = context;

  if (toasts.length === 0) return null;

  return (
    <div className="fixed top-6 right-6 z-50 space-y-3 pointer-events-none">
      {toasts.map((toast) => (
        <div key={toast.id} className="pointer-events-auto">
          <Toast
            id={toast.id}
            type={toast.type}
            message={toast.message}
            onClose={() => removeToast(toast.id)}
          />
        </div>
      ))}
    </div>
  );
}

// Hook for managing toasts
export function useToasts() {
  const context = React.useContext(ToastContext);
  if (!context) {
    throw new Error("useToasts must be used within ToastProvider");
  }
  return {
    toasts: context.toasts,
    addToast: context.addToast,
    removeToast: context.removeToast,
    success: context.success,
    error: context.error,
    warning: context.warning,
    info: context.info,
  };
}
