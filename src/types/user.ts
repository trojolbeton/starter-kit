import { Timestamp } from "firebase/firestore";

export interface User {
  id: string;
  email: string;
  displayName: string;
  photoURL: string | null;
  role: UserRole;
  createdAt: Timestamp;
  updatedAt: Timestamp;
  createdBy: string;
}

export type UserRole = "admin" | "user";

export interface UserCreateRequest {
  email: string;
  displayName: string;
  photoURL?: string | null;
  role?: UserRole;
}

export interface UserUpdateRequest {
  displayName?: string;
  photoURL?: string | null;
}
