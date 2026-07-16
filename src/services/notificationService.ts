import {
  getDocument,
  getCollection,
  addDocument,
  updateDocument,
  deleteDocument,
  where,
  orderBy,
} from "@/firebase/firestore";
import {
  Notification,
  NotificationCreateRequest,
  NotificationType,
  NotificationStatus,
} from "@/types/notification";
import { getErrorMessage } from "@/utils/handleError";

const COLLECTION = "notifications";

/** Payload lengkap untuk membuat notifikasi baru di Firestore. */
interface NotificationDocumentPayload extends NotificationCreateRequest {
  type: NotificationType;
  status: NotificationStatus;
  createdBy: string;
}

export const notificationService = {
  /**
   * Ambil satu notifikasi berdasarkan ID.
   */
  async getById(id: string): Promise<Notification | null> {
    try {
      return await getDocument<Notification>(COLLECTION, id);
    } catch (error) {
      throw new Error(getErrorMessage(error));
    }
  },

  /**
   * Ambil semua notifikasi milik user, diurutkan dari terbaru.
   */
  async getByUserId(userId: string): Promise<Notification[]> {
    try {
      return await getCollection<Notification>(COLLECTION, [
        where("userId", "==", userId),
        orderBy("createdAt", "desc"),
      ]);
    } catch (error) {
      throw new Error(getErrorMessage(error));
    }
  },

  /**
   * Ambil hanya notifikasi yang belum dibaca.
   */
  async getUnread(userId: string): Promise<Notification[]> {
    try {
      return await getCollection<Notification>(COLLECTION, [
        where("userId", "==", userId),
        where("status", "==", "unread"),
        orderBy("createdAt", "desc"),
      ]);
    } catch (error) {
      throw new Error(getErrorMessage(error));
    }
  },

  /**
   * Buat notifikasi baru.
   */
  async create(data: NotificationCreateRequest): Promise<void> {
    try {
      const payload: NotificationDocumentPayload = {
        ...data,
        type: data.type ?? "info",
        status: "unread",
        createdBy: data.userId,
      };
      await addDocument<NotificationDocumentPayload>(COLLECTION, payload);
    } catch (error) {
      throw new Error(getErrorMessage(error));
    }
  },

  /**
   * Tandai notifikasi sebagai sudah dibaca.
   */
  async markAsRead(id: string): Promise<void> {
    try {
      await updateDocument<{ status: NotificationStatus }>(COLLECTION, id, {
        status: "read",
      });
    } catch (error) {
      throw new Error(getErrorMessage(error));
    }
  },

  /**
   * Tandai semua notifikasi user sebagai sudah dibaca.
   */
  async markAllAsRead(userId: string): Promise<void> {
    try {
      const unread = await notificationService.getUnread(userId);
      await Promise.all(unread.map((n) => notificationService.markAsRead(n.id)));
    } catch (error) {
      throw new Error(getErrorMessage(error));
    }
  },

  /**
   * Hapus notifikasi berdasarkan ID.
   */
  async delete(id: string): Promise<void> {
    try {
      await deleteDocument(COLLECTION, id);
    } catch (error) {
      throw new Error(getErrorMessage(error));
    }
  },
};
