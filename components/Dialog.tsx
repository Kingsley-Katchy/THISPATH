import React from "react";

interface ConfirmDialogProps {
  isOpen: boolean;
  title: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
  onConfirm: () => void;
  onCancel: () => void;
  isDangerous?: boolean;
}

export function ConfirmDialog({
  isOpen,
  title,
  message,
  confirmText = "Confirm",
  cancelText = "Cancel",
  onConfirm,
  onCancel,
  isDangerous = false,
}: ConfirmDialogProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-gradient-to-br from-gray-900 to-black border border-primary/30 rounded-2xl p-8 max-w-md w-full mx-4">
        <h2 className="text-2xl font-bold text-white mb-4">{title}</h2>
        <p className="text-white/70 mb-8">{message}</p>

        <div className="flex gap-4">
          <button
            onClick={onCancel}
            className="flex-1 px-4 py-3 bg-gray-500/20 text-white font-semibold rounded-lg hover:bg-gray-500/30 transition"
          >
            {cancelText}
          </button>
          <button
            onClick={onConfirm}
            className={`flex-1 px-4 py-3 font-semibold rounded-lg transition ${
              isDangerous
                ? "bg-red-600 text-white hover:bg-red-700"
                : "bg-primary text-black hover:bg-primary/90"
            }`}
          >
            {confirmText}
          </button>
        </div>
      </div>
    </div>
  );
}

interface FormErrorProps {
  error: string | null;
}

export function FormError({ error }: FormErrorProps) {
  if (!error) return null;

  return (
    <div className="p-3 bg-red-500/20 border border-red-500/30 rounded-lg flex items-center gap-2 text-red-400 text-sm">
      <span>✕</span>
      <span>{error}</span>
    </div>
  );
}

interface FieldErrorProps {
  error?: string;
}

export function FieldError({ error }: FieldErrorProps) {
  if (!error) return null;

  return <p className="text-red-400 text-xs mt-1">{error}</p>;
}

interface ValidationErrorsProps {
  errors: Record<string, string>;
}

export function ValidationErrors({ errors }: ValidationErrorsProps) {
  const errorList = Object.values(errors).filter((e) => e);

  if (errorList.length === 0) return null;

  return (
    <div className="p-4 bg-red-500/20 border border-red-500/30 rounded-lg space-y-2">
      <div className="flex items-center gap-2 text-red-400 font-semibold">
        <span>✕</span>
        <span>Please fix the following errors:</span>
      </div>
      <ul className="list-disc list-inside text-red-300 text-sm space-y-1">
        {errorList.map((error, index) => (
          <li key={index}>{error}</li>
        ))}
      </ul>
    </div>
  );
}
