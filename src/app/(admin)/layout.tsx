"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useAuthStore } from "@/store/authStore";
import { AdminSidebar } from "@/components/admin/AdminSidebar";
import { Spinner } from "@/components/ui/Spinner";
import { ROUTES } from "@/constants/routes";
import { AdminThemeProvider } from "@/providers/AdminThemeProvider";

/**
 * Admin layout — desktop-first, sidebar kiri + konten utama.
 * Halaman /admin/login dikecualikan dari guard dan sidebar.
 */
export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const { user, isAuthenticated, isReady } = useAuthStore();

  const isLoginPage = pathname === ROUTES.ADMIN_LOGIN;

  useEffect(() => {
    if (isLoginPage) return;
    if (!isReady) return;

    if (!isAuthenticated) {
      router.replace(ROUTES.ADMIN_LOGIN);
      return;
    }

    if (user?.role !== "admin") {
      router.replace(ROUTES.HOME);
    }
  }, [isReady, isAuthenticated, user, router, isLoginPage]);

  // Halaman login: tampilkan tanpa sidebar
  if (isLoginPage) {
    return <>{children}</>;
  }

  // Loading saat AuthProvider masih cek auth state
  if (!isReady) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-50 dark:bg-gray-950">
        <Spinner size="lg" className="text-gray-400 dark:text-gray-500" />
      </div>
    );
  }

  if (!isAuthenticated || user?.role !== "admin") return null;

  return (
    <AdminThemeProvider>
      <div className="flex h-screen overflow-hidden bg-gray-50 dark:bg-gray-950">
        {/* Sidebar */}
        <AdminSidebar />

        {/* Main content */}
        <div className="flex flex-1 flex-col overflow-hidden">
          <main className="flex-1 overflow-y-auto p-8">
            {children}
          </main>
        </div>
      </div>
    </AdminThemeProvider>
  );
}
