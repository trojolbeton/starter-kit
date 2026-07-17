import { getCollection, updateDocument, deleteDocument, orderBy } from "@/firebase/firestore";
import { User, UserRole } from "@/types/user";
import { handleError } from "@/utils/handleError";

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
   * Hapus user dari Firestore.
   * Catatan: ini hanya menghapus dokumen Firestore, bukan akun Firebase Auth.
   */
  async deleteUser(userId: string): Promise<void> {
    try {
      await deleteDocument(this.collection, userId);
    } catch (error) {
      throw handleError(error);
    }
  }
}

export const adminService = new AdminService();
