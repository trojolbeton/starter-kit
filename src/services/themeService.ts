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

class ThemeService {
  /**
   * Ambil konfigurasi tema dari Firestore.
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
  async saveTheme(primaryColor: string, updatedBy: string): Promise<void> {
    try {
      await setDocument<ThemeConfig>(COLLECTION, DOC_ID, {
        primaryColor,
        updatedBy,
        updatedAt: serverTimestamp() as ThemeConfig["updatedAt"],
      });
    } catch (error) {
      throw handleError(error);
    }
  }
}

export const themeService = new ThemeService();
