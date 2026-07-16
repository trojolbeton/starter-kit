"use client";

import { useRouter } from "next/navigation";
import { Header } from "@/components/layout/Header";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Avatar } from "@/components/ui/Avatar";
import { useAuth } from "@/hooks/useAuth";
import { useState } from "react";
import { ROUTES } from "@/constants/routes";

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
      <p className="text-sm font-medium text-gray-900">{label}</p>
      {description && <p className="text-xs text-gray-500 mt-0.5">{description}</p>}
    </div>
    {action ?? (
      onClick && (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 shrink-0 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
        </svg>
      )
    )}
  </button>
);

export default function SettingsPage() {
  const router = useRouter();
  const { user, signOut } = useAuth();
  const [loading, setLoading] = useState(false);

  const handleLogout = async () => {
    setLoading(true);
    try {
      await signOut();
      // AuthGuard di dashboard layout otomatis redirect ke login
      // saat isAuthenticated menjadi false
      router.replace(ROUTES.LOGIN);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Header title="Pengaturan" />

      <div className="px-4 py-4 flex flex-col gap-4">
        {/* Akun */}
        <Card padding="none" className="overflow-hidden">
          <div className="px-4 py-3 flex items-center gap-3 border-b border-gray-100">
            <Avatar src={user?.photoURL} name={user?.displayName} size="md" />
            <div className="min-w-0">
              <p className="text-sm font-semibold text-gray-900 truncate">
                {user?.displayName || "—"}
              </p>
              <p className="text-xs text-gray-500 truncate">{user?.email}</p>
            </div>
          </div>
          <div className="px-4 divide-y divide-gray-100">
            <SettingsRow
              label="Edit Profil"
              description="Ubah nama dan foto profil"
              onClick={() => router.push(ROUTES.PROFILE)}
            />
          </div>
        </Card>

        {/* Lainnya */}
        <Card padding="none" className="overflow-hidden">
          <p className="px-4 pt-3 pb-1 text-xs font-semibold uppercase tracking-wider text-gray-400">
            Lainnya
          </p>
          <div className="px-4 pb-2 divide-y divide-gray-100">
            <SettingsRow
              label="Versi Aplikasi"
              description="1.0.0"
            />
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
          Keluar
        </Button>
      </div>
    </>
  );
}
