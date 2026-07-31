import { useMenuStore } from "@/store/menuStore";
import { MenuConfig } from "@/types/menu";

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
 * Sinkronisasi cache menu dengan data terbaru.
 * Dipanggil setelah admin add/delete/save agar BottomNavigation dan seluruh
 * client app langsung reflect perubahan tanpa logout atau refetch Firestore
 * (menghindari race condition eventual consistency).
 */
export function syncMenuCache(menus: MenuConfig[]) {
  useMenuStore.getState().setMenus([...menus].sort((a, b) => a.order - b.order));
}

/**
 * @deprecated Gunakan syncMenuCache() sebagai gantinya.
 * Dibiarkan agar tidak ada TypeScript error pada pemanggil lama.
 */
export async function invalidateMenuCache() {
  // no-op — caller sudah beralih ke syncMenuCache
}
