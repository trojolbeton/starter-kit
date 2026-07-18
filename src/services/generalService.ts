import { getDocument, setDocument } from "@/firebase/firestore";
import { handleError } from "@/utils/handleError";

/** Konfigurasi general aplikasi yang disimpan di Firestore settings/general */
export interface GeneralConfig {
  appName: string;
  /** Data URL base64 favicon (e.g. "data:image/png;base64,...") atau null */
  faviconDataUrl?: string | null;
  updatedBy?: string;
}

const COLLECTION = "settings";
const DOC_ID = "general";

const MAX_FAVICON_SIZE = 500 * 1024; // 500 KB

const ALLOWED_TYPES = [
  "image/x-icon",
  "image/vnd.microsoft.icon",
  "image/png",
  "image/svg+xml",
  "image/webp",
];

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
   * Konversi File favicon ke base64 data URL.
   * Validasi tipe dan ukuran dilakukan sebelum konversi.
   * Return data URL string (e.g. "data:image/png;base64,...")
   */
  async faviconToDataUrl(file: File): Promise<string> {
    if (!ALLOWED_TYPES.includes(file.type)) {
      throw new Error("Format tidak didukung. Gunakan .ico, .png, .svg, atau .webp");
    }

    if (file.size > MAX_FAVICON_SIZE) {
      throw new Error("Ukuran file maksimal 500 KB");
    }

    return new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = () => reject(new Error("Gagal membaca file"));
      reader.readAsDataURL(file);
    });
  }
}

export const generalService = new GeneralService();
export { MAX_FAVICON_SIZE, ALLOWED_TYPES };
