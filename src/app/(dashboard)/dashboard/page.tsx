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
import { useState } from "react";

// ─── Icon components ────────────────────────────────────────────────────────

function HomeIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-primary-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="m2.25 12 8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
    </svg>
  );
}

function NotificationIcon({ unreadCount }: { unreadCount: number }) {
  return (
    <span className="relative inline-flex">
      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-primary-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M14.857 17.082a23.848 23.848 0 0 0 5.454-1.31A8.967 8.967 0 0 1 18 9.75V9A6 6 0 0 0 6 9v.75a8.967 8.967 0 0 1-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 0 1-5.714 0m5.714 0a3 3 0 1 1-5.714 0" />
      </svg>
      {unreadCount > 0 && (
        <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white">
          {unreadCount > 9 ? "9+" : unreadCount}
        </span>
      )}
    </span>
  );
}

function ProfileIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-primary-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />
    </svg>
  );
}

function SettingsIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-primary-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.325.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 0 1 1.37.49l1.296 2.247a1.125 1.125 0 0 1-.26 1.431l-1.003.827c-.293.241-.438.613-.43.992a7.723 7.723 0 0 1 0 .255c-.008.378.137.75.43.991l1.004.827c.424.35.534.955.26 1.43l-1.298 2.247a1.125 1.125 0 0 1-1.369.491l-1.217-.456c-.355-.133-.75-.072-1.076.124a6.47 6.47 0 0 1-.22.128c-.331.183-.581.495-.644.869l-.213 1.281c-.09.543-.56.94-1.11.94h-2.594c-.55 0-1.019-.398-1.11-.94l-.213-1.281c-.062-.374-.312-.686-.644-.87a6.52 6.52 0 0 1-.22-.127c-.325-.196-.72-.257-1.076-.124l-1.217.456a1.125 1.125 0 0 1-1.369-.49l-1.297-2.247a1.125 1.125 0 0 1 .26-1.431l1.004-.827c.292-.24.437-.613.43-.991a6.932 6.932 0 0 1 0-.255c.007-.38-.138-.751-.43-.992l-1.004-.827a1.125 1.125 0 0 1-.26-1.43l1.297-2.247a1.125 1.125 0 0 1 1.37-.491l1.216.456c.356.133.751.072 1.076-.124.072-.044.146-.086.22-.128.332-.183.582-.495.644-.869l.214-1.28Z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
    </svg>
  );
}

function renderMenuIcon(icon: MenuConfig["icon"], unreadCount: number) {
  switch (icon) {
    case "home": return <HomeIcon />;
    case "notification": return <NotificationIcon unreadCount={unreadCount} />;
    case "profile": return <ProfileIcon />;
    case "settings": return <SettingsIcon />;
    default: return null;
  }
}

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
                  {renderMenuIcon(menu.icon, unreadCount)}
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
