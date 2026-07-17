"use client";

import { Header } from "@/components/layout/Header";
import { Button } from "@/components/ui/Button";
import { Spinner } from "@/components/ui/Spinner";
import { EmptyState } from "@/components/shared/EmptyState";
import { NotificationItem } from "@/components/shared/NotificationItem";
import { useNotification } from "@/hooks/useNotification";
import { useTranslation } from "@/hooks/useTranslation";
import { Notification } from "@/types/notification";

export default function NotificationPage() {
  const { notifications, unreadCount, loading, error, markAsRead, markAllAsRead, refresh } =
    useNotification();
  const { t } = useTranslation();

  const handlePress = async (notification: Notification) => {
    if (notification.status === "unread") {
      await markAsRead(notification.id);
    }
  };

  return (
    <>
      <Header
        title={t("notification.title")}
        rightAction={
          unreadCount > 0 ? (
            <Button variant="ghost" size="sm" onClick={markAllAsRead}>
              {t("notification.markAllRead")}
            </Button>
          ) : undefined
        }
      />

      {loading && (
        <div className="flex justify-center py-12" aria-label={t("notification.loading")}>
          <Spinner size="md" className="text-gray-400 dark:text-gray-500" />
        </div>
      )}

      {!loading && error && (
        <div className="px-4 py-8 text-center">
          <p className="text-sm text-red-600 dark:text-red-400 mb-4">{t("notification.error")}</p>
          <Button variant="outline" size="sm" onClick={refresh}>
            {t("notification.retry")}
          </Button>
        </div>
      )}

      {!loading && !error && notifications.length === 0 && (
        <EmptyState
          title={t("notification.empty.title")}
          description={t("notification.empty.description")}
          icon={
            <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1} aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M14.857 17.082a23.848 23.848 0 0 0 5.454-1.31A8.967 8.967 0 0 1 18 9.75V9A6 6 0 0 0 6 9v.75a8.967 8.967 0 0 1-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 0 1-5.714 0m5.714 0a3 3 0 1 1-5.714 0" />
            </svg>
          }
        />
      )}

      {!loading && !error && notifications.length > 0 && (
        <ul>
          {notifications.map((notification) => (
            <li key={notification.id} className="border-b border-gray-100 dark:border-gray-700 last:border-0">
              <NotificationItem notification={notification} onPress={handlePress} />
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
