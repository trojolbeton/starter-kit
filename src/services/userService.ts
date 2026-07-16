import {
  getDocument,
  getCollection,
  setDocument,
  updateDocument,
  deleteDocument,
  where,
} from "@/firebase/firestore";
import { User, UserCreateRequest, UserRole, UserUpdateRequest } from "@/types/user";
import { getErrorMessage } from "@/utils/handleError";

const COLLECTION = "users";

/** Payload lengkap untuk membuat user baru di Firestore. */
interface UserDocumentPayload extends UserCreateRequest {
  role: UserRole;
  photoURL: string | null;
  createdBy: string;
}

export const userService = {
  /**
   * Ambil user berdasarkan UID.
   */
  async getById(uid: string): Promise<User | null> {
    try {
      return await getDocument<User>(COLLECTION, uid);
    } catch (error) {
      throw new Error(getErrorMessage(error));
    }
  },

  /**
   * Ambil semua user (admin only).
   */
  async getAll(): Promise<User[]> {
    try {
      return await getCollection<User>(COLLECTION);
    } catch (error) {
      throw new Error(getErrorMessage(error));
    }
  },

  /**
   * Ambil user berdasarkan email.
   */
  async getByEmail(email: string): Promise<User | null> {
    try {
      const results = await getCollection<User>(COLLECTION, [
        where("email", "==", email),
      ]);
      return results[0] ?? null;
    } catch (error) {
      throw new Error(getErrorMessage(error));
    }
  },

  /**
   * Buat dokumen user baru di Firestore.
   * Menggunakan UID Firebase Auth sebagai document ID.
   */
  async create(uid: string, data: UserCreateRequest): Promise<void> {
    try {
      const payload: UserDocumentPayload = {
        ...data,
        role: data.role ?? "user",
        photoURL: data.photoURL ?? null,
        createdBy: uid,
      };
      await setDocument<UserDocumentPayload>(COLLECTION, uid, payload);
    } catch (error) {
      throw new Error(getErrorMessage(error));
    }
  },

  /**
   * Update sebagian data user.
   */
  async update(uid: string, data: UserUpdateRequest): Promise<void> {
    try {
      await updateDocument<UserUpdateRequest>(COLLECTION, uid, data);
    } catch (error) {
      throw new Error(getErrorMessage(error));
    }
  },

  /**
   * Hapus user dari Firestore.
   */
  async delete(uid: string): Promise<void> {
    try {
      await deleteDocument(COLLECTION, uid);
    } catch (error) {
      throw new Error(getErrorMessage(error));
    }
  },
};
