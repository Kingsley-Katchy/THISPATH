"use client";

import React from "react";

export type AlertType = "success" | "error" | "warning" | "info";

interface AlertProps {
  type: AlertType;
  message: string;
  onClose?: () => void;
  autoClose?: boolean;
  autoCloseDuration?: number;
}

const alertStyles = {
  success: {
    bg: "bg-green-500/20",
    border: "border-green-500/30",
    text: "text-green-400",
    icon: "✓",
  },
  error: {
    bg: "bg-red-500/20",
    border: "border-red-500/30",
    text: "text-red-400",
    icon: "✕",
  },
  warning: {
    bg: "bg-yellow-500/20",
    border: "border-yellow-500/30",
    text: "text-yellow-400",
    icon: "⚠",
  },
  info: {
    bg: "bg-blue-500/20",
    border: "border-blue-500/30",
    text: "text-blue-400",
    icon: "ℹ",
  },
};

export function Alert({
  type,
  message,
  onClose,
  autoClose = true,
  autoCloseDuration = 3000,
}: AlertProps) {
  React.useEffect(() => {
    if (autoClose && onClose) {
      const timer = setTimeout(onClose, autoCloseDuration);
      return () => clearTimeout(timer);
    }
  }, [autoClose, autoCloseDuration, onClose]);

  const style = alertStyles[type];

  return (
    <div
      className={`p-4 rounded-lg font-semibold flex items-center justify-between gap-4 ${style.bg} ${style.border} border`}
    >
      <div className={`flex items-center gap-3 ${style.text}`}>
        <span className="text-lg">{style.icon}</span>
        <span>{message}</span>
      </div>
      {onClose && (
        <button
          onClick={onClose}
          className={`flex-shrink-0 px-3 py-1 rounded hover:opacity-80 transition ${style.text}`}
        >
          ✕
        </button>
      )}
    </div>
  );
}

interface AlertsContainerProps {
  alerts: Array<{
    id: string;
    type: AlertType;
    message: string;
  }>;
  onRemove: (id: string) => void;
}

export function AlertsContainer({ alerts, onRemove }: AlertsContainerProps) {
  if (alerts.length === 0) return null;

  return (
    <div className="space-y-3">
      {alerts.map((alert) => (
        <Alert
          key={alert.id}
          type={alert.type}
          message={alert.message}
          onClose={() => onRemove(alert.id)}
          autoClose={true}
          autoCloseDuration={3000}
        />
      ))}
    </div>
  );
}

// Hook for managing alerts
export function useAlerts() {
  const [alerts, setAlerts] = React.useState<
    Array<{
      id: string;
      type: AlertType;
      message: string;
    }>
  >([]);

  const addAlert = (type: AlertType, message: string, duration = 3000) => {
    const id = Math.random().toString(36).substr(2, 9);
    setAlerts((prev) => [...prev, { id, type, message }]);

    setTimeout(() => {
      removeAlert(id);
    }, duration);

    return id;
  };

  const removeAlert = (id: string) => {
    setAlerts((prev) => prev.filter((alert) => alert.id !== id));
  };

  const success = (message: string) => addAlert("success", message);
  const error = (message: string) => addAlert("error", message);
  const warning = (message: string) => addAlert("warning", message);
  const info = (message: string) => addAlert("info", message);

  return {
    alerts,
    addAlert,
    removeAlert,
    success,
    error,
    warning,
    info,
  };
}
