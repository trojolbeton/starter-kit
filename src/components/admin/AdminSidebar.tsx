"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useAuthStore } from "@/store/authStore";
import { logout } from "@/firebase/auth";
import { useToast } from "@/hooks/useToast";
import { useAdminTranslation } from "@/hooks/useAdminTranslation";
import { useAdminUiStore } from "@/store/adminUiStore";
import { ROUTES } from "@/constants/routes";
import { Avatar } from "@/components/ui/Avatar";

function UsersIcon() {
  return (
    <svg className="h-5 w-5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
    </svg>
  );
}

function SettingsIcon() {
  return (
    <svg className="h-5 w-5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  );
}

function ThemeIcon() {
  return (
    <svg className="h-4 w-4 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
    </svg>
  );
}

function GeneralIcon() {
  return (
    <svg className="h-4 w-4 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 10h16M4 14h16M4 18h16" />
    </svg>
  );
}

function BackIcon() {
  return (
    <svg className="h-5 w-5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M11 17l-5-5m0 0l5-5m-5 5h12" />
    </svg>
  );
}

function LogoutIcon() {
  return (
    <svg className="h-5 w-5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
    </svg>
  );
}

function ChevronLeftIcon() {
  return (
    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
    </svg>
  );
}

function ChevronDownIcon({ open }: { open: boolean }) {
  return (
    <svg
      className={["h-4 w-4 flex-shrink-0 transition-transform duration-200", open ? "rotate-180" : ""].join(" ")}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2}
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
    </svg>
  );
}

const SETTINGS_SUBROUTES = [ROUTES.ADMIN_SETTINGS_THEME, ROUTES.ADMIN_SETTINGS_GENERAL];

function MenusIcon() {
  return (
    <svg className="h-5 w-5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h7" />
    </svg>
  );
}

