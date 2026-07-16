"use client";

import { useEffect, useState } from "react";
import { notificationService } from "@/services/notificationService";
import { useAuthStore } from "@/store/authStore";
import { getErrorMessage } from "@/utils/handleError";
import { Notification } from "@/types/notification";

interface UseNotificationReturn {
  notifications: Notification[];
  unreadCount: number;
  loading: boolean;
  error: string | null;
  markAsRead: (id: string) => Promise<void>;
  markAllAsRead: () => Promise<void>;
  refresh: () => void;
}

export const useNotification = (): UseNotificationReturn => {
  const { user } = useAuthStore();
  const userId = user?.id;
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (!userId) return;

    let cancelled = false;

    const fetch = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await notificationService.getByUserId(userId);
        if (!cancelled) setNotifications(data);
      } catch (err) {
        if (!cancelled) setError(getErrorMessage(err));
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    void fetch();
    return () => { cancelled = true; };
  }, [userId, tick]);

  const markAsRead = async (id: string): Promise<void> => {
    try {
      await notificationService.markAsRead(id);
      setNotifications((prev) =>
        prev.map((n) => (n.id === id ? { ...n, status: "read" as const } : n))
      );
    } catch (err) {
      setError(getErrorMessage(err));
    }
  };

  const markAllAsRead = async (): Promise<void> => {
    if (!userId) return;
    try {
      await notificationService.markAllAsRead(userId);
      setNotifications((prev) => prev.map((n) => ({ ...n, status: "read" as const })));
    } catch (err) {
      setError(getErrorMessage(err));
    }
  };

  const unreadCount = notifications.filter((n) => n.status === "unread").length;

  return {
    notifications,
    unreadCount,
    loading,
    error,
    markAsRead,
    markAllAsRead,
    refresh: () => setTick((t) => t + 1),
  };
};
