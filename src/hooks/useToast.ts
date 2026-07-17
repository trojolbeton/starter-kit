import { useUiStore } from "@/store/uiStore";

type ToastType = "success" | "error" | "info" | "warning";

/**
 * Hook wrapper untuk memunculkan toast notification.
 * Menggunakan uiStore sebagai sumber kebenaran.
 */
export const useToast = () => {
  const { showToast } = useUiStore();

  return {
    toast: showToast,
    success: (message: string) => showToast(message, "success"),
    error: (message: string) => showToast(message, "error"),
    info: (message: string) => showToast(message, "info"),
    warning: (message: string) => showToast(message, "warning"),
  };
};

export type { ToastType };
