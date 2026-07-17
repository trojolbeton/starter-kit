"use client";

import { useEffect } from "react";
import { useUiStore } from "@/store/uiStore";

/**
 * ThemeProvider menerapkan class "dark" ke elemen <html> berdasarkan
 * state theme dari uiStore. Harus dirender di dalam AuthProvider
 * agar store sudah ter-hydrate dari localStorage.
 */
export const ThemeProvider = ({ children }: { children: React.ReactNode }) => {
  const theme = useUiStore((state) => state.theme);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [theme]);

  return <>{children}</>;
};
