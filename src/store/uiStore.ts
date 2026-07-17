import { create } from "zustand";
import { persist } from "zustand/middleware";

type ToastType = "success" | "error" | "info" | "warning";
type Theme = "light" | "dark";
type Language = "id" | "en";

interface Toast {
  id: string;
  message: string;
  type: ToastType;
}

interface UiState {
  // Toast
  loading: boolean;
  toasts: Toast[];
  setLoading: (loading: boolean) => void;
  showToast: (message: string, type?: ToastType) => void;
  removeToast: (id: string) => void;

  // Preferences (persisted)
  theme: Theme;
  language: Language;
  setTheme: (theme: Theme) => void;
  setLanguage: (language: Language) => void;
}

export const useUiStore = create<UiState>()(
  persist(
    (set) => ({
      // Toast state
      loading: false,
      toasts: [],

      setLoading: (loading: boolean) => set({ loading }),

      showToast: (message: string, type: ToastType = "info") => {
        const id = Date.now().toString();
        set((state) => ({
          toasts: [...state.toasts, { id, message, type }],
        }));

        // Auto-remove toast setelah 4 detik
        setTimeout(() => {
          set((state) => ({
            toasts: state.toasts.filter((t) => t.id !== id),
          }));
        }, 4000);
      },

      removeToast: (id: string) =>
        set((state) => ({
          toasts: state.toasts.filter((t) => t.id !== id),
        })),

      // Preferences state
      theme: "light",
      language: "id",

      setTheme: (theme: Theme) => set({ theme }),
      setLanguage: (language: Language) => set({ language }),
    }),
    {
      name: "ui-preferences",
      // Hanya persist preferences, bukan toast/loading
      partialize: (state) => ({
        theme: state.theme,
        language: state.language,
      }),
    }
  )
);
