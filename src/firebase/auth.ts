import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  sendPasswordResetEmail,
  updateProfile,
  GoogleAuthProvider,
  UserCredential,
  User,
} from "firebase/auth";
import { auth } from "@/firebase/config";

const googleProvider = new GoogleAuthProvider();

/**
 * Daftar akun baru dengan email dan password.
 */
export const registerWithEmail = async (
  email: string,
  password: string
): Promise<UserCredential> => {
  try {
    return await createUserWithEmailAndPassword(auth, email, password);
  } catch (error) {
    console.error("registerWithEmail error:", error);
    throw error;
  }
};

/**
 * Login dengan email dan password.
 */
export const loginWithEmail = async (
  email: string,
  password: string
): Promise<UserCredential> => {
  try {
    return await signInWithEmailAndPassword(auth, email, password);
  } catch (error) {
    console.error("loginWithEmail error:", error);
    throw error;
  }
};

/**
 * Login dengan akun Google via popup.
 */
export const loginWithGoogle = async (): Promise<UserCredential> => {
  try {
    return await signInWithPopup(auth, googleProvider);
  } catch (error) {
    console.error("loginWithGoogle error:", error);
    throw error;
  }
};

/**
 * Logout dari sesi aktif.
 */
export const logout = async (): Promise<void> => {
  try {
    await signOut(auth);
  } catch (error) {
    console.error("logout error:", error);
    throw error;
  }
};

/**
 * Kirim email reset password.
 */
export const resetPassword = async (email: string): Promise<void> => {
  try {
    await sendPasswordResetEmail(auth, email);
  } catch (error) {
    console.error("resetPassword error:", error);
    throw error;
  }
};

/**
 * Update display name dan foto profil pengguna.
 */
export const updateUserProfile = async (
  user: User,
  displayName: string,
  photoURL?: string
): Promise<void> => {
  try {
    await updateProfile(user, { displayName, photoURL: photoURL ?? null });
  } catch (error) {
    console.error("updateUserProfile error:", error);
    throw error;
  }
};
