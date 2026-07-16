"use client";

import { useState } from "react";
import { auth } from "@/firebase/config";
import { profileService } from "@/services/profileService";
import { useAuthStore } from "@/store/authStore";
import { getErrorMessage } from "@/utils/handleError";
import { EditProfileFormData } from "@/lib/validations";

interface UseProfileReturn {
  loading: boolean;
  error: string | null;
  updateDisplayName: (data: EditProfileFormData) => Promise<void>;
  updateAvatar: (file: File, onProgress?: (p: number) => void) => Promise<void>;
}

export const useProfile = (): UseProfileReturn => {
  const { user, setUser } = useAuthStore();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const updateDisplayName = async (data: EditProfileFormData): Promise<void> => {
    const firebaseUser = auth.currentUser;
    if (!firebaseUser || !user) return;

    setLoading(true);
    setError(null);
    try {
      await profileService.updateDisplayName(firebaseUser, data.displayName);
      setUser({ ...user, displayName: data.displayName });
    } catch (err) {
      setError(getErrorMessage(err));
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const updateAvatar = async (
    file: File,
    onProgress?: (p: number) => void
  ): Promise<void> => {
    const firebaseUser = auth.currentUser;
    if (!firebaseUser || !user) return;

    setLoading(true);
    setError(null);
    try {
      const photoURL = await profileService.updateAvatar(firebaseUser, file, onProgress);
      setUser({ ...user, photoURL });
    } catch (err) {
      setError(getErrorMessage(err));
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return { loading, error, updateDisplayName, updateAvatar };
};
