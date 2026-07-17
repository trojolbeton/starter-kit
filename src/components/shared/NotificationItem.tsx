"use client";

import { Notification } from "@/types/notification";
import { formatRelativeTime } from "@/utils/formatDate";
import { Badge } from "@/components/ui/Badge";
import { cn } from "@/utils/cn";
import { useTranslation } from "@/hooks/useTranslation";

interface NotificationItemProps {
  notification: Notification;
  onPress?: (notification: Notification) => void;
}

const typeBadgeVariant = {
  info: "info",
  success: "success",
  warning: "warning",
  error: "danger",
} as const;

export const NotificationItem = ({
  notification,
  onPress,
}: NotificationItemProps) => {
  const { t } = useTranslation();
  const isUnread = notification.status === "unread";

  const typeLabel = {
    info: t("notification.badge.info"),
    success: t("notification.badge.success"),
    warning: t("notification.badge.warning"),
    error: t("notification.badge.error"),
  } as const;

  return (
    <button
      type="button"
      onClick={() => onPress?.(notification)}
      className={cn(
        "w-full text-left px-4 py-3 flex items-start gap-3 transition-colors",
        isUnread ? "bg-primary-50 hover:bg-primary-100 dark:bg-primary-900/20 dark:hover:bg-primary-900/30" : "hover:bg-gray-50 dark:hover:bg-gray-800/50"
      )}
    >
      {isUnread && (
        <span
        aria-label={t("notification.unread")}
          className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-primary-500"
        />
      )}
      {!isUnread && <span className="mt-1.5 h-2 w-2 shrink-0" />}

      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between gap-2 mb-1">
          <p
            className={cn(
              "text-sm truncate",
              isUnread ? "font-semibold text-gray-900 dark:text-gray-100" : "font-medium text-gray-700 dark:text-gray-300"
            )}
          >
            {notification.title}
          </p>
          <Badge variant={typeBadgeVariant[notification.type]}>
            {typeLabel[notification.type]}
          </Badge>
        </div>
        <p className="text-sm text-gray-500 dark:text-gray-400 line-clamp-2">{notification.message}</p>
        <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">
          {formatRelativeTime(notification.createdAt)}
        </p>
      </div>
    </button>
  );
};
