import {
  getDocument,
  setDocument,
  serverTimestamp,
} from "@/firebase/firestore";
import { ThemeConfig } from "@/types/theme";
import { handleError } from "@/utils/handleError";

const COLLECTION = "settings";
const DOC_ID = "theme";

/** Warna primary default jika belum ada konfigurasi di Firestore */
export const DEFAULT_PRIMARY_COLOR = "#2563eb";

/** Warna font default jika belum ada konfigurasi di Firestore */
export const DEFAULT_FONT_COLOR = "#111827";

class ThemeService {
  /**
   * Ambil konfigurasi tema dari Firestore via REST API (tanpa Firebase Auth).
   * Digunakan saat pertama kali app dibuka sebelum user login,
   * karena Firestore SDK rules mungkin memerlukan auth.
   *
   * Mengembalikan null jika dokumen belum ada atau fetch gagal.
   */
  async getThemePublic(): Promise<Pick<ThemeConfig, "primaryColor" | "fontColor"> | null> {
    try {
      const projectId = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID;
      if (!projectId) return null;

      const url = `https://firestore.googleapis.com/v1/projects/${projectId}/databases/(default)/documents/${COLLECTION}/${DOC_ID}`;
      const res = await fetch(url);
      if (!res.ok) return null;

      const data = await res.json();
      const fields = data?.fields;
      if (!fields) return null;

      return {
        primaryColor: fields.primaryColor?.stringValue ?? undefined,
        fontColor: fields.fontColor?.stringValue ?? undefined,
      };
    } catch {
      return null;
    }
  }

  /**
   * Ambil konfigurasi tema dari Firestore (memerlukan auth).
   * Digunakan untuk sync di background setelah user login.
   * Mengembalikan null jika belum ada dokumen.
   */
  async getTheme(): Promise<ThemeConfig | null> {
    try {
      return await getDocument<ThemeConfig>(COLLECTION, DOC_ID);
    } catch (error) {
      throw handleError(error);
    }
  }

  /**
   * Simpan konfigurasi tema ke Firestore.
   * Overwrite dokumen yang ada.
   */
  async saveTheme(
    primaryColor: string,
    updatedBy: string,
    fontColor?: string
  ): Promise<void> {
    try {
      await setDocument<ThemeConfig>(COLLECTION, DOC_ID, {
        primaryColor,
        fontColor: fontColor ?? DEFAULT_FONT_COLOR,
        updatedBy,
        updatedAt: serverTimestamp() as ThemeConfig["updatedAt"],
      });
    } catch (error) {
      throw handleError(error);
    }
  }
}

export const themeService = new ThemeService();
