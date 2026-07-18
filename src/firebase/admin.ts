import { initializeApp, getApps, cert, ServiceAccount } from "firebase-admin/app";
import { getAuth, Auth } from "firebase-admin/auth";

/**
 * Inisialisasi Firebase Admin SDK (server-side only).
 * Menggunakan lazy initialization — tidak dieksekusi saat build time.
 *
 * Credentials diambil dari environment variable FIREBASE_SERVICE_ACCOUNT_KEY
 * yang berisi JSON service account dari Firebase Console.
 */
function getAdminAuth(): Auth {
  if (getApps().length > 0) {
    return getAuth(getApps()[0]!);
  }

  const serviceAccountJson = process.env.FIREBASE_SERVICE_ACCOUNT_KEY;
  if (!serviceAccountJson) {
    throw new Error(
      "FIREBASE_SERVICE_ACCOUNT_KEY environment variable tidak ditemukan."
    );
  }

  const serviceAccount = JSON.parse(serviceAccountJson) as ServiceAccount;

  const app = initializeApp({
    credential: cert(serviceAccount),
  });

  return getAuth(app);
}

/**
 * Gunakan fungsi ini di dalam handler (bukan di module level)
 * agar inisialisasi hanya terjadi saat runtime, bukan saat build.
 */
export { getAdminAuth };
