import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Middleware dibuat minimal — route protection ditangani di layout level
// menggunakan client-side guard (AuthGuard / GuestGuard) yang bisa baca
// Firebase Auth state dan Zustand store secara langsung.
export function middleware(_request: NextRequest) {
  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\..*).+)",
  ],
};
