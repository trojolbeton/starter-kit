"use client";

import { useEffect } from "react";
import { useAdminUiStore } from "@/store/adminUiStore";

/**
 * Menerapkan class "dark" ke <html> berdasarkan preferensi tema admin panel.
 * Menggunakan adminUiStore (key "admin-preferences") — independen dari
 * ThemeProvider milik client app (key "ui-preferences").
 *
 * Dipasang di (admin)/layout.tsx, bukan root layout.
 */
export const AdminThemeProvider = ({ children }: { children: React.ReactNode }) => {
  const theme = useAdminUiStore((state) => state.theme);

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
