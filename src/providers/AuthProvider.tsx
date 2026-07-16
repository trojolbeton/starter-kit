"use client";

import { useEffect } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "@/firebase/config";
import { userService } from "@/services/userService";
import { useAuthStore } from "@/store/authStore";

/**
 * AuthProvider — single source of truth untuk Firebase Auth state.
 *
 * Alasan dibuat:
 * - Mencegah multiple onAuthStateChanged listener jika useAuth dipanggil di banyak komponen.
 * - Memisahkan business logic auth dari UI layer (sesuai arsitektur.md).
 * - Set isReady = true setelah listener pertama kali resolve, supaya layout
 *   bisa menampilkan loading state yang konsisten.
 */
export function AuthProvider({ children }: { children: React.ReactNode }) {
  const { setUser, clearUser, setReady } = useAuthStore();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        // Hanya baca dokumen — pembuatan dokumen dilakukan di register() / loginGoogle()
        const firestoreUser = await userService.getById(firebaseUser.uid).catch(() => null);
        if (firestoreUser) {
          setUser(firestoreUser);
        }
        // Jika dokumen belum ada (edge case: user baru dari Google sebelum doc dibuat),
        // state akan diupdate setelah loginGoogle() selesai via setUser di useAuth.
      } else {
        clearUser();
      }
      // Tandai bahwa cek auth sudah selesai (baik ada user maupun tidak)
      setReady();
    });

    return () => unsubscribe();
  }, [setUser, clearUser, setReady]);

  return <>{children}</>;
}
