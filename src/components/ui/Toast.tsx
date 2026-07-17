"use client";

import { useEffect } from "react";
import { cn } from "@/utils/cn";
import { useUiStore } from "@/store/uiStore";

type ToastType = "success" | "error" | "info" | "warning";

interface ToastItemProps {
  id: string;
  message: string;
  type: ToastType;
  onRemove: (id: string) => void;
}

const typeStyles: Record<ToastType, string> = {
  success: "bg-green-600 text-white",
  error: "bg-red-600 text-white",
  info: "bg-blue-600 text-white",
  warning: "bg-yellow-500 text-white",
};

const typeIcons: Record<ToastType, string> = {
  success: "✓",
  error: "✕",
  info: "ℹ",
  warning: "⚠",
};

const ToastItem = ({ id, message, type, onRemove }: ToastItemProps) => {
  useEffect(() => {
    return () => {};
  }, []);

  return (
    <div
      role="alert"
      aria-live="assertive"
      className={cn(
        "flex items-center gap-3 rounded-xl px-4 py-3 shadow-lg text-sm font-medium",
        "animate-in slide-in-from-bottom-2 fade-in duration-200",
        typeStyles[type]
      )}
    >
      <span aria-hidden="true" className="text-base leading-none">
        {typeIcons[type]}
      </span>
      <span className="flex-1">{message}</span>
      <button
        onClick={() => onRemove(id)}
        aria-label="Tutup notifikasi"
        className="ml-1 opacity-80 hover:opacity-100 transition-opacity"
      >
        ✕
      </button>
    </div>
  );
};

export const ToastContainer = () => {
  const { toasts, removeToast } = useUiStore();

  if (toasts.length === 0) return null;

  return (
    <div
      aria-label="Notifikasi"
      className="fixed bottom-20 left-1/2 z-50 w-full max-w-[430px] -translate-x-1/2 px-4 flex flex-col gap-2 pointer-events-none"
    >
      {toasts.map((toast) => (
        <div key={toast.id} className="pointer-events-auto">
          <ToastItem
            id={toast.id}
            message={toast.message}
            type={toast.type}
            onRemove={removeToast}
          />
        </div>
      ))}
    </div>
  );
};
