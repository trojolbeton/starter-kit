import { create } from "zustand";
import { persist } from "zustand/middleware";
import { generateShades, applyThemeShades, applyFontColor } from "@/utils/colorShades";

export const DEFAULT_PRIMARY_COLOR = "#2563eb";
export const DEFAULT_FONT_COLOR = "#111827";

interface ThemeColorState {
  primaryColor: string;
  fontColor: string;
  setThemeColors: (primaryColor: string, fontColor: string) => void;
  clearThemeColors: () => void;
}

/**
 * Store untuk konfigurasi warna tema aplikasi.
 *
 * Di-persist ke localStorage sehingga setelah hard refresh,
 * warna tema langsung diapply sebelum fetch Firestore selesai — tidak ada flash.
 *
 * Flow:
 * - Pertama kali buka → themeStore kosong → ThemeProvider fetch Firestore → setThemeColors() → cache
 * - Refresh → persist middleware hydrate dari localStorage → onRehydrateStorage apply CSS variables langsung
 * - Admin ubah warna → save ke Firestore + setThemeColors() → perubahan langsung berlaku
 */
export const useThemeStore = create<ThemeColorState>()(
  persist(
    (set) => ({
      primaryColor: DEFAULT_PRIMARY_COLOR,
      fontColor: DEFAULT_FONT_COLOR,

      setThemeColors: (primaryColor: string, fontColor: string) => {
        set({ primaryColor, fontColor });
        // Apply ke DOM langsung saat store diupdate
        const shades = generateShades(primaryColor);
        applyThemeShades(shades);
        applyFontColor(fontColor);
      },

      clearThemeColors: () =>
        set({ primaryColor: DEFAULT_PRIMARY_COLOR, fontColor: DEFAULT_FONT_COLOR }),
    }),
    {
      name: "theme-color-storage",
      onRehydrateStorage: () => (state) => {
        // Dipanggil setelah persist middleware selesai restore dari localStorage.
        // Apply CSS variables langsung agar warna tersedia sebelum render pertama.
        if (state) {
          const shades = generateShades(state.primaryColor);
          applyThemeShades(shades);
          applyFontColor(state.fontColor);
        }
      },
    }
  )
);
