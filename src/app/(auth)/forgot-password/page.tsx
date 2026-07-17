"use client";

import { useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { MobileContainer } from "@/components/layout/MobileContainer";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { ROUTES } from "@/constants/routes";
import { resetPassword } from "@/firebase/auth";
import { getErrorMessage } from "@/utils/handleError";

const forgotPasswordSchema = z.object({
  email: z.string().email("Format email tidak valid"),
});

type ForgotPasswordFormData = z.infer<typeof forgotPasswordSchema>;

export default function ForgotPasswordPage() {
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgotPasswordFormData>({
    resolver: zodResolver(forgotPasswordSchema),
  });

  const onSubmit = async (data: ForgotPasswordFormData) => {
    setLoading(true);
    setError(null);
    try {
      await resetPassword(data.email);
      setSent(true);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <MobileContainer className="flex flex-col justify-center px-6 py-12">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Lupa Password</h1>
        <p className="mt-1 text-sm text-gray-500">
          Masukkan email Anda dan kami akan mengirim link untuk mereset password.
        </p>
      </div>

      {sent ? (
        <div className="rounded-xl bg-green-50 p-4 text-sm text-green-800">
          <p className="font-medium">Email terkirim!</p>
          <p className="mt-1">
            Periksa inbox Anda dan ikuti link yang dikirimkan untuk mereset
            password.
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
          {error && (
            <div
              role="alert"
              className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700"
            >
              {error}
            </div>
          )}

          <Input
            label="Email"
            type="email"
            autoComplete="email"
            placeholder="nama@email.com"
            error={errors.email?.message}
            {...register("email")}
          />

          <Button type="submit" fullWidth loading={loading}>
            Kirim Link Reset
          </Button>
        </form>
      )}

      <p className="mt-6 text-center text-sm text-gray-500">
        Ingat password Anda?{" "}
        <Link
          href={ROUTES.LOGIN}
          className="font-medium text-primary-600 hover:underline"
        >
          Masuk
        </Link>
      </p>
    </MobileContainer>
  );
}
