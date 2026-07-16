import {
  collection,
  doc,
  getDoc,
  getDocs,
  addDoc,
  setDoc,
  updateDoc,
  deleteDoc,
  query,
  where,
  orderBy,
  limit,
  DocumentData,
  DocumentReference,
  CollectionReference,
  QueryConstraint,
  WithFieldValue,
  UpdateData,
  serverTimestamp,
  Timestamp,
} from "firebase/firestore";
import { db } from "@/firebase/config";

/**
 * Ambil satu dokumen berdasarkan ID.
 */
export const getDocument = async <T extends DocumentData>(
  collectionName: string,
  docId: string
): Promise<(T & { id: string }) | null> => {
  try {
    const ref = doc(db, collectionName, docId);
    const snapshot = await getDoc(ref);
    if (!snapshot.exists()) return null;
    return { id: snapshot.id, ...snapshot.data() } as T & { id: string };
  } catch (error) {
    console.error("getDocument error:", error);
    throw error;
  }
};

/**
 * Ambil semua dokumen dalam sebuah collection.
 */
export const getCollection = async <T extends DocumentData>(
  collectionName: string,
  constraints: QueryConstraint[] = []
): Promise<(T & { id: string })[]> => {
  try {
    const ref = collection(db, collectionName) as CollectionReference<T>;
    const q = constraints.length > 0 ? query(ref, ...constraints) : ref;
    const snapshot = await getDocs(q);
    return snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
  } catch (error) {
    console.error("getCollection error:", error);
    throw error;
  }
};

/**
 * Tambah dokumen baru dengan ID otomatis.
 */
export const addDocument = async <T extends DocumentData>(
  collectionName: string,
  data: WithFieldValue<T>
): Promise<DocumentReference<T>> => {
  try {
    const ref = collection(db, collectionName) as CollectionReference<T>;
    return await addDoc(ref, {
      ...data,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    console.error("addDocument error:", error);
    throw error;
  }
};

/**
 * Set dokumen dengan ID tertentu (overwrite jika sudah ada).
 */
export const setDocument = async <T extends DocumentData>(
  collectionName: string,
  docId: string,
  data: WithFieldValue<T>
): Promise<void> => {
  try {
    const ref = doc(db, collectionName, docId) as DocumentReference<T>;
    await setDoc(ref, {
      ...data,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    console.error("setDocument error:", error);
    throw error;
  }
};

/**
 * Update sebagian field dokumen yang sudah ada.
 */
export const updateDocument = async <T extends DocumentData>(
  collectionName: string,
  docId: string,
  data: UpdateData<T>
): Promise<void> => {
  try {
    const ref = doc(db, collectionName, docId) as DocumentReference<T>;
    await updateDoc(ref, {
      ...data,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    console.error("updateDocument error:", error);
    throw error;
  }
};

/**
 * Hapus dokumen berdasarkan ID.
 */
export const deleteDocument = async (
  collectionName: string,
  docId: string
): Promise<void> => {
  try {
    const ref = doc(db, collectionName, docId);
    await deleteDoc(ref);
  } catch (error) {
    console.error("deleteDocument error:", error);
    throw error;
  }
};

// Re-export Firestore query helpers agar service layer tidak perlu import langsung dari firebase/firestore
export { where, orderBy, limit, serverTimestamp, Timestamp };