export function AdminSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const { user } = useAuthStore();
  const { error } = useToast();
  const { t, language, setLanguage } = useAdminTranslation();
  const theme = useAdminUiStore((state) => state.theme);
  const setTheme = useAdminUiStore((state) => state.setTheme);
  const collapsed = useAdminUiStore((state) => state.sidebarCollapsed);
  const setCollapsed = useAdminUiStore((state) => state.setSidebarCollapsed);

  // Settings submenu open jika salah satu subpage aktif, atau dibuka manual
  const isSettingsActive = SETTINGS_SUBROUTES.includes(pathname as typeof ROUTES.ADMIN_SETTINGS_THEME);
  const [settingsOpen, setSettingsOpen] = useState(isSettingsActive);

  const handleLogout = async () => {
    try {
      await logout();
      router.replace(ROUTES.ADMIN_LOGIN);
    } catch {
      error(t("settings.logout"));
    }
  };

  return (
    <aside
      className={[
        "flex h-screen flex-col border-r border-gray-200 bg-white transition-all duration-300 dark:border-gray-700 dark:bg-gray-900",
        collapsed ? "w-16" : "w-64",
      ].join(" ")}
    >
      {/* Logo / Brand */}
      <div className="flex h-16 items-center border-b border-gray-200 px-3 dark:border-gray-700">
        {collapsed ? (
          <button
            onClick={() => setCollapsed(false)}
            className="flex w-full items-center justify-center"
            aria-label="Expand sidebar"
          >
            <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-primary-600 text-white transition-opacity hover:opacity-80">
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
          </button>
        ) : (
          <div className="flex w-full items-center gap-2 px-3">
            <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-primary-600 text-white">
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
            <span className="text-base font-semibold text-gray-900 dark:text-white">
              Admin Panel
            </span>
            <button
              onClick={() => setCollapsed(true)}
              className="ml-auto flex-shrink-0 rounded-lg p-1.5 text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-600 dark:hover:bg-gray-800 dark:hover:text-gray-300"
              aria-label="Collapse sidebar"
            >
              <ChevronLeftIcon />
            </button>
          </div>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto px-2 py-4" aria-label="Admin navigation">
        <ul className="space-y-1" role="list">
          {/* Users */}
          <li>
            <Link
              href={ROUTES.ADMIN_USERS}
              className={[
                "flex items-center rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                collapsed ? "justify-center" : "gap-3",
                pathname === ROUTES.ADMIN_USERS
                  ? "bg-primary-50 text-primary-700 dark:bg-primary-900/20 dark:text-primary-400"
                  : "text-gray-600 hover:bg-gray-100 hover:text-gray-900 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-gray-100",
              ].join(" ")}
              aria-current={pathname === ROUTES.ADMIN_USERS ? "page" : undefined}
              title={collapsed ? t("admin.sidebar.users") : undefined}
            >
              <UsersIcon />
              {!collapsed && t("admin.sidebar.users")}
            </Link>
          </li>

          {/* Menus */}
          <li>
            <Link
              href={ROUTES.ADMIN_MENUS}
              className={[
                "flex items-center rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                collapsed ? "justify-center" : "gap-3",
                pathname === ROUTES.ADMIN_MENUS
                  ? "bg-primary-50 text-primary-700 dark:bg-primary-900/20 dark:text-primary-400"
                  : "text-gray-600 hover:bg-gray-100 hover:text-gray-900 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-gray-100",
              ].join(" ")}
              aria-current={pathname === ROUTES.ADMIN_MENUS ? "page" : undefined}
              title={collapsed ? t("admin.sidebar.menus") : undefined}
            >
              <MenusIcon />
              {!collapsed && t("admin.sidebar.menus")}
            </Link>
          </li>

          {/* Settings — accordion */}
          <li>
            {collapsed ? (
              /* Collapsed: ikon Settings langsung link ke halaman pertama submenu */
              <Link
                href={ROUTES.ADMIN_SETTINGS_THEME}
                className={[
                  "flex items-center justify-center rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                  isSettingsActive
                    ? "bg-primary-50 text-primary-700 dark:bg-primary-900/20 dark:text-primary-400"
                    : "text-gray-600 hover:bg-gray-100 hover:text-gray-900 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-gray-100",
                ].join(" ")}
                title={t("admin.sidebar.settings")}
              >
                <SettingsIcon />
              </Link>
            ) : (
              <>
                {/* Accordion trigger */}
                <button
                  onClick={() => setSettingsOpen((prev) => !prev)}
                  className={[
                    "flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                    isSettingsActive
                      ? "bg-primary-50 text-primary-700 dark:bg-primary-900/20 dark:text-primary-400"
                      : "text-gray-600 hover:bg-gray-100 hover:text-gray-900 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-gray-100",
                  ].join(" ")}
                  aria-expanded={settingsOpen}
                >
                  <SettingsIcon />
                  <span className="flex-1 text-left">{t("admin.sidebar.settings")}</span>
                  <ChevronDownIcon open={settingsOpen} />
                </button>

                {/* Submenu */}
                {settingsOpen && (
                  <ul className="mt-1 space-y-0.5 pl-4" role="list">
                    <li>
                      <Link
                        href={ROUTES.ADMIN_SETTINGS_THEME}
                        className={[
                          "flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                          pathname === ROUTES.ADMIN_SETTINGS_THEME
                            ? "bg-primary-50 text-primary-700 dark:bg-primary-900/20 dark:text-primary-400"
                            : "text-gray-500 hover:bg-gray-100 hover:text-gray-900 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-gray-100",
                        ].join(" ")}
                        aria-current={pathname === ROUTES.ADMIN_SETTINGS_THEME ? "page" : undefined}
                      >
                        <ThemeIcon />
                        {t("admin.sidebar.settings.theme")}
                      </Link>
                    </li>
                    <li>
                      <Link
                        href={ROUTES.ADMIN_SETTINGS_GENERAL}
                        className={[
                          "flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                          pathname === ROUTES.ADMIN_SETTINGS_GENERAL
                            ? "bg-primary-50 text-primary-700 dark:bg-primary-900/20 dark:text-primary-400"
                            : "text-gray-500 hover:bg-gray-100 hover:text-gray-900 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-gray-100",
                        ].join(" ")}
                        aria-current={pathname === ROUTES.ADMIN_SETTINGS_GENERAL ? "page" : undefined}
                      >
                        <GeneralIcon />
                        {t("admin.sidebar.settings.general")}
                      </Link>
                    </li>
                  </ul>
                )}
              </>
            )}
          </li>
        </ul>
      </nav>

      {/* Footer */}
      <div className="border-t border-gray-200 p-2 dark:border-gray-700">
        {collapsed ? (
          <button
            onClick={() => setCollapsed(false)}
            className="flex w-full items-center justify-center rounded-lg py-2 transition-colors hover:bg-gray-100 dark:hover:bg-gray-800"
            title={user?.displayName ?? ""}
            aria-label="Expand sidebar"
          >
            <Avatar src={user?.photoURL ?? undefined} name={user?.displayName ?? undefined} size="sm" />
          </button>
        ) : (
          <>
            {/* User info */}
            {user && (
              <div className="mb-3 flex items-center gap-3 rounded-lg px-3 py-2">
                <Avatar src={user.photoURL ?? undefined} name={user.displayName} size="sm" />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-gray-900 dark:text-white">
                    {user.displayName}
                  </p>
                  <p className="truncate text-xs text-gray-500 dark:text-gray-400">
                    {user.email}
                  </p>
                </div>
              </div>
            )}

            {/* Language toggle */}
            <div className="mb-1 flex items-center gap-1 rounded-lg px-3 py-2">
              <span className="mr-2 text-xs text-gray-500 dark:text-gray-400">
                {t("admin.sidebar.language")}
              </span>
              <button
                onClick={() => setLanguage("id")}
                className={[
                  "rounded px-2 py-0.5 text-xs font-medium transition-colors",
                  language === "id"
                    ? "bg-primary-100 text-primary-700 dark:bg-primary-900/30 dark:text-primary-400"
                    : "text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200",
                ].join(" ")}
                aria-pressed={language === "id"}
              >
                ID
              </button>
              <span className="text-xs text-gray-300 dark:text-gray-600">|</span>
              <button
                onClick={() => setLanguage("en")}
                className={[
                  "rounded px-2 py-0.5 text-xs font-medium transition-colors",
                  language === "en"
                    ? "bg-primary-100 text-primary-700 dark:bg-primary-900/30 dark:text-primary-400"
                    : "text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200",
                ].join(" ")}
                aria-pressed={language === "en"}
              >
                EN
              </button>
            </div>

            {/* Dark mode toggle */}
            <div className="mb-1 flex items-center justify-between rounded-lg px-3 py-2">
              <span className="text-xs text-gray-500 dark:text-gray-400">
                {t("admin.sidebar.darkMode")}
              </span>
              <button
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                className={[
                  "relative inline-flex h-5 w-9 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2",
                  theme === "dark" ? "bg-primary-600" : "bg-gray-200 dark:bg-gray-700",
                ].join(" ")}
                role="switch"
                aria-checked={theme === "dark"}
                aria-label={t("admin.sidebar.darkMode")}
              >
                <span
                  className={[
                    "pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out",
                    theme === "dark" ? "translate-x-4" : "translate-x-0",
                  ].join(" ")}
                />
              </button>
            </div>

            {/* Back to app */}
            <Link
              href={ROUTES.HOME}
              className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-gray-600 transition-colors hover:bg-gray-100 hover:text-gray-900 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-gray-100"
            >
              <BackIcon />
              {t("admin.sidebar.backToApp")}
            </Link>

            {/* Logout */}
            <button
              onClick={handleLogout}
              className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-red-600 transition-colors hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-900/20"
            >
              <LogoutIcon />
              {t("admin.sidebar.logout")}
            </button>
          </>
        )}
      </div>
    </aside>
  );
}
