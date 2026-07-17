"use client";

import { useRouter } from "next/navigation";
import { Header } from "@/components/layout/Header";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Avatar } from "@/components/ui/Avatar";
import { useAuth } from "@/hooks/useAuth";
import { useSettings } from "@/hooks/useSettings";
import { useTranslation } from "@/hooks/useTranslation";
import { useState } from "react";
import { ROUTES } from "@/constants/routes";
import type { Language } from "@/hooks/useSettings";

interface SettingsRowProps {
  label: string;
  description?: string;
  action?: React.ReactNode;
  onClick?: () => void;
}

const SettingsRow = ({ label, description, action, onClick }: SettingsRowProps) => (
  <button
    type="button"
    onClick={onClick}
    disabled={!onClick}
    className="flex w-full items-center justify-between gap-4 py-3 text-left disabled:cursor-default"
  >
    <div>
      <p className="text-sm font-medium text-gray-900 dark:text-gray-100">{label}</p>
      {description && (
        <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{description}</p>
      )}
    </div>
    {action ?? (
      onClick && (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-4 w-4 shrink-0 text-gray-400"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
          aria-hidden="true"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
        </svg>
      )
    )}
  </button>
);

interface ToggleSwitchProps {
  enabled: boolean;
  label: string;
}

const ToggleSwitch = ({ enabled, label }: ToggleSwitchProps) => (
  <div
    role="presentation"
    aria-label={label}
    aria-hidden="true"
    className={`relative inline-flex h-6 w-11 shrink-0 rounded-full border-2 border-transparent transition-colors duration-200 pointer-events-none ${
      enabled ? "bg-primary-600" : "bg-gray-200"
    }`}
  >
    <span
      className={`inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
        enabled ? "translate-x-5" : "translate-x-0"
      }`}
    />
  </div>
);

const LANGUAGE_OPTIONS: { value: Language; label: string }[] = [
  { value: "id", label: "Indonesia" },
  { value: "en", label: "English" },
];

export default function SettingsPage() {
  const router = useRouter();
  const { user, signOut } = useAuth();
  const { isDark, toggleTheme, language, setLanguage } = useSettings();
  const { t } = useTranslation();
  const [loading, setLoading] = useState(false);

  const handleLogout = async () => {
    setLoading(true);
    try {
      await signOut();
      router.replace(ROUTES.LOGIN);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Header title={t("settings.title")} />

      <div className="px-4 py-4 flex flex-col gap-4">
        {/* Akun */}
        <Card padding="none" className="overflow-hidden">
          <div className="px-4 py-3 flex items-center gap-3 border-b border-gray-100 dark:border-gray-700">
            <Avatar src={user?.photoURL} name={user?.displayName} size="md" />
            <div className="min-w-0">
              <p className="text-sm font-semibold text-gray-900 dark:text-gray-100 truncate">
                {user?.displayName || "—"}
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400 truncate">{user?.email}</p>
            </div>
          </div>
          <div className="px-4 divide-y divide-gray-100 dark:divide-gray-700">
            <SettingsRow
              label={t("settings.editProfile.label")}
              description={t("settings.editProfile.description")}
              onClick={() => router.push(ROUTES.PROFILE)}
            />
          </div>
        </Card>

        {/* Tampilan */}
        <Card padding="none" className="overflow-hidden">
          <p className="px-4 pt-3 pb-1 text-xs font-semibold uppercase tracking-wider text-gray-400">
            {t("settings.section.display")}
          </p>
          <div className="px-4 pb-2 divide-y divide-gray-100 dark:divide-gray-700">
            <SettingsRow
              label={t("settings.darkMode.label")}
              description={isDark ? t("settings.darkMode.on") : t("settings.darkMode.off")}
              onClick={toggleTheme}
              action={
                <ToggleSwitch
                  enabled={isDark}
                  label={t("settings.darkMode.toggle")}
                />
              }
            />
          </div>
        </Card>

        {/* Bahasa */}
        <Card padding="none" className="overflow-hidden">
          <p className="px-4 pt-3 pb-1 text-xs font-semibold uppercase tracking-wider text-gray-400">
            {t("settings.section.language")}
          </p>
          <div className="px-4 pb-2 divide-y divide-gray-100 dark:divide-gray-700">
            {LANGUAGE_OPTIONS.map((opt) => (
              <SettingsRow
                key={opt.value}
                label={opt.label}
                action={
                  language === opt.value ? (
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-4 w-4 text-primary-600"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2.5}
                      aria-hidden="true"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                    </svg>
                  ) : (
                    <span className="h-4 w-4" />
                  )
                }
                onClick={() => setLanguage(opt.value)}
              />
            ))}
          </div>
        </Card>

        {/* Lainnya */}
        <Card padding="none" className="overflow-hidden">
          <p className="px-4 pt-3 pb-1 text-xs font-semibold uppercase tracking-wider text-gray-400">
            {t("settings.section.other")}
          </p>
          <div className="px-4 pb-2 divide-y divide-gray-100 dark:divide-gray-700">
            <SettingsRow label={t("settings.appVersion.label")} description="1.0.0" />
          </div>
        </Card>

        {/* Logout */}
        <Button
          variant="danger"
          fullWidth
          onClick={handleLogout}
          loading={loading}
          className="mt-2"
        >
          {t("settings.logout")}
        </Button>
      </div>
    </>
  );
}
