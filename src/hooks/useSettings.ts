import { useUiStore } from "@/store/uiStore";

type Theme = "light" | "dark";
type Language = "id" | "en";

/**
 * Hook untuk membaca dan mengubah preferensi theme dan bahasa.
 * State dipersist ke localStorage via uiStore.
 */
export const useSettings = () => {
  const { theme, language, setTheme, setLanguage } = useUiStore();

  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  const isDark = theme === "dark";

  return {
    theme,
    isDark,
    language,
    setTheme,
    setLanguage,
    toggleTheme,
  };
};

export type { Theme, Language };
