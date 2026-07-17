import { create } from "zustand";
import { persist } from "zustand/middleware";
import { Language } from "@/constants/i18n";

type Theme = "light" | "dark";

interface AdminUiState {
  language: Language;
  theme: Theme;
  sidebarCollapsed: boolean;
  setLanguage: (language: Language) => void;
  setTheme: (theme: Theme) => void;
  setSidebarCollapsed: (collapsed: boolean) => void;
}

/**
 * Store preferensi UI khusus admin panel.
 * Disimpan ke localStorage dengan key "admin-preferences" — terpisah dari
 * preferensi client app ("ui-preferences") agar perubahan bahasa/tema di salah satu
 * tidak mempengaruhi yang lain.
 */
export const useAdminUiStore = create<AdminUiState>()(
  persist(
    (set) => ({
      language: "id",
      theme: "light",
      sidebarCollapsed: false,
      setLanguage: (language: Language) => set({ language }),
      setTheme: (theme: Theme) => set({ theme }),
      setSidebarCollapsed: (collapsed: boolean) => set({ sidebarCollapsed: collapsed }),
    }),
    {
      name: "admin-preferences",
      partialize: (state) => ({
        language: state.language,
        theme: state.theme,
        sidebarCollapsed: state.sidebarCollapsed,
      }),
    }
  )
);
