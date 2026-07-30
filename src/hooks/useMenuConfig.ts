"use client";

import { useEffect, useState } from "react";
import { menuService } from "@/services/menuService";
import { MenuConfig } from "@/types/menu";

/**
 * Hook untuk membaca konfigurasi menu dari Firestore di client app.
 * Digunakan oleh BottomNavigation untuk menentukan menu mana yang tampil
 * dan dalam urutan berapa.
 *
 * Jika gagal memuat (misal: belum ada koneksi / Firestore error),
 * hook ini return `null` sehingga BottomNavigation tetap menggunakan
 * menu default hardcoded.
 */
export function useMenuConfig() {
  const [menus, setMenus] = useState<MenuConfig[] | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    const load = async () => {
      try {
        const data = await menuService.getMenus();
        if (!cancelled) {
          setMenus(data);
        }
      } catch {
        // Fallback ke menu default — tidak perlu error message ke user
        if (!cancelled) {
          setMenus(null);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    load();

    return () => {
      cancelled = true;
    };
  }, []);

  return { menus, loading };
}
