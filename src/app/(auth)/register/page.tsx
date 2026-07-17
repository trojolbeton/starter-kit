"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { RegisterForm } from "@/components/forms/RegisterForm";
import { MobileContainer } from "@/components/layout/MobileContainer";
import { useAuth } from "@/hooks/useAuth";
import { useTranslation } from "@/hooks/useTranslation";
import { ROUTES } from "@/constants/routes";
import { getErrorMessage } from "@/utils/handleError";
import { RegisterFormData } from "@/lib/validations";

export default function RegisterPage() {
  const router = useRouter();
  const { register } = useAuth();
  const { t } = useTranslation();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleRegister = async (data: RegisterFormData) => {
    setLoading(true);
    setError(null);
    try {
      await register(data);
      router.replace(ROUTES.HOME);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <MobileContainer className="flex flex-col justify-center px-6 py-12">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">{t("auth.register.title")}</h1>
        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">{t("auth.register.subtitle")}</p>
      </div>

      <RegisterForm onSubmit={handleRegister} loading={loading} error={error} />

      <p className="mt-6 text-center text-sm text-gray-500 dark:text-gray-400">
        {t("auth.register.hasAccount")}{" "}
        <Link href={ROUTES.LOGIN} className="font-medium text-primary-600 hover:underline">
          {t("auth.register.login")}
        </Link>
      </p>
    </MobileContainer>
  );
}
