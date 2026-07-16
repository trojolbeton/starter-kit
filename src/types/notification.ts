import { Timestamp } from "firebase/firestore";

export type NotificationStatus = "read" | "unread";

export type NotificationType = "info" | "warning" | "success" | "error";

export interface Notification {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: NotificationType;
  status: NotificationStatus;
  createdAt: Timestamp;
  updatedAt: Timestamp;
  createdBy: string;
}

export interface NotificationCreateRequest {
  userId: string;
  title: string;
  message: string;
  type?: NotificationType;
}
