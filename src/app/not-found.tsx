import Link from "next/link";
import { MobileContainer } from "@/components/layout/MobileContainer";
import { Button } from "@/components/ui/Button";
import { ROUTES } from "@/constants/routes";

export default function NotFound() {
  return (
    <MobileContainer className="flex flex-col items-center justify-center px-6 py-16 text-center">
      <div className="mb-6 text-7xl font-bold text-gray-200" aria-hidden="true">
        404
      </div>
      <h1 className="text-xl font-bold text-gray-900">Halaman Tidak Ditemukan</h1>
      <p className="mt-2 text-sm text-gray-500">
        Halaman yang Anda cari tidak ada atau telah dipindahkan.
      </p>
      <div className="mt-8">
        <Link href={ROUTES.HOME}>
          <Button variant="primary">Kembali ke Beranda</Button>
        </Link>
      </div>
    </MobileContainer>
  );
}
