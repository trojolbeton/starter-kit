import { Timestamp } from "firebase/firestore";

/**
 * Field standar yang wajib ada di setiap dokumen Firestore.
 */
export interface BaseDocument {
  id: string;
  createdAt: Timestamp;
  updatedAt: Timestamp;
  createdBy: string;
}

/**
 * State loading dan error yang umum digunakan di komponen.
 */
export interface AsyncState {
  loading: boolean;
  error: string | null;
}

/**
 * Response standar dari service layer.
 */
export type ServiceResult<T> =
  | { success: true; data: T }
  | { success: false; error: string };
