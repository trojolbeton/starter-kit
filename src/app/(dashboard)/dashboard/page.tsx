"use client";

import { useRouter } from "next/navigation";
import { Header } from "@/components/layout/Header";
import { Card } from "@/components/ui/Card";
import { Avatar } from "@/components/ui/Avatar";
import { useAuth } from "@/hooks/useAuth";
import { useNotification } from "@/hooks/useNotification";
import { useTranslation } from "@/hooks/useTranslation";
import { useMenuConfigContext } from "@/providers/MenuConfigProvider";
import { ROUTES } from "@/constants/routes";
import { MenuConfig } from "@/types/menu";
import { MenuIconSvg } from "@/components/shared/MenuIconSvg";
import { useState } from "react";

export default function DashboardPage() {
  const router = useRouter();
  const { user, signOut } = useAuth();
  const { unreadCount } = useNotification();
  const { t } = useTranslation();
  const { menus, loading } = useMenuConfigContext();
  const [loggingOut, setLoggingOut] = useState(false);

  const handleLogout = async () => {
    setLoggingOut(true);
    try {
      await signOut();
      router.replace(ROUTES.LOGIN);
    } finally {
      setLoggingOut(false);
    }
  };

  // Quick menu: semua menu yang visible, kecuali halaman home (halaman saat ini)
  // Saat loading, render kosong dulu agar tidak ngedip (flash dari default ke Firestore)
  const quickItems = loading || !menus
    ? []
    : menus
        .filter((m) => m.visible && m.route !== ROUTES.HOME)
        .sort((a, b) => a.order - b.order);

  const getMenuLabel = (menu: MenuConfig): string => {
    switch (menu.icon) {
      case "home": return t("dashboard.title");
      case "notification": return t("dashboard.notification");
      case "profile": return t("dashboard.profile");
      case "settings": return t("dashboard.settings");
      default: return menu.labelId;
    }
  };

  return (
    <>
      <Header
        title={t("dashboard.title")}
        rightAction={
          <div className="flex items-center gap-1">
            {/* Tombol Notifikasi */}
            <button
              type="button"
              aria-label={`${t("dashboard.notification")}${unreadCount > 0 ? `, ${unreadCount} belum dibaca` : ""}`}
              onClick={() => router.push(ROUTES.NOTIFICATION)}
              className="relative p-1 dark:text-gray-300"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-600 dark:text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M14.857 17.082a23.848 23.848 0 0 0 5.454-1.31A8.967 8.967 0 0 1 18 9.75V9A6 6 0 0 0 6 9v.75a8.967 8.967 0 0 1-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 0 1-5.714 0m5.714 0a3 3 0 1 1-5.714 0" />
              </svg>
              {unreadCount > 0 && (
                <span className="absolute right-0 top-0 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white">
                  {unreadCount > 9 ? "9+" : unreadCount}
                </span>
              )}
            </button>

            {/* Tombol Logout */}
            <button
              type="button"
              aria-label={t("dashboard.logout")}
              onClick={handleLogout}
              disabled={loggingOut}
              className="p-1 disabled:opacity-50"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-600 dark:text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0 0 13.5 3h-6a2.25 2.25 0 0 0-2.25 2.25v13.5A2.25 2.25 0 0 0 7.5 21h6a2.25 2.25 0 0 0 2.25-2.25V15m3 0 3-3m0 0-3-3m3 3H9" />
              </svg>
            </button>
          </div>
        }
      />

      <div className="px-4 py-4 flex flex-col gap-4">
        {/* Greeting */}
        <Card className="flex items-center gap-4">
          <Avatar
            src={user?.photoURL}
            name={user?.displayName}
            size="lg"
          />
          <div>
            <p className="text-xs text-gray-500 dark:text-gray-400">{t("dashboard.welcome")}</p>
            <p className="text-base font-semibold text-font">
              {user?.displayName || "Pengguna"}
            </p>
            <p className="text-xs text-gray-400 dark:text-gray-500">{user?.email}</p>
          </div>
        </Card>

        {/* Quick menu — dari Firestore, filtered & sorted */}
        {quickItems.length > 0 && (
          <>
            <h2 className="text-sm font-semibold text-gray-600 dark:text-gray-400 mt-2">
              {t("dashboard.quickMenu")}
            </h2>
            <div className="grid grid-cols-2 gap-3">
              {quickItems.map((menu) => (
                <button
                  key={menu.id}
                  type="button"
                  onClick={() => router.push(menu.route)}
                  className="flex flex-col items-center justify-center h-20 gap-2 rounded-xl border border-gray-200 bg-white px-3 py-3 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50 active:bg-gray-100 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-200 dark:hover:bg-gray-700"
                >
                  <span className="relative inline-flex">
                    <MenuIconSvg icon={menu.icon} className="h-6 w-6 text-primary-600" />
                    {menu.icon === "notification" && unreadCount > 0 && (
                      <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white">
                        {unreadCount > 9 ? "9+" : unreadCount}
                      </span>
                    )}
                  </span>
                  <span>{getMenuLabel(menu)}</span>
                </button>
              ))}
            </div>
          </>
        )}
      </div>
    </>
  );
}
