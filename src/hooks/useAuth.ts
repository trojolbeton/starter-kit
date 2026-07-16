"use client";

import {
  loginWithEmail,
  loginWithGoogle,
  logout,
  registerWithEmail,
  updateUserProfile,
} from "@/firebase/auth";
import { userService } from "@/services/userService";
import { useAuthStore } from "@/store/authStore";
import { getErrorMessage } from "@/utils/handleError";
import { LoginFormData, RegisterFormData } from "@/lib/validations";
import { User } from "@/types/user";

interface UseAuthReturn {
  user: User | null;
  isAuthenticated: boolean;
  isReady: boolean;
  login: (data: LoginFormData) => Promise<void>;
  loginGoogle: () => Promise<void>;
  register: (data: RegisterFormData) => Promise<void>;
  signOut: () => Promise<void>;
}

/**
 * useAuth — hook untuk aksi auth (login, register, logout).
 *
 * onAuthStateChanged sudah dipindah ke AuthProvider (src/providers/AuthProvider.tsx)
 * supaya hanya ada satu listener aktif di seluruh aplikasi.
 * Hook ini hanya membaca state dari Zustand store dan menyediakan fungsi aksi.
 */
export const useAuth = (): UseAuthReturn => {
  const { user, isAuthenticated, isReady, setUser } = useAuthStore();

  const login = async (data: LoginFormData): Promise<void> => {
    try {
      await loginWithEmail(data.email, data.password);
      // AuthProvider akan menangkap onAuthStateChanged dan update store
    } catch (error) {
      throw new Error(getErrorMessage(error));
    }
  };

  const loginGoogle = async (): Promise<void> => {
    try {
      const credential = await loginWithGoogle();
      const { user: firebaseUser } = credential;

      // Buat dokumen user di Firestore jika belum ada
      const existing = await userService.getById(firebaseUser.uid).catch(() => null);
      if (!existing) {
        await userService.create(firebaseUser.uid, {
          email: firebaseUser.email ?? "",
          displayName: firebaseUser.displayName ?? "",
          photoURL: firebaseUser.photoURL ?? null,
          role: "user",
        });
      }

      // Update store langsung supaya UI tidak perlu tunggu listener berikutnya
      const firestoreUser = await userService.getById(firebaseUser.uid).catch(() => null);
      if (firestoreUser) setUser(firestoreUser);
    } catch (error) {
      throw new Error(getErrorMessage(error));
    }
  };

  const register = async (data: RegisterFormData): Promise<void> => {
    try {
      const credential = await registerWithEmail(data.email, data.password);
      const { user: firebaseUser } = credential;

      // Set displayName di Firebase Auth agar konsisten dengan Firestore
      await updateUserProfile(firebaseUser, data.displayName);

      // Buat dokumen user di Firestore
      await userService.create(firebaseUser.uid, {
        email: data.email,
        displayName: data.displayName,
        photoURL: null,
        role: "user",
      });

      // Update store langsung supaya UI tidak perlu tunggu listener berikutnya
      const firestoreUser = await userService.getById(firebaseUser.uid).catch(() => null);
      if (firestoreUser) setUser(firestoreUser);
    } catch (error) {
      throw new Error(getErrorMessage(error));
    }
  };

  const signOut = async (): Promise<void> => {
    try {
      // Cukup panggil logout() — AuthProvider menangkap event dan clearUser() otomatis
      await logout();
    } catch (error) {
      throw new Error(getErrorMessage(error));
    }
  };

  return { user, isAuthenticated, isReady, login, loginGoogle, register, signOut };
};
