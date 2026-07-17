"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { themeService, DEFAULT_PRIMARY_COLOR } from "@/services/themeService";
import { useAuthStore } from "@/store/authStore";
import { useToast } from "@/hooks/useToast";
import { generateShades, applyThemeShades } from "@/utils/colorShades";
import { Button } from "@/components/ui/Button";
import { Spinner } from "@/components/ui/Spinner";
import { ROUTES } from "@/constants/routes";

export default function AdminThemePage() {
  const router = useRouter();
  const { user } = useAuthStore();
  const { success, error } = useToast();

  const [color, setColor] = useState(DEFAULT_PRIMARY_COLOR);
  const [previewColor, setPreviewColor] = useState(DEFAULT_PRIMARY_COLOR);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  // Load tema saat ini dari Firestore
  useEffect(() => {
    let cancelled = false;

    const load = async () => {
      try {
        const theme = await themeService.getTheme();
        if (!cancelled) {
          const current = theme?.primaryColor ?? DEFAULT_PRIMARY_COLOR;
          setColor(current);
          setPreviewColor(current);
          setLoading(false);
        }
      } catch {
        if (!cancelled) {
          error("Gagal memuat konfigurasi tema");
          setLoading(false);
        }
      }
    };

    load();

    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Preview realtime — update CSS variables saat warna berubah
  const handleColorChange = (newColor: string) => {
    setPreviewColor(newColor);
    const shades = generateShades(newColor);
    applyThemeShades(shades);
  };

  const handleSave = async () => {
    if (!user) return;

    try {
      setSaving(true);
      const shades = generateShades(previewColor);
      await themeService.saveTheme(previewColor, user.id);
      applyThemeShades(shades);
      setColor(previewColor);
      success("Tema berhasil disimpan");
    } catch {
      error("Gagal menyimpan tema");
    } finally {
      setSaving(false);
    }
  };

  const handleReset = () => {
    handleColorChange(DEFAULT_PRIMARY_COLOR);
    setPreviewColor(DEFAULT_PRIMARY_COLOR);
  };

  const shades = generateShades(previewColor);
  const swatchEntries = Object.entries(shades) as Array<
    [string, string]
  >;

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <Spinner size="lg" className="text-primary-500" />
      </div>
    );
  }

  return (
    <div className="px-4 py-6">
      {/* Header */}
      <div className="mb-6 flex items-center gap-3">
        <button
          onClick={() => router.push(ROUTES.ADMIN_USERS)}
          className="flex items-center justify-center rounded-full p-2 text-gray-500 transition-colors hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-700"
          aria-label="Kembali ke manajemen pengguna"
        >
          <svg
            className="h-5 w-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M15 19l-7-7 7-7"
            />
          </svg>
        </button>
        <div>
          <h1 className="text-xl font-bold text-gray-900 dark:text-white">
            Tema Aplikasi
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Pilih warna primary aplikasi
          </p>
        </div>
      </div>

      {/* Color Picker */}
      <div className="mb-6 rounded-xl bg-white p-4 shadow-sm dark:bg-gray-800">
        <label
          htmlFor="color-picker"
          className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300"
        >
          Warna Primary
        </label>
        <div className="flex items-center gap-3">
          <input
            id="color-picker"
            type="color"
            value={previewColor}
            onChange={(e) => handleColorChange(e.target.value)}
            className="h-12 w-12 cursor-pointer rounded-lg border border-gray-300 bg-transparent p-0.5 dark:border-gray-600"
            aria-label="Pilih warna primary"
          />
          <div className="flex-1">
            <p className="text-base font-mono font-medium text-gray-900 dark:text-white">
              {previewColor.toUpperCase()}
            </p>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              Klik kotak warna untuk memilih
            </p>
          </div>
          {previewColor !== DEFAULT_PRIMARY_COLOR && (
            <Button variant="ghost" size="sm" onClick={handleReset}>
              Reset
            </Button>
          )}
        </div>
      </div>

      {/* Shade Preview */}
      <div className="mb-6 rounded-xl bg-white p-4 shadow-sm dark:bg-gray-800">
        <p className="mb-3 text-sm font-medium text-gray-700 dark:text-gray-300">
          Preview Shade
        </p>
        <div className="grid grid-cols-5 gap-2" role="list" aria-label="Preview shade warna">
          {swatchEntries.map(([shade, hex]) => (
            <div key={shade} className="flex flex-col items-center gap-1" role="listitem">
              <div
                className="h-10 w-full rounded-lg border border-black/10"
                style={{ backgroundColor: hex }}
                title={`${shade}: ${hex}`}
                aria-label={`Shade ${shade}: ${hex}`}
              />
              <span className="text-xs text-gray-500 dark:text-gray-400">
                {shade}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Preview Komponen */}
      <div className="mb-6 rounded-xl bg-white p-4 shadow-sm dark:bg-gray-800">
        <p className="mb-3 text-sm font-medium text-gray-700 dark:text-gray-300">
          Preview Komponen
        </p>
        <div className="space-y-3">
          <Button variant="primary" fullWidth>
            Tombol Primary
          </Button>
          <Button variant="outline" fullWidth>
            Tombol Outline
          </Button>
          <div
            className="rounded-xl p-3 text-sm"
            style={{
              backgroundColor: shades[100],
              color: shades[800],
            }}
          >
            Contoh card dengan warna primary-100
          </div>
        </div>
      </div>

      {/* Aksi */}
      <div className="space-y-3">
        <Button
          variant="primary"
          fullWidth
          loading={saving}
          disabled={previewColor === color}
          onClick={handleSave}
        >
          {saving ? "Menyimpan..." : "Simpan Tema"}
        </Button>
        {previewColor !== color && (
          <p className="text-center text-xs text-gray-500 dark:text-gray-400">
            Perubahan belum disimpan
          </p>
        )}
      </div>
    </div>
  );
}
