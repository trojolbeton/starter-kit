"use client";

import { useEffect } from "react";
import { useUiStore } from "@/store/uiStore";
import { themeService, DEFAULT_PRIMARY_COLOR } from "@/services/themeService";
import { generateShades, applyThemeShades } from "@/utils/colorShades";

/**
 * ThemeProvider menerapkan:
 * 1. Class "dark" ke <html> berdasarkan state theme dari uiStore.
 * 2. CSS variables warna primary dari konfigurasi tema di Firestore.
 *    Fallback ke warna default jika Firestore belum ada konfigurasi.
 */
export const ThemeProvider = ({ children }: { children: React.ReactNode }) => {
  const theme = useUiStore((state) => state.theme);

  // Terapkan dark mode class ke <html>
  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [theme]);

  // Load dan terapkan warna tema dari Firestore saat app pertama kali dimuat
  useEffect(() => {
    const loadTheme = async () => {
      try {
        const config = await themeService.getTheme();
        const primaryColor = config?.primaryColor ?? DEFAULT_PRIMARY_COLOR;
        const shades = generateShades(primaryColor);
        applyThemeShades(shades);
      } catch {
        // Gagal load tema — biarkan CSS variables default dari globals.css tetap berlaku
      }
    };

    loadTheme();
  }, []);

  return <>{children}</>;
};
