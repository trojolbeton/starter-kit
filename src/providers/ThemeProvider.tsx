"use client";

import { useEffect } from "react";
import { useUiStore } from "@/store/uiStore";
import { themeService, DEFAULT_PRIMARY_COLOR, DEFAULT_FONT_COLOR } from "@/services/themeService";
import { generalService } from "@/services/generalService";
import { generateShades, applyThemeShades, applyFontColor } from "@/utils/colorShades";

/**
 * ThemeProvider menerapkan:
 * 1. Class "dark" ke <html> berdasarkan state theme dari uiStore.
 * 2. CSS variables warna primary dari konfigurasi tema di Firestore.
 *    Fallback ke warna default jika Firestore belum ada konfigurasi.
 * 3. CSS variable --color-font dari konfigurasi tema di Firestore.
 *    Fallback ke #111827 jika belum ada konfigurasi.
 * 4. Document title dan favicon dari konfigurasi general di Firestore.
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
        applyFontColor(config?.fontColor ?? DEFAULT_FONT_COLOR);
      } catch {
        // Gagal load tema — biarkan CSS variables default dari globals.css tetap berlaku
      }
    };

    loadTheme();
  }, []);

  // Load app name dan favicon dari Firestore saat app pertama kali dimuat
  useEffect(() => {
    const loadGeneral = async () => {
      try {
        const config = await generalService.getConfig();
        if (config?.appName) {
          document.title = config.appName;
        }
        if (config?.faviconDataUrl) {
          let link = document.querySelector<HTMLLinkElement>("link[rel~='icon']");
          if (!link) {
            link = document.createElement("link");
            link.rel = "icon";
            document.head.appendChild(link);
          }
          link.href = config.faviconDataUrl;
        }
      } catch {
        // Gagal load general config — biarkan default dari layout.tsx tetap berlaku
      }
    };

    loadGeneral();
  }, []);

  return <>{children}</>;
};
