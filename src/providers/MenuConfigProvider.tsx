"use client";

import { createContext, useContext } from "react";
import { useMenuStore } from "@/store/menuStore";
import { MenuConfig } from "@/types/menu";

// ─── Context ──────────────────────────────────────────────────────────────────

interface MenuConfigContextValue {
  menus: MenuConfig[] | null;
  /** true selama Zustand persist middleware belum selesai hydrate dari localStorage */
  loading: boolean;
}

const MenuConfigContext = createContext<MenuConfigContextValue>({
  menus: null,
  loading: true,
});

// ─── Provider ─────────────────────────────────────────────────────────────────

/**
 * Membaca menu dari menuStore (Zustand persist) dan share ke semua children via context.
 *
 * loading = true hanya selama Zustand persist belum selesai hydrate (< 1 frame biasanya).
 * Setelah hydration, loading = false dan menus tersedia dari localStorage tanpa flash.
 */
export function MenuConfigProvider({ children }: { children: React.ReactNode }) {
  const menus = useMenuStore((state) => state.menus);
  const hasHydrated = useMenuStore((state) => state._hasHydrated);

  return (
    <MenuConfigContext.Provider value={{ menus, loading: !hasHydrated }}>
      {children}
    </MenuConfigContext.Provider>
  );
}

// ─── Hook ─────────────────────────────────────────────────────────────────────

export function useMenuConfigContext(): MenuConfigContextValue {
  return useContext(MenuConfigContext);
}
