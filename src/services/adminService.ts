import {
  getCollection,
  updateDocument,
  deleteDocument,
  setDocument,
  orderBy,
} from "@/firebase/firestore";
import { auth } from "@/firebase/config";
import { User, UserRole } from "@/types/user";
import { handleError } from "@/utils/handleError";

/** Payload untuk membuat user baru via Firebase Auth REST API. */
export interface CreateUserPayload {
  email: string;
  password: string;
  displayName: string;
  role: UserRole;
}

/** Data yang disimpan ke Firestore saat buat user baru. */
type UserFirestoreData = {
  email: string;
  displayName: string;
  photoURL: string | null;
  role: UserRole;
  createdBy: string;
};

class AdminService {
  private readonly collection = "users";

  /**
   * Ambil semua user, diurutkan berdasarkan createdAt descending.
   */
  async getAllUsers(): Promise<User[]> {
    try {
      return await getCollection<User>(this.collection, [
        orderBy("createdAt", "desc"),
      ]);
    } catch (error) {
      throw handleError(error);
    }
  }

  /**
   * Lookup UID dari email menggunakan idToken admin yang sedang login.
   * Digunakan saat email sudah terdaftar di Firebase Auth (EMAIL_EXISTS).
   */
  private async lookupUidByEmail(
    email: string,
    apiKey: string
  ): Promise<string | null> {
    const adminUser = auth.currentUser;
    if (!adminUser) return null;

    const idToken = await adminUser.getIdToken();

    const res = await fetch(
      `https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=${apiKey}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ idToken, email: [email] }),
      }
    );

    if (!res.ok) return null;

    const data = (await res.json()) as {
      users?: Array<{ localId: string }>;
    };

    return data.users?.[0]?.localId ?? null;
  }

  /**
   * Buat user baru via Firebase Auth REST API, lalu simpan profil ke Firestore.
   * Jika email sudah terdaftar, lookup UID via idToken admin dan upsert profil.
   */
  async createUser(payload: CreateUserPayload): Promise<User> {
    try {
      const apiKey = process.env.NEXT_PUBLIC_FIREBASE_API_KEY;
      if (!apiKey) throw new Error("Firebase API key tidak tersedia.");

      // 1. Buat akun Firebase Auth via REST API
      const res = await fetch(
        `https://identitytoolkit.googleapis.com/v1/accounts:signUp?key=${apiKey}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            email: payload.email,
            password: payload.password,
            returnSecureToken: true,
          }),
        }
      );

      let uid: string;

      if (!res.ok) {
        const errBody = (await res.json()) as {
          error?: { message?: string };
        };
        const code = errBody?.error?.message ?? "UNKNOWN_ERROR";

        if (code !== "EMAIL_EXISTS") {
          throw new Error(code);
        }

        // Email sudah ada — lookup UID via accounts:lookup dengan idToken admin
        const existingUid = await this.lookupUidByEmail(payload.email, apiKey);
        if (!existingUid) {
          throw new Error("EMAIL_EXISTS");
        }
        uid = existingUid;
      } else {
        const data = (await res.json()) as { localId: string; idToken: string };
        uid = data.localId;

        // Update displayName via Firebase Auth REST API (hanya untuk akun baru)
        await fetch(
          `https://identitytoolkit.googleapis.com/v1/accounts:update?key=${apiKey}`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              idToken: data.idToken,
              displayName: payload.displayName,
              returnSecureToken: false,
            }),
          }
        );
      }

      // 2. Upsert dokumen user ke Firestore
      const firestoreData: UserFirestoreData = {
        email: payload.email,
        displayName: payload.displayName,
        photoURL: null,
        role: payload.role,
        createdBy: "admin",
      };

      await setDocument<UserFirestoreData>(this.collection, uid, firestoreData);

      return {
        id: uid,
        ...firestoreData,
        createdAt: null as unknown as User["createdAt"],
        updatedAt: null as unknown as User["updatedAt"],
      };
    } catch (error) {
      throw handleError(error);
    }
  }

  /**
   * Update role user.
   */
  async updateUserRole(userId: string, role: UserRole): Promise<void> {
    try {
      await updateDocument<User>(this.collection, userId, { role });
    } catch (error) {
      throw handleError(error);
    }
  }

  /**
   * Hapus user dari Firebase Authentication (via API route server-side)
   * dan dokumen dari Firestore.
   */
  async deleteUser(userId: string): Promise<void> {
    try {
      const adminUser = auth.currentUser;
      if (!adminUser) throw new Error("Admin tidak terautentikasi.");

      // 1. Dapatkan idToken admin untuk verifikasi server-side
      const idToken = await adminUser.getIdToken();

      // 2. Hapus akun dari Firebase Authentication via API route (Admin SDK)
      const res = await fetch(`/api/admin/users/${userId}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${idToken}`,
        },
      });

      if (!res.ok) {
        const body = (await res.json()) as { error?: string };
        throw new Error(body.error ?? "Gagal menghapus akun.");
      }

      // 3. Hapus dokumen dari Firestore
      await deleteDocument(this.collection, userId);
    } catch (error) {
      throw handleError(error);
    }
  }
}

export const adminService = new AdminService();
