import { create } from "zustand";
import { persist } from "zustand/middleware";

type Theme = "light" | "dark";
type Language = "id" | "en";

interface AppState {
  theme: Theme;
  language: Language;
  setTheme: (theme: Theme) => void;
  setLanguage: (language: Language) => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      theme: "light",
      language: "id",

      setTheme: (theme: Theme) => set({ theme }),

      setLanguage: (language: Language) => set({ language }),
    }),
    {
      name: "app-storage",
    }
  )
);
