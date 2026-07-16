"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "@/firebase/config";
import { MobileContainer } from "@/components/layout/MobileContainer";
import { BottomNavigation } from "@/components/layout/BottomNavigation";
import { Spinner } from "@/components/ui/Spinner";
import { ROUTES } from "@/constants/routes";

/**
 * AuthGuard — redirect ke login jika user belum terautentikasi.
 * Menggunakan onAuthStateChanged langsung agar tidak bergantung pada
 * Zustand store yang mungkin belum terhidrasi di render pertama.
 */
export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [checking, setChecking] = useState(true);
  const [authenticated, setAuthenticated] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        setAuthenticated(true);
      } else {
        router.replace(ROUTES.LOGIN);
      }
      setChecking(false);
    });

    return () => unsubscribe();
  }, [router]);

  // Tampilkan loading spinner saat cek auth state
  if (checking) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <Spinner size="lg" />
      </div>
    );
  }

  if (!authenticated) return null;

  return (
    <MobileContainer>
      <main className="pb-20">{children}</main>
      <BottomNavigation />
    </MobileContainer>
  );
}
