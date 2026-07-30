import { create } from "zustand";
import { persist } from "zustand/middleware";
import { MenuConfig } from "@/types/menu";

interface MenuState {
  menus: MenuConfig[] | null;
  /** true setelah Zustand persist middleware selesai hydrate dari localStorage */
  _hasHydrated: boolean;
  setMenus: (menus: MenuConfig[]) => void;
  clearMenus: () => void;
  setHasHydrated: (value: boolean) => void;
}

/**
 * Store untuk konfigurasi menu bottom navigation.
 *
 * Di-persist ke localStorage sehingga setelah hard refresh,
 * menu langsung tersedia tanpa loading state (tidak ada flash/ngedip).
 *
 * Flow:
 * - Login  → AuthProvider fetch Firestore → setMenus()
 * - Refresh → persist middleware hydrate dari localStorage → _hasHydrated = true
 * - Logout → clearMenus()
 */
export const useMenuStore = create<MenuState>()(
  persist(
    (set) => ({
      menus: null,
      _hasHydrated: false,

      setMenus: (menus: MenuConfig[]) => set({ menus }),

      clearMenus: () => set({ menus: null }),

      setHasHydrated: (value: boolean) => set({ _hasHydrated: value }),
    }),
    {
      name: "menu-config-storage",
      onRehydrateStorage: () => (state) => {
        // Dipanggil setelah persist middleware selesai baca dari localStorage
        state?.setHasHydrated(true);
      },
    }
  )
);
