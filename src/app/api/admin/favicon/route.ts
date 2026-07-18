import { NextRequest, NextResponse } from "next/server";
import { writeFile, mkdir } from "fs/promises";
import { join } from "path";

/**
 * POST /api/admin/favicon
 * Upload favicon ke folder public/ di server.
 * File disimpan sebagai public/favicon.<ext> dan public/favicon.ico (alias).
 *
 * Body: multipart/form-data dengan field "file" (File)
 * Response: { url: "/favicon.ico" }
 */
export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get("file");

    if (!file || typeof file === "string") {
      return NextResponse.json(
        { error: "Field 'file' wajib diisi" },
        { status: 400 }
      );
    }

    const blob = file as File;

    // Validasi tipe MIME
    const allowedTypes = [
      "image/x-icon",
      "image/vnd.microsoft.icon",
      "image/png",
      "image/svg+xml",
      "image/webp",
    ];
    if (!allowedTypes.includes(blob.type)) {
      return NextResponse.json(
        { error: "Format tidak didukung. Gunakan .ico, .png, .svg, atau .webp" },
        { status: 400 }
      );
    }

    // Validasi ukuran: maks 500 KB
    if (blob.size > 500 * 1024) {
      return NextResponse.json(
        { error: "Ukuran file maksimal 500 KB" },
        { status: 400 }
      );
    }

    const bytes = await blob.arrayBuffer();
    const buffer = Buffer.from(bytes);

    // Simpan ke public/favicon.ico (overwrite)
    const publicDir = join(process.cwd(), "public");
    await mkdir(publicDir, { recursive: true });
    await writeFile(join(publicDir, "favicon.ico"), buffer);

    // Jika bukan .ico, simpan juga dengan ekstensi asli
    const ext = blob.name.split(".").pop()?.toLowerCase();
    if (ext && ext !== "ico") {
      await writeFile(join(publicDir, `favicon.${ext}`), buffer);
    }

    return NextResponse.json({ url: "/favicon.ico" });
  } catch (error) {
    console.error("[favicon] upload error:", error);
    return NextResponse.json(
      { error: "Gagal mengupload favicon" },
      { status: 500 }
    );
  }
}
