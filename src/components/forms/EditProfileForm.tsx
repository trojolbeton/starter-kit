"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { editProfileSchema, EditProfileFormData } from "@/lib/validations";
import { useTranslation } from "@/hooks/useTranslation";

interface EditProfileFormProps {
  defaultValues?: Partial<EditProfileFormData>;
  onSubmit: (data: EditProfileFormData) => Promise<void>;
  loading?: boolean;
  error?: string | null;
}

export const EditProfileForm = ({
  defaultValues,
  onSubmit,
  loading = false,
  error,
}: EditProfileFormProps) => {
  const { t } = useTranslation();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<EditProfileFormData>({
    resolver: zodResolver(editProfileSchema),
    defaultValues,
  });

  // Sinkronkan ulang form jika defaultValues berubah (misalnya setelah data user dimuat)
  useEffect(() => {
    if (defaultValues) {
      reset(defaultValues);
    }
  }, [defaultValues, reset]);

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-4">
      {error && (
        <div role="alert" className="rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      <Input
        label={t("profile.form.displayName")}
        type="text"
        placeholder={t("profile.form.displayNamePlaceholder")}
        autoComplete="name"
        error={errors.displayName?.message}
        {...register("displayName")}
      />

      <Button type="submit" fullWidth loading={loading} className="mt-2">
        {t("profile.form.save")}
      </Button>
    </form>
  );
};
