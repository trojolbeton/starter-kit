import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const PUBLIC_ROUTES = ["/login", "/register"];
const PROTECTED_PREFIX = "/dashboard";

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Ambil session token Firebase (disimpan oleh Firebase Auth persistence)
  // Firebase menyimpan session di cookie __session atau IndexedDB.
  // Untuk middleware Edge Runtime, kita cek cookie sederhana yang di-set manual.
  // Fallback: cek keberadaan cookie 'auth-storage' dari Zustand persist.
  const authStorage = request.cookies.get("auth-storage")?.value;

  let isAuthenticated = false;
  if (authStorage) {
    try {
      const parsed = JSON.parse(decodeURIComponent(authStorage));
      isAuthenticated = parsed?.state?.isAuthenticated === true;
    } catch {
      isAuthenticated = false;
    }
  }

  const isPublicRoute = PUBLIC_ROUTES.some((r) => pathname.startsWith(r));
  const isProtectedRoute = pathname.startsWith(PROTECTED_PREFIX);

  // Redirect ke login jika belum autentikasi dan mencoba akses halaman protected
  if (isProtectedRoute && !isAuthenticated) {
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("from", pathname);
    return NextResponse.redirect(loginUrl);
  }

  // Redirect ke dashboard jika sudah autentikasi tapi masih di halaman auth
  if (isPublicRoute && isAuthenticated) {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match semua path KECUALI:
     * - _next/static, _next/image (asset Next.js)
     * - favicon.ico
     * - file dengan ekstensi (e.g. .png, .js)
     */
    "/((?!_next/static|_next/image|favicon.ico|.*\\..*).+)",
  ],
};
