import { create } from "zustand";
import { persist } from "zustand/middleware";
import { User } from "@/types/user";

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  /** true setelah onAuthStateChanged pertama kali resolve */
  isReady: boolean;
  setUser: (user: User) => void;
  clearUser: () => void;
  setReady: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      isReady: false,

      setUser: (user: User) =>
        set({ user, isAuthenticated: true }),

      clearUser: () =>
        set({ user: null, isAuthenticated: false }),

      setReady: () =>
        set({ isReady: true }),
    }),
    {
      name: "auth-storage",
      // Hanya simpan user dan isAuthenticated di localStorage
      // isReady tidak perlu di-persist — harus selalu false saat app dimuat ulang
      partialize: (state) => ({
        user: state.user,
        isAuthenticated: state.isAuthenticated,
      }),
    }
  )
);
