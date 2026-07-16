import { updateDocument } from "@/firebase/firestore";
import { uploadAvatar } from "@/firebase/storage";
import { updateUserProfile } from "@/firebase/auth";
import { userService } from "@/services/userService";
import { User, UserUpdateRequest } from "@/types/user";
import { getErrorMessage } from "@/utils/handleError";
import { User as FirebaseUser } from "firebase/auth";

const COLLECTION = "users";

export const profileService = {
  /**
   * Ambil profil pengguna berdasarkan UID.
   */
  async getProfile(uid: string): Promise<User | null> {
    try {
      return await userService.getById(uid);
    } catch (error) {
      throw new Error(getErrorMessage(error));
    }
  },

  /**
   * Update display name pengguna di Firebase Auth dan Firestore.
   */
  async updateDisplayName(
    firebaseUser: FirebaseUser,
    displayName: string
  ): Promise<void> {
    try {
      await updateUserProfile(firebaseUser, displayName);
      await updateDocument<UserUpdateRequest>(COLLECTION, firebaseUser.uid, {
        displayName,
      });
    } catch (error) {
      throw new Error(getErrorMessage(error));
    }
  },

  /**
   * Upload avatar baru dan update URL di Firebase Auth dan Firestore.
   */
  async updateAvatar(
    firebaseUser: FirebaseUser,
    file: File,
    onProgress?: (progress: number) => void
  ): Promise<string> {
    try {
      const photoURL = await uploadAvatar(firebaseUser.uid, file, onProgress);
      await updateUserProfile(firebaseUser, firebaseUser.displayName ?? "", photoURL);
      await updateDocument<UserUpdateRequest>(COLLECTION, firebaseUser.uid, {
        photoURL,
      });
      return photoURL;
    } catch (error) {
      throw new Error(getErrorMessage(error));
    }
  },
};
