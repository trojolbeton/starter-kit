"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { useAdminTranslation } from "@/hooks/useAdminTranslation";

const createUserSchema = z.object({
  displayName: z
    .string()
    .min(2, "Nama minimal 2 karakter.")
    .max(50, "Nama maksimal 50 karakter."),
  email: z.string().email("Format email tidak valid."),
  password: z.string().min(6, "Password minimal 6 karakter."),
  role: z.enum(["admin", "user"] as const),
});

export type CreateUserFormData = z.infer<typeof createUserSchema>;

interface CreateUserModalProps {
  open: boolean;
  loading?: boolean;
  onSubmit: (data: CreateUserFormData) => void;
  onCancel: () => void;
}

/**
 * Modal form untuk membuat user baru dari admin panel.
 * Menutup diri sendiri saat tekan Escape atau klik overlay.
 */
export function CreateUserModal({
  open,
  loading = false,
  onSubmit,
  onCancel,
}: CreateUserModalProps) {
  const { t } = useAdminTranslation();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CreateUserFormData>({
    resolver: zodResolver(createUserSchema),
    defaultValues: { role: "user" },
  });

  // Reset form saat modal dibuka
  useEffect(() => {
    if (open) reset({ role: "user" });
  }, [open, reset]);

  // Tutup modal saat Escape
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !loading) onCancel();
    };
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [open, loading, onCancel]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="create-user-modal-title"
    >
      {/* Overlay */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        aria-hidden="true"
        onClick={!loading ? onCancel : undefined}
      />

      {/* Panel */}
      <div className="relative w-full max-w-md rounded-2xl bg-white p-6 shadow-xl dark:bg-gray-900">
        {/* Header */}
        <div className="mb-6">
          <h2
            id="create-user-modal-title"
            className="text-lg font-semibold text-gray-900 dark:text-white"
          >
            {t("admin.users.create.title")}
          </h2>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            {t("admin.users.create.subtitle")}
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
          <Input
            label={t("admin.users.create.displayName")}
            placeholder={t("admin.users.create.displayNamePlaceholder")}
            autoComplete="off"
            error={errors.displayName?.message}
            disabled={loading}
            {...register("displayName")}
          />

          <Input
            type="email"
            label={t("admin.users.create.email")}
            placeholder={t("admin.users.create.emailPlaceholder")}
            autoComplete="off"
            error={errors.email?.message}
            disabled={loading}
            {...register("email")}
          />

          <Input
            type="password"
            label={t("admin.users.create.password")}
            placeholder={t("admin.users.create.passwordPlaceholder")}
            autoComplete="new-password"
            error={errors.password?.message}
            disabled={loading}
            {...register("password")}
          />

          {/* Role select */}
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="create-user-role"
              className="text-sm font-medium text-gray-700 dark:text-gray-300"
            >
              {t("admin.users.create.role")}
            </label>
            <select
              id="create-user-role"
              disabled={loading}
              className="w-full rounded-xl border border-gray-300 bg-white px-4 py-2.5 text-base text-gray-900 transition-colors focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-opacity-20 disabled:cursor-not-allowed disabled:bg-gray-50 disabled:text-gray-500 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-100 dark:disabled:bg-gray-700"
              {...register("role")}
            >
              <option value="user">{t("admin.users.create.roleUser")}</option>
              <option value="admin">{t("admin.users.create.roleAdmin")}</option>
            </select>
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-2">
            <Button
              type="button"
              variant="outline"
              fullWidth
              disabled={loading}
              onClick={onCancel}
            >
              {t("admin.users.create.cancel")}
            </Button>
            <Button type="submit" variant="primary" fullWidth loading={loading}>
              {t("admin.users.create.submit")}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
