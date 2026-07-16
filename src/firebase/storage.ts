import {
  ref,
  uploadBytesResumable,
  getDownloadURL,
  deleteObject,
  UploadTaskSnapshot,
} from "firebase/storage";
import { storage } from "@/firebase/config";

/**
 * Callback progres upload (opsional).
 */
export type UploadProgressCallback = (progress: number) => void;

/**
 * Upload file ke Firebase Storage.
 * Mengembalikan download URL setelah upload selesai.
 *
 * @param path   - Path tujuan di Storage, misal: "avatars/userId.jpg"
 * @param file   - File yang akan diupload
 * @param onProgress - Callback opsional untuk memantau progres (0–100)
 */
export const uploadFile = async (
  path: string,
  file: File,
  onProgress?: UploadProgressCallback
): Promise<string> => {
  try {
    const storageRef = ref(storage, path);
    const uploadTask = uploadBytesResumable(storageRef, file);

    return await new Promise<string>((resolve, reject) => {
      uploadTask.on(
        "state_changed",
        (snapshot: UploadTaskSnapshot) => {
          if (onProgress) {
            const progress =
              (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
            onProgress(Math.round(progress));
          }
        },
        (error) => {
          console.error("uploadFile error:", error);
          reject(error);
        },
        async () => {
          const downloadURL = await getDownloadURL(uploadTask.snapshot.ref);
          resolve(downloadURL);
        }
      );
    });
  } catch (error) {
    console.error("uploadFile error:", error);
    throw error;
  }
};

/**
 * Upload avatar pengguna.
 * Path otomatis: avatars/{userId}/{filename}
 *
 * @param userId - UID pengguna
 * @param file   - File gambar
 * @param onProgress - Callback opsional progres
 */
export const uploadAvatar = async (
  userId: string,
  file: File,
  onProgress?: UploadProgressCallback
): Promise<string> => {
  const extension = file.name.split(".").pop();
  const path = `avatars/${userId}/avatar.${extension}`;
  return uploadFile(path, file, onProgress);
};

/**
 * Hapus file dari Firebase Storage berdasarkan path.
 *
 * @param path - Path file di Storage
 */
export const deleteFile = async (path: string): Promise<void> => {
  try {
    const storageRef = ref(storage, path);
    await deleteObject(storageRef);
  } catch (error) {
    console.error("deleteFile error:", error);
    throw error;
  }
};

/**
 * Ambil download URL dari path Storage.
 *
 * @param path - Path file di Storage
 */
export const getFileURL = async (path: string): Promise<string> => {
  try {
    const storageRef = ref(storage, path);
    return await getDownloadURL(storageRef);
  } catch (error) {
    console.error("getFileURL error:", error);
    throw error;
  }
};
