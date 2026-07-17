"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/store/authStore";
import { MobileContainer } from "@/components/layout/MobileContainer";
import { Spinner } from "@/components/ui/Spinner";
import { ROUTES } from "@/constants/routes";

/**
 * AdminGuard — hanya user dengan role "admin" yang dapat mengakses halaman ini.
 * Redirect ke dashboard jika sudah login tapi bukan admin,
 * redirect ke login jika belum login.
 */
export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const { user, isAuthenticated, isReady } = useAuthStore();

  useEffect(() => {
    if (!isReady) return;

    if (!isAuthenticated) {
      router.replace(ROUTES.LOGIN);
      return;
    }

    if (user?.role !== "admin") {
      router.replace(ROUTES.HOME);
    }
  }, [isReady, isAuthenticated, user, router]);

  // Tampilkan loading spinner saat AuthProvider masih cek auth state
  if (!isReady) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-white dark:bg-gray-900">
        <Spinner size="lg" className="text-gray-400 dark:text-gray-500" />
      </div>
    );
  }

  if (!isAuthenticated || user?.role !== "admin") return null;

  return (
    <MobileContainer>
      <main className="min-h-screen pb-8">{children}</main>
    </MobileContainer>
  );
}
