"use client";

import { useEffect, useState } from "react";
import { themeService, DEFAULT_PRIMARY_COLOR, DEFAULT_FONT_COLOR } from "@/services/themeService";
import { useAuthStore } from "@/store/authStore";
import { useThemeStore } from "@/store/themeStore";
import { useToast } from "@/hooks/useToast";
import { useAdminTranslation } from "@/hooks/useAdminTranslation";
import { generateShades, applyThemeShades, applyFontColor } from "@/utils/colorShades";
import { Button } from "@/components/ui/Button";
import { Spinner } from "@/components/ui/Spinner";

export default function AdminSettingsThemePage() {
  const { user } = useAuthStore();
  const { setThemeColors } = useThemeStore();
  const { success, error } = useToast();
  const { t } = useAdminTranslation();

  const [color, setColor] = useState(DEFAULT_PRIMARY_COLOR);
  const [previewColor, setPreviewColor] = useState(DEFAULT_PRIMARY_COLOR);
  const [fontColor, setFontColor] = useState(DEFAULT_FONT_COLOR);
  const [previewFontColor, setPreviewFontColor] = useState(DEFAULT_FONT_COLOR);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    let cancelled = false;

    const load = async () => {
      try {
        const theme = await themeService.getTheme();
        if (!cancelled) {
          const currentPrimary = theme?.primaryColor ?? DEFAULT_PRIMARY_COLOR;
          const currentFont = theme?.fontColor ?? DEFAULT_FONT_COLOR;
          setColor(currentPrimary);
          setPreviewColor(currentPrimary);
          setFontColor(currentFont);
          setPreviewFontColor(currentFont);
          setLoading(false);
        }
      } catch {
        if (!cancelled) {
          error(t("admin.theme.loadFail"));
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

  const handleColorChange = (newColor: string) => {
    setPreviewColor(newColor);
    const shades = generateShades(newColor);
    applyThemeShades(shades);
  };

  const handleFontColorChange = (newColor: string) => {
    setPreviewFontColor(newColor);
    applyFontColor(newColor);
  };

  const handleSave = async () => {
    if (!user) return;

    try {
      setSaving(true);
      await themeService.saveTheme(previewColor, user.id, previewFontColor);
      // Update themeStore agar warna ter-cache ke localStorage —
      // setThemeColors juga apply CSS variables, tidak perlu applyThemeShades/applyFontColor manual
      setThemeColors(previewColor, previewFontColor);
      setColor(previewColor);
      setFontColor(previewFontColor);
      success(t("admin.theme.saveSuccess"));
    } catch {
      error(t("admin.theme.saveFail"));
    } finally {
      setSaving(false);
    }
  };

  const handleReset = () => {
    handleColorChange(DEFAULT_PRIMARY_COLOR);
    setPreviewColor(DEFAULT_PRIMARY_COLOR);
  };

  const handleFontReset = () => {
    handleFontColorChange(DEFAULT_FONT_COLOR);
    setPreviewFontColor(DEFAULT_FONT_COLOR);
  };

  const shades = generateShades(previewColor);
  const swatchEntries = Object.entries(shades) as Array<[string, string]>;

  const isDirty = previewColor !== color || previewFontColor !== fontColor;

  if (loading) {
    return (
      <div className="flex min-h-[400px] items-center justify-center">
        <Spinner size="lg" className="text-primary-500" />
      </div>
    );
  }

  return (
    <div>
      {/* Page header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          {t("admin.theme.title")}
        </h1>
        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
          {t("admin.theme.subtitle")}
        </p>
      </div>

      {/* Two-column layout */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Left: Color pickers + shades */}
        <div className="space-y-6">
          {/* Primary color picker */}
          <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-700 dark:bg-gray-900">
            <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
              {t("admin.theme.colorLabel")}
            </h2>
            <div className="flex items-center gap-4">
              <input
                id="color-picker"
                type="color"
                value={previewColor}
                onChange={(e) => handleColorChange(e.target.value)}
                className="h-14 w-14 cursor-pointer rounded-xl border border-gray-300 bg-transparent p-0.5 dark:border-gray-600"
                aria-label={t("admin.theme.colorLabel")}
              />
              <div className="flex-1">
                <p className="font-mono text-xl font-semibold text-gray-900 dark:text-white">
                  {previewColor.toUpperCase()}
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {t("admin.theme.colorHint")}
                </p>
              </div>
              {previewColor !== DEFAULT_PRIMARY_COLOR && (
                <Button variant="ghost" size="sm" onClick={handleReset}>
                  {t("admin.theme.reset")}
                </Button>
              )}
            </div>
          </div>

          {/* Font color picker */}
          <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-700 dark:bg-gray-900">
            <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
              {t("admin.theme.fontColorLabel")}
            </h2>
            <div className="flex items-center gap-4">
              <input
                id="font-color-picker"
                type="color"
                value={previewFontColor}
                onChange={(e) => handleFontColorChange(e.target.value)}
                className="h-14 w-14 cursor-pointer rounded-xl border border-gray-300 bg-transparent p-0.5 dark:border-gray-600"
                aria-label={t("admin.theme.fontColorLabel")}
              />
              <div className="flex-1">
                <p className="font-mono text-xl font-semibold text-gray-900 dark:text-white">
                  {previewFontColor.toUpperCase()}
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {t("admin.theme.fontColorHint")}
                </p>
              </div>
              {previewFontColor !== DEFAULT_FONT_COLOR && (
                <Button variant="ghost" size="sm" onClick={handleFontReset}>
                  {t("admin.theme.fontColorReset")}
                </Button>
              )}
            </div>
          </div>

          {/* Shade swatches */}
          <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-700 dark:bg-gray-900">
            <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
              {t("admin.theme.shadePreview")}
            </h2>
            <div
              className="grid grid-cols-9 gap-2"
              role="list"
              aria-label={t("admin.theme.shadePreview")}
            >
              {swatchEntries.map(([shade, hex]) => (
                <div
                  key={shade}
                  className="flex flex-col items-center gap-1"
                  role="listitem"
                >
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
        </div>

        {/* Right: Component preview + save */}
        <div className="space-y-6">
          {/* Component preview */}
          <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-700 dark:bg-gray-900">
            <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
              {t("admin.theme.componentPreview")}
            </h2>
            <div className="space-y-4">
              <Button variant="primary" fullWidth>
                {t("admin.theme.primaryButton")}
              </Button>
              <Button variant="outline" fullWidth>
                {t("admin.theme.outlineButton")}
              </Button>
              <div
                className="rounded-xl p-4 text-sm"
                style={{
                  backgroundColor: shades[100],
                  color: shades[800],
                }}
              >
                {t("admin.theme.cardExample")}
              </div>
              <div className="flex gap-2">
                <span
                  className="inline-flex items-center rounded-full px-3 py-1 text-xs font-medium"
                  style={{ backgroundColor: shades[100], color: shades[700] }}
                >
                  Badge
                </span>
                <span
                  className="inline-flex items-center rounded-full px-3 py-1 text-xs font-medium text-white"
                  style={{ backgroundColor: shades[600] }}
                >
                  Badge filled
                </span>
              </div>
              {/* Font color preview */}
              <div className="rounded-xl border border-gray-100 p-4 dark:border-gray-700">
                <p className="mb-1 text-xs text-gray-400 dark:text-gray-500">
                  {t("admin.theme.fontColorLabel")}
                </p>
                <p
                  className="text-base font-medium"
                  style={{ color: previewFontColor }}
                >
                  Contoh teks dengan warna font yang dipilih
                </p>
              </div>
            </div>
          </div>

          {/* Save action */}
          <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-700 dark:bg-gray-900">
            <Button
              variant="primary"
              fullWidth
              loading={saving}
              disabled={!isDirty}
              onClick={handleSave}
            >
              {saving ? t("admin.theme.saving") : t("admin.theme.save")}
            </Button>
            {isDirty && (
              <p className="mt-3 text-center text-sm text-amber-600 dark:text-amber-400">
                {t("admin.theme.unsaved")}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
