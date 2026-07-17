import { getCollection, updateDocument, orderBy } from "@/firebase/firestore";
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
}

export const adminService = new AdminService();
