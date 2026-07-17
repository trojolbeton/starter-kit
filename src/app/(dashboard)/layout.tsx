"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/store/authStore";
import { MobileContainer } from "@/components/layout/MobileContainer";
import { BottomNavigation } from "@/components/layout/BottomNavigation";
import { Spinner } from "@/components/ui/Spinner";
import { ROUTES } from "@/constants/routes";

/**
 * AuthGuard — redirect ke login jika user belum terautentikasi.
 * Menggunakan isReady dari authStore untuk menunggu AuthProvider
 * menyelesaikan cek Firebase Auth state sebelum memutuskan redirect.
 */
export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const { isAuthenticated, isReady } = useAuthStore();

  useEffect(() => {
    if (isReady && !isAuthenticated) {
      router.replace(ROUTES.LOGIN);
    }
  }, [isReady, isAuthenticated, router]);

  // Tampilkan loading spinner saat AuthProvider masih cek auth state
  if (!isReady) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-white dark:bg-gray-900">
        <Spinner size="lg" className="text-gray-400 dark:text-gray-500" />
      </div>
    );
  }

  if (!isAuthenticated) return null;

  return (
    <MobileContainer>
      <main className="pb-20">{children}</main>
      <BottomNavigation />
    </MobileContainer>
  );
}
