import { FirebaseError } from "firebase/app";
import { MESSAGES } from "@/constants/messages";

/**
 * Peta kode error Firebase ke pesan yang ramah pengguna.
 */
const FIREBASE_ERROR_MAP: Record<string, string> = {
  "auth/user-not-found": "Akun tidak ditemukan.",
  "auth/wrong-password": "Password salah.",
  "auth/email-already-in-use": "Email sudah terdaftar.",
  "auth/invalid-email": "Format email tidak valid.",
  "auth/weak-password": "Password minimal 6 karakter.",
  "auth/too-many-requests": "Terlalu banyak percobaan. Coba lagi nanti.",
  "auth/network-request-failed": MESSAGES.GENERAL.NETWORK_ERROR,
  "auth/popup-closed-by-user": "Login dibatalkan.",
  "auth/invalid-credential": "Email atau password salah.",
  "permission-denied": "Akses ditolak.",
  "not-found": MESSAGES.GENERAL.NOT_FOUND,
};

/**
 * Mengambil pesan error yang ramah pengguna dari berbagai jenis error.
 */
export const getErrorMessage = (error: unknown): string => {
  if (error instanceof FirebaseError) {
    return FIREBASE_ERROR_MAP[error.code] ?? MESSAGES.GENERAL.ERROR;
  }

  if (error instanceof Error) {
    return error.message || MESSAGES.GENERAL.ERROR;
  }

  return MESSAGES.GENERAL.ERROR;
};

/**
 * Handler error standar: log ke console dan lempar ulang.
 * Gunakan di service layer untuk konsistensi logging.
 */
export const handleError = (error: unknown, context?: string): never => {
  const message = getErrorMessage(error);
  console.error(`[${context ?? "Error"}]:`, error);
  throw new Error(message);
};
