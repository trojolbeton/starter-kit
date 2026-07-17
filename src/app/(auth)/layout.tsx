"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/store/authStore";
import { Spinner } from "@/components/ui/Spinner";
import { ROUTES } from "@/constants/routes";

/**
 * GuestGuard — redirect ke dashboard jika user sudah terautentikasi.
 * Mencegah user yang sudah login mengakses halaman /login atau /register.
 */
export default function AuthLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const { isAuthenticated } = useAuthStore();

  useEffect(() => {
    if (isAuthenticated) {
      router.replace(ROUTES.HOME);
    }
  }, [isAuthenticated, router]);

  // Tampilkan loading spinner saat sedang redirect
  if (isAuthenticated) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-white dark:bg-gray-900">
        <Spinner size="lg" className="text-gray-400 dark:text-gray-500" />
      </div>
    );
  }

  return <>{children}</>;
}
