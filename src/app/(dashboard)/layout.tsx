"use client";

import { useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import { useAuthStore } from "@/store/authStore";
import { MenuConfigProvider, useMenuConfigContext } from "@/providers/MenuConfigProvider";
import { MobileContainer } from "@/components/layout/MobileContainer";
import { BottomNavigation } from "@/components/layout/BottomNavigation";
import { Spinner } from "@/components/ui/Spinner";
import { ROUTES } from "@/constants/routes";

/**
 * Inner layout — mengonsumsi MenuConfigContext yang sudah di-provide oleh DashboardLayout.
 * Dipisah agar `useMenuConfigContext` bisa dipanggil di dalam provider.
 */
function DashboardInner({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const { isAuthenticated, isReady } = useAuthStore();
  const { menus, loading: menusLoading } = useMenuConfigContext();

  // Auth guard
  useEffect(() => {
    if (isReady && !isAuthenticated) {
      router.replace(ROUTES.LOGIN);
    }
  }, [isReady, isAuthenticated, router]);

  // Route guard per menu — redirect ke dashboard jika route dinonaktifkan
  useEffect(() => {
    if (!isAuthenticated || menusLoading || !menus) return;

    // Halaman dashboard selalu bisa diakses
    if (pathname === ROUTES.HOME) return;

    const menuForRoute = menus.find((m) => m.route === pathname);

    if (menuForRoute && !menuForRoute.visible) {
      router.replace(ROUTES.HOME);
    }
  }, [pathname, menus, menusLoading, isAuthenticated, router]);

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

/**
 * Outer layout — menyediakan MenuConfigContext satu kali untuk seluruh dashboard.
 * Semua child (BottomNavigation, dashboard/page, dll) share state yang sama
 * sehingga hanya ada satu fetch Firestore dan tidak ada flash/ngedip.
 */
export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <MenuConfigProvider>
      <DashboardInner>{children}</DashboardInner>
    </MenuConfigProvider>
  );
}
