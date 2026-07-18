"use client";

import { useEffect, useRef, useState } from "react";
import { generalService, MAX_FAVICON_SIZE } from "@/services/generalService";
import { useAuthStore } from "@/store/authStore";
import { useToast } from "@/hooks/useToast";
import { useAdminTranslation } from "@/hooks/useAdminTranslation";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Spinner } from "@/components/ui/Spinner";

const DEFAULT_APP_NAME = "Next Firebase Mobile Starter Kit";

/** Format bytes ke string yang mudah dibaca (KB / MB) */
function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export default function AdminSettingsGeneralPage() {
  const { user } = useAuthStore();
  const { success, error } = useToast();
  const { t } = useAdminTranslation();

  const [appName, setAppName] = useState(DEFAULT_APP_NAME);
  const [faviconDataUrl, setFaviconDataUrl] = useState<string | null>(null);
  const [faviconFileSize, setFaviconFileSize] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploadingFavicon, setUploadingFavicon] = useState(false);
  const [savedAppName, setSavedAppName] = useState(DEFAULT_APP_NAME);

  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    let cancelled = false;

    const load = async () => {
      try {
        const config = await generalService.getConfig();
        if (!cancelled) {
          const name = config?.appName ?? DEFAULT_APP_NAME;
          setAppName(name);
          setSavedAppName(name);
          setFaviconDataUrl(config?.faviconDataUrl ?? null);
          setLoading(false);
        }
      } catch {
        if (!cancelled) {
          error(t("admin.general.loadFail"));
          setLoading(false);
        }
      }
    };

    load();
    return () => { cancelled = true; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSave = async () => {
    if (!user) return;
    if (!appName.trim()) return;

    try {
      setSaving(true);
      await generalService.saveConfig({
        appName: appName.trim(),
        faviconDataUrl,
        updatedBy: user.id,
      });
      setSavedAppName(appName.trim());
      document.title = appName.trim();
      success(t("admin.general.saveSuccess"));
    } catch {
      error(t("admin.general.saveFail"));
    } finally {
      setSaving(false);
    }
  };

  const handleFaviconChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !user) return;

    // Validasi ukuran di sisi client sebelum konversi
    if (file.size > MAX_FAVICON_SIZE) {
      error(t("admin.general.faviconSizeError"));
      if (fileInputRef.current) fileInputRef.current.value = "";
      return;
    }

    try {
      setUploadingFavicon(true);

      const dataUrl = await generalService.faviconToDataUrl(file);
      setFaviconDataUrl(dataUrl);
      setFaviconFileSize(file.size);

      // Simpan langsung ke Firestore setelah konversi
      await generalService.saveConfig({
        appName: appName.trim(),
        faviconDataUrl: dataUrl,
        updatedBy: user.id,
      });

      // Update favicon di browser tab langsung
      const link = document.querySelector<HTMLLinkElement>("link[rel~='icon']");
      if (link) link.href = dataUrl;

      success(t("admin.general.faviconSuccess"));
    } catch (err) {
      error(err instanceof Error ? err.message : t("admin.general.faviconFail"));
    } finally {
      setUploadingFavicon(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-[400px] items-center justify-center">
        <Spinner size="lg" className="text-primary-500" />
      </div>
    );
  }

  const isDirty = appName.trim() !== savedAppName;

  return (
    <div>
      {/* Page header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          {t("admin.general.title")}
        </h1>
        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
          {t("admin.general.subtitle")}
        </p>
      </div>

      <div className="max-w-xl space-y-6">
        {/* App Name */}
        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-700 dark:bg-gray-900">
          <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
            {t("admin.general.appNameLabel")}
          </h2>
          <Input
            id="app-name"
            label={t("admin.general.appNameLabel")}
            value={appName}
            onChange={(e) => setAppName(e.target.value)}
            placeholder={t("admin.general.appNamePlaceholder")}
            maxLength={80}
          />
          <p className="mt-2 text-xs text-gray-400 dark:text-gray-500">
            {t("admin.general.appNameHint")}
          </p>

          <div className="mt-4">
            <Button
              variant="primary"
              fullWidth
              loading={saving}
              disabled={!isDirty || !appName.trim()}
              onClick={handleSave}
            >
              {saving ? t("admin.general.saving") : t("admin.general.save")}
            </Button>
            {isDirty && (
              <p className="mt-2 text-center text-sm text-amber-600 dark:text-amber-400">
                {t("admin.general.unsaved")}
              </p>
            )}
          </div>
        </div>

        {/* Favicon */}
        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-700 dark:bg-gray-900">
          <h2 className="mb-1 text-sm font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
            {t("admin.general.faviconLabel")}
          </h2>

          {/* Info batas ukuran */}
          <p className="mb-4 text-xs text-gray-400 dark:text-gray-500">
            {t("admin.general.faviconSizeInfo")}
          </p>

          {/* Preview */}
          <div className="mb-4 flex items-center gap-4">
            {faviconDataUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={faviconDataUrl}
                alt="Favicon preview"
                className="h-10 w-10 rounded border border-gray-200 object-contain dark:border-gray-700"
              />
            ) : (
              <div className="flex h-10 w-10 items-center justify-center rounded border border-dashed border-gray-300 text-gray-400 dark:border-gray-600">
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
            )}
            <div>
              <p className="text-sm text-gray-700 dark:text-gray-300">
                {faviconDataUrl ? t("admin.general.faviconCurrent") : t("admin.general.faviconNone")}
              </p>
              {faviconFileSize !== null ? (
                <p className="text-xs text-gray-400 dark:text-gray-500">
                  {formatBytes(faviconFileSize)}
                </p>
              ) : (
                <p className="text-xs text-gray-400 dark:text-gray-500">
                  {t("admin.general.faviconHint")}
                </p>
              )}
            </div>
          </div>

          {/* Upload */}
          <input
            ref={fileInputRef}
            type="file"
            accept=".ico,.png,.svg,.webp"
            onChange={handleFaviconChange}
            className="hidden"
            id="favicon-upload"
            aria-label={t("admin.general.faviconUpload")}
          />
          <Button
            variant="outline"
            fullWidth
            loading={uploadingFavicon}
            onClick={() => fileInputRef.current?.click()}
          >
            {uploadingFavicon ? t("admin.general.faviconUploading") : t("admin.general.faviconUpload")}
          </Button>
        </div>
      </div>
    </div>
  );
}
