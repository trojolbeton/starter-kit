import { getDocument, setDocument } from "@/firebase/firestore";
import { storage } from "@/firebase/config";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { handleError } from "@/utils/handleError";

/** Konfigurasi general aplikasi yang disimpan di Firestore settings/general */
export interface GeneralConfig {
  appName: string;
  faviconUrl?: string | null;
  updatedBy?: string;
}

const COLLECTION = "settings";
const DOC_ID = "general";

class GeneralService {
  /**
   * Ambil konfigurasi general dari Firestore.
   * Return null jika belum pernah dikonfigurasi.
   */
  async getConfig(): Promise<GeneralConfig | null> {
    try {
      const doc = await getDocument<GeneralConfig>(COLLECTION, DOC_ID);
      return doc;
    } catch (error) {
      throw handleError(error);
    }
  }

  /**
   * Simpan konfigurasi general ke Firestore.
   */
  async saveConfig(config: GeneralConfig): Promise<void> {
    try {
      await setDocument<GeneralConfig>(COLLECTION, DOC_ID, config);
    } catch (error) {
      throw handleError(error);
    }
  }

  /**
   * Upload favicon ke Firebase Storage dan return download URL.
   * File disimpan di path: settings/favicon/<filename>
   */
  async uploadFavicon(file: File): Promise<string> {
    try {
      const ext = file.name.split(".").pop() ?? "ico";
      const storageRef = ref(storage, `settings/favicon/favicon.${ext}`);
      await uploadBytes(storageRef, file);
      const url = await getDownloadURL(storageRef);
      return url;
    } catch (error) {
      throw handleError(error);
    }
  }
}

export const generalService = new GeneralService();
