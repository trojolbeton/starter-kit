import { useMenuStore } from "@/store/menuStore";

/**
 * Hook untuk membaca konfigurasi menu bottom navigation.
 *
 * Data menu di-fetch oleh AuthProvider saat login dan disimpan ke menuStore
 * yang di-persist ke localStorage via Zustand middleware.
 *
 * Setelah hard refresh, Zustand persist middleware restore menus dari localStorage
 * secara synchronous saat store init, jadi tidak ada loading state dan tidak ada flash.
 *
 * @returns {menus, loading} — loading selalu false karena data dari store (sync)
 */
export function useMenuConfig() {
  const menus = useMenuStore((state) => state.menus);

  // loading selalu false karena:
  // - Jika sudah pernah login → menus tersedia dari persist localStorage (sync)
  // - Jika belum pernah login → menus null, AuthProvider sedang fetch, komponen render dengan null
  const loading = false;

  return { menus, loading };
}

/**
 * Invalidasi cache menu — dipanggil saat admin menyimpan perubahan menu.
 * Langsung update store dengan data terbaru dari Firestore.
 */
export async function invalidateMenuCache() {
  const { menuService } = await import("@/services/menuService");
  try {
    const menus = await menuService.getMenus();
    useMenuStore.getState().setMenus(menus);
  } catch {
    // fallback: clear agar AuthProvider fetch ulang saat next visit
    useMenuStore.getState().clearMenus();
  }
}
