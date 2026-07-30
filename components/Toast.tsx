"use client";

import React from "react";
import { AlertType } from "./Alert";
import Icon from "./Icon";

interface ToastProps {
  id: string;
  type: AlertType;
  message: string;
  onClose: () => void;
}

// Each variant pairs a colour with an icon so the meaning survives for anyone
// who can't distinguish the colours.
const toastStyles = {
  success: { bg: "bg-green-700", icon: "mdi:check-circle" },
  error: { bg: "bg-red-700", icon: "mdi:alert-circle" },
  warning: { bg: "bg-amber-600", icon: "mdi:alert" },
  info: { bg: "bg-blue-700", icon: "mdi:information" },
};

export function Toast({ type, message, onClose }: ToastProps) {
  React.useEffect(() => {
    const timer = setTimeout(onClose, 4000);
    return () => clearTimeout(timer);
  }, [onClose]);

  const style = toastStyles[type];

  return (
    <div
      className={`${style.bg} flex items-center gap-3 rounded-lg px-4 py-3 text-white shadow-lg animate-slide-up`}
      // Errors interrupt; everything else waits for a pause. Neither steals focus.
      role={type === "error" ? "alert" : "status"}
      aria-live={type === "error" ? "assertive" : "polite"}
    >
      <Icon icon={style.icon} width={22} height={22} />
      <span className="font-medium">{message}</span>
      <button
        type="button"
        onClick={onClose}
        aria-label="Dismiss notification"
        className="tap-target -mr-1 ml-auto flex items-center justify-center rounded text-white/70 transition hover:text-white"
      >
        <Icon icon="mdi:close" width={18} height={18} />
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
      <ToastContainer />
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
