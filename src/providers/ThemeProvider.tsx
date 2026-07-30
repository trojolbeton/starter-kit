"use client";

import { useEffect, useRef, useState } from "react";
import { useUiStore } from "@/store/uiStore";
import { useThemeStore } from "@/store/themeStore";
import { themeService, DEFAULT_PRIMARY_COLOR, DEFAULT_FONT_COLOR } from "@/services/themeService";
import { generalService } from "@/services/generalService";

const THEME_STORAGE_KEY = "theme-color-storage";

/**
 * ThemeProvider menerapkan:
 * 1. Class "dark" ke <html> berdasarkan state theme dari uiStore.
 * 2. Warna tema dengan strategi:
 *    - Kunjungan pertama (localStorage kosong): tahan render, fetch Firestore dulu,
 *      simpan ke store (cache ke localStorage), baru tampilkan UI.
 *    - Kunjungan berikutnya (localStorage sudah ada): inline script di <head> sudah
 *      apply CSS variables sebelum paint pertama, render langsung, sync Firestore di background.
 * 3. Document title dan favicon dari konfigurasi general di Firestore.
 *
 * Catatan: useState lazy initializer berjalan di server (SSR) sehingga window tidak tersedia.
 * Untuk itu, pengecekan localStorage dilakukan di useEffect (client-only).
 */
export const ThemeProvider = ({ children }: { children: React.ReactNode }) => {
  const theme = useUiStore((state) => state.theme);
  const { setThemeColors } = useThemeStore();

  // Mulai dengan false — akan diupdate segera setelah mount (client-side)
  const [themeReady, setThemeReady] = useState(false);
  // Ref untuk pastikan init hanya berjalan sekali
  const initialized = useRef(false);

  // Terapkan dark mode class ke <html>
  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [theme]);

  // Inisialisasi tema — dijalankan sekali setelah mount (client-side)
  useEffect(() => {
    if (initialized.current) return;
    initialized.current = true;

    const hasCache = !!localStorage.getItem(THEME_STORAGE_KEY);

    if (hasCache) {
      // localStorage sudah ada → inline script di <head> sudah apply CSS
      // Langsung render, sync Firestore di background (pakai getTheme yang butuh auth)
      const markReadyAndSync = async () => {
        setThemeReady(true);
        try {
          const config = await themeService.getTheme();
          const primaryColor = config?.primaryColor ?? DEFAULT_PRIMARY_COLOR;
          const fontColor = config?.fontColor ?? DEFAULT_FONT_COLOR;
          setThemeColors(primaryColor, fontColor);
        } catch {
          // Biarkan warna dari localStorage tetap berlaku
        }
      };
      markReadyAndSync();
    } else {
      // Kunjungan pertama: tahan render, fetch via REST API (tanpa auth) dulu
      // getThemePublic tidak butuh user login, sehingga berhasil meski Firestore rules require auth
      themeService.getThemePublic().then((config) => {
        const primaryColor = config?.primaryColor ?? DEFAULT_PRIMARY_COLOR;
        const fontColor = config?.fontColor ?? DEFAULT_FONT_COLOR;
        setThemeColors(primaryColor, fontColor);
      }).catch(() => {
        // Gagal fetch — pakai default agar UI tetap muncul
        setThemeColors(DEFAULT_PRIMARY_COLOR, DEFAULT_FONT_COLOR);
      }).finally(() => {
        setThemeReady(true);
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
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

  // Tahan render UI sampai tema siap
  if (!themeReady) return null;

  return <>{children}</>;
};
