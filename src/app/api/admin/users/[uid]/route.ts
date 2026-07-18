import { NextRequest, NextResponse } from "next/server";
import { getAdminAuth } from "@/firebase/admin";

/**
 * DELETE /api/admin/users/[uid]
 *
 * Hapus akun user dari Firebase Authentication menggunakan Admin SDK.
 * Caller wajib menyertakan idToken-nya di Authorization header (Bearer <idToken>).
 * idToken diverifikasi server-side — caller tidak bisa menghapus akunnya sendiri.
 */
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ uid: string }> }
) {
  try {
    const { uid } = await params;

    if (!uid) {
      return NextResponse.json(
        { error: "UID tidak boleh kosong." },
        { status: 400 }
      );
    }

    // Verifikasi caller via Authorization header
    const authHeader = request.headers.get("Authorization");
    if (!authHeader?.startsWith("Bearer ")) {
      return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
    }

    const idToken = authHeader.slice(7);
    const adminAuth = getAdminAuth();
    const decodedToken = await adminAuth.verifyIdToken(idToken);

    // Cegah admin menghapus akunnya sendiri
    if (decodedToken.uid === uid) {
      return NextResponse.json(
        { error: "Tidak dapat menghapus akun sendiri." },
        { status: 403 }
      );
    }

    // Hapus akun dari Firebase Authentication
    await adminAuth.deleteUser(uid);

    return NextResponse.json({ success: true }, { status: 200 });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Terjadi kesalahan.";

    // USER_NOT_FOUND = akun sudah tidak ada, anggap sukses
    if (
      message.includes("USER_NOT_FOUND") ||
      message.includes("no user record")
    ) {
      return NextResponse.json({ success: true }, { status: 200 });
    }

    return NextResponse.json({ error: message }, { status: 500 });
  }
}
