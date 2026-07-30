"use client";

import { useEffect } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "@/firebase/config";
import { userService } from "@/services/userService";
import { menuService } from "@/services/menuService";
import { useAuthStore } from "@/store/authStore";
import { useMenuStore } from "@/store/menuStore";

/** ID tetap menu — sinkron dengan menuService */
const MENU_IDS = ["dashboard", "notification", "profile", "settings"];

/**
 * AuthProvider — single source of truth untuk Firebase Auth state.
 *
 * Flow menu:
 * - Login  → fetch menu dari Firestore → simpan ke menuStore (di-persist ke localStorage)
 * - Logout → clearMenus() dari menuStore
 *
 * Karena menuStore persist ke localStorage via Zustand persist middleware,
 * setelah hard refresh menu langsung tersedia secara synchronous — tidak ada flash.
 */
export function AuthProvider({ children }: { children: React.ReactNode }) {
  const { setUser, clearUser, setReady } = useAuthStore();
  const { menus, setMenus, clearMenus } = useMenuStore();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        // Baca dokumen user
        const firestoreUser = await userService
          .getById(firebaseUser.uid)
          .catch(() => null);
        if (firestoreUser) {
          setUser(firestoreUser);
        }

        // Fetch menu dari Firestore hanya jika belum ada di store (belum pernah login)
        // Setelah refresh, persist middleware sudah restore menus dari localStorage
        if (!menus) {
          try {
            const results = await Promise.all(
              MENU_IDS.map((id) => menuService.getMenu(id))
            );
            const data = results.filter(
              (m): m is NonNullable<typeof m> => m !== null
            );

            const fresh =
              data.length > 0 ? data : await menuService.getMenus();
            setMenus(fresh);
          } catch {
            // Gagal fetch menu — komponen akan fallback ke menu default
          }
        }
      } else {
        clearUser();
        clearMenus();
      }

      setReady();
    });

    return () => unsubscribe();
  }, [setUser, clearUser, setReady, menus, setMenus, clearMenus]);

  return <>{children}</>;
}
