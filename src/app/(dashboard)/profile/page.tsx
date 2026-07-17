"use client";

import { useRef, useState } from "react";
import { Header } from "@/components/layout/Header";
import { Card } from "@/components/ui/Card";
import { Avatar } from "@/components/ui/Avatar";
import { Badge } from "@/components/ui/Badge";
import { EditProfileForm } from "@/components/forms/EditProfileForm";
import { useAuth } from "@/hooks/useAuth";
import { useProfile } from "@/hooks/useProfile";
import { useTranslation } from "@/hooks/useTranslation";
import { EditProfileFormData } from "@/lib/validations";

export default function ProfilePage() {
  const { user } = useAuth();
  const { updateDisplayName, updateAvatar, loading, error } = useProfile();
  const { t } = useTranslation();
  const [avatarLoading, setAvatarLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleUpdate = async (data: EditProfileFormData) => {
    setSuccessMsg(null);
    await updateDisplayName(data);
    setSuccessMsg(t("profile.updateSuccess"));
  };

  const handleAvatarChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setAvatarLoading(true);
    setSuccessMsg(null);
    try {
      await updateAvatar(file);
      setSuccessMsg(t("profile.photoSuccess"));
    } finally {
      setAvatarLoading(false);
      // Reset input agar file yang sama bisa dipilih lagi
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  return (
    <>
      <Header title={t("profile.title")} />

      <div className="px-4 py-4 flex flex-col gap-4">
        {/* Avatar card */}
        <Card className="flex flex-col items-center gap-3 py-6">
          <div className="relative">
            <Avatar src={user?.photoURL} name={user?.displayName} size="xl" />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              disabled={avatarLoading}
              aria-label={t("profile.changePhoto")}
              className="absolute bottom-0 right-0 flex h-7 w-7 items-center justify-center rounded-full border-2 border-white bg-primary-600 text-white shadow transition-colors hover:bg-primary-700 disabled:opacity-50"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
              </svg>
            </button>
          </div>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            className="hidden"
            aria-hidden="true"
            onChange={handleAvatarChange}
          />
          <div className="text-center">
            <p className="font-semibold text-gray-900 dark:text-gray-100">{user?.displayName || "—"}</p>
            <p className="text-sm text-gray-500 dark:text-gray-400">{user?.email}</p>
          </div>
          <Badge variant={user?.role === "admin" ? "info" : "default"}>
            {user?.role === "admin" ? "Admin" : "User"}
          </Badge>
        </Card>

        {/* Edit form */}
        <Card>
          <h2 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-4">{t("profile.editSection")}</h2>

          {successMsg && (
            <div role="status" className="mb-4 rounded-xl bg-green-50 border border-green-200 px-4 py-3 text-sm text-green-700 dark:bg-green-900/20 dark:border-green-800 dark:text-green-400">
              {successMsg}
            </div>
          )}

          <EditProfileForm
            defaultValues={{ displayName: user?.displayName ?? "" }}
            onSubmit={handleUpdate}
            loading={loading}
            error={error}
          />
        </Card>
      </div>
    </>
  );
}
