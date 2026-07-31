"use client";

import { useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { cn } from "@/utils/cn";
import { useMenuConfigContext } from "@/providers/MenuConfigProvider";
import { useTranslation } from "@/hooks/useTranslation";
import { MenuIconSvg } from "@/components/shared/MenuIconSvg";
import { Spinner } from "@/components/ui/Spinner";
import { MenuConfig } from "@/types/menu";

// ─── Component ───────────────────────────────────────────────────────────────



export const BottomNavigation = () => {
  const pathname = usePathname();
  const router = useRouter();
  const { menus, loading } = useMenuConfigContext();
  const { t } = useTranslation();
  const [navigatingTo, setNavigatingTo] = useState<string | null>(null);

  // navigating hanya aktif saat route tujuan belum menjadi pathname saat ini
  const isNavigatingTo = (route: string) =>
    navigatingTo === route && navigatingTo !== pathname;

  // Saat hydration Zustand belum selesai (loading = true), tampilkan skeleton
  // agar layout tidak bergerak saat data tiba
  const visibleItems = !loading && menus
    ? menus.filter((m) => m.visible && m.showInTaskbar).sort((a, b) => a.order - b.order)
    : null;

  // Resolve label berdasarkan bahasa aktif
  const getLabel = (menu: MenuConfig): string => {
    switch (menu.icon) {
      case "home":
        return t("dashboard.title");
      case "notification":
        return t("notification.title");
      case "profile":
        return t("profile.title");
      case "settings":
        return t("settings.title");
      default:
        return menu.labelId;
    }
  };

  // Saat menu belum tersedia (hydration atau login pertama), tampilkan skeleton
  // dengan dimensi yang sama agar layout tidak bergeser saat data tiba
  if (visibleItems === null) {
    return (
      <nav
        aria-label="Navigasi utama"
        aria-busy="true"
        className="fixed bottom-0 left-1/2 z-20 w-full max-w-[430px] -translate-x-1/2 border-t border-gray-100 bg-white dark:border-gray-700 dark:bg-gray-900"
      >
        <ul className="flex">
          {Array.from({ length: 4 }).map((_, i) => (
            <li key={i} className="flex-1 flex flex-col items-center gap-1 py-2.5">
              <div className="h-6 w-6 rounded bg-gray-200 dark:bg-gray-700 animate-pulse" />
              <div className="h-3 w-10 rounded bg-gray-200 dark:bg-gray-700 animate-pulse" />
            </li>
          ))}
        </ul>
      </nav>
    );
  }

  if (visibleItems.length === 0) {
    return null;
  }

  return (
    <nav
      aria-label="Navigasi utama"
      className="fixed bottom-0 left-1/2 z-20 w-full max-w-[430px] -translate-x-1/2 border-t border-gray-100 bg-white dark:border-gray-700 dark:bg-gray-900"
    >
      <ul className="flex">
        {visibleItems.map((item) => {
          const isActive = pathname === item.route;
          const isNavigating = isNavigatingTo(item.route);
          return (
            <li key={item.id} className="flex-1">
              <button
                onClick={() => {
                  if (!isActive && !isNavigating) {
                    setNavigatingTo(item.route);
                    router.push(item.route);
                  }
                }}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "flex w-full flex-col items-center gap-1 py-2.5 text-xs transition-colors",
                  isActive || isNavigating
                    ? "text-primary-600"
                    : "text-gray-400 hover:text-gray-600 dark:text-gray-500 dark:hover:text-gray-300"
                )}
              >
                {isNavigating ? (
                  <Spinner size="sm" className="h-6 w-6" />
                ) : (
                  <MenuIconSvg icon={item.icon} className="h-6 w-6" />
                )}
                <span>{getLabel(item)}</span>
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
};
