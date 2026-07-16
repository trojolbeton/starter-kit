"use client";

import { useEffect, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "@/firebase/config";
import {
  loginWithEmail,
  loginWithGoogle,
  logout,
  registerWithEmail,
} from "@/firebase/auth";
import { userService } from "@/services/userService";
import { useAuthStore } from "@/store/authStore";
import { getErrorMessage } from "@/utils/handleError";
import { User } from "@/types/user";
import { LoginFormData, RegisterFormData } from "@/lib/validations";

interface UseAuthReturn {
  user: User | null;
  isAuthenticated: boolean;
  loading: boolean;
  login: (data: LoginFormData) => Promise<void>;
  loginGoogle: () => Promise<void>;
  register: (data: RegisterFormData) => Promise<void>;
  signOut: () => Promise<void>;
}

export const useAuth = (): UseAuthReturn => {
  const { user, isAuthenticated, setUser, clearUser } = useAuthStore();
  const [loading, setLoading] = useState(true);

  // Pantau perubahan auth state dari Firebase
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        // Ambil data user dari Firestore jika ada
        const firestoreUser = await userService.getById(firebaseUser.uid).catch(() => null);
        if (firestoreUser) {
          setUser(firestoreUser);
        } else {
          // Fallback: buat objek User minimal dari Firebase Auth
          // createdAt/updatedAt akan diisi Firestore serverTimestamp saat create
          await userService.create(firebaseUser.uid, {
            email: firebaseUser.email ?? "",
            displayName: firebaseUser.displayName ?? "",
            photoURL: firebaseUser.photoURL ?? null,
            role: "user",
          });
          const newUser = await userService.getById(firebaseUser.uid).catch(() => null);
          if (newUser) setUser(newUser);
        }
      } else {
        clearUser();
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, [setUser, clearUser]);

  const login = async (data: LoginFormData): Promise<void> => {
    try {
      await loginWithEmail(data.email, data.password);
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
    } catch (error) {
      throw new Error(getErrorMessage(error));
    }
  };

  const register = async (data: RegisterFormData): Promise<void> => {
    try {
      const credential = await registerWithEmail(data.email, data.password);
      const { user: firebaseUser } = credential;

      await userService.create(firebaseUser.uid, {
        email: data.email,
        displayName: data.displayName,
        photoURL: null,
        role: "user",
      });
    } catch (error) {
      throw new Error(getErrorMessage(error));
    }
  };

  const signOut = async (): Promise<void> => {
    try {
      await logout();
      clearUser();
    } catch (error) {
      throw new Error(getErrorMessage(error));
    }
  };

  return { user, isAuthenticated, loading, login, loginGoogle, register, signOut };
};
