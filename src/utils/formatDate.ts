import { Timestamp } from "firebase/firestore";

/**
 * Format Timestamp Firestore atau Date ke string tanggal lokal Indonesia.
 * Contoh output: "16 Juli 2026"
 */
export const formatDate = (
  value: Timestamp | Date | null | undefined
): string => {
  if (!value) return "-";

  const date = value instanceof Timestamp ? value.toDate() : value;

  return date.toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
};

/**
 * Format ke tanggal dan waktu.
 * Contoh output: "16 Juli 2026, 10:30"
 */
export const formatDateTime = (
  value: Timestamp | Date | null | undefined
): string => {
  if (!value) return "-";

  const date = value instanceof Timestamp ? value.toDate() : value;

  return date.toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

/**
 * Format ke waktu relatif.
 * Contoh output: "2 jam yang lalu", "3 hari yang lalu"
 */
export const formatRelativeTime = (
  value: Timestamp | Date | null | undefined
): string => {
  if (!value) return "-";

  const date = value instanceof Timestamp ? value.toDate() : value;
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffSeconds = Math.floor(diffMs / 1000);
  const diffMinutes = Math.floor(diffSeconds / 60);
  const diffHours = Math.floor(diffMinutes / 60);
  const diffDays = Math.floor(diffHours / 24);

  if (diffSeconds < 60) return "Baru saja";
  if (diffMinutes < 60) return `${diffMinutes} menit yang lalu`;
  if (diffHours < 24) return `${diffHours} jam yang lalu`;
  if (diffDays < 7) return `${diffDays} hari yang lalu`;

  return formatDate(date);
};
