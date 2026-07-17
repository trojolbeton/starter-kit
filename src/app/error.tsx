"use client";

import { useEffect } from "react";
import { MobileContainer } from "@/components/layout/MobileContainer";
import { Button } from "@/components/ui/Button";

interface ErrorPageProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function ErrorPage({ error, reset }: ErrorPageProps) {
  useEffect(() => {
    console.error("Global error:", error);
  }, [error]);

  return (
    <MobileContainer className="flex flex-col items-center justify-center px-6 py-16 text-center">
      <div className="mb-6 text-7xl font-bold text-gray-200" aria-hidden="true">
        ⚠
      </div>
      <h1 className="text-xl font-bold text-gray-900">Terjadi Kesalahan</h1>
      <p className="mt-2 text-sm text-gray-500">
        Maaf, ada yang tidak beres. Silakan coba lagi.
      </p>
      {error.digest && (
        <p className="mt-1 text-xs text-gray-400">Kode: {error.digest}</p>
      )}
      <div className="mt-8">
        <Button variant="primary" onClick={reset}>
          Coba Lagi
        </Button>
      </div>
    </MobileContainer>
  );
}
