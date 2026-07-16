/**
 * Utility untuk menggabungkan class Tailwind secara kondisional.
 * Ringan tanpa dependency tambahan (tidak perlu clsx/tailwind-merge).
 *
 * Contoh:
 *   cn("px-4 py-2", isActive && "bg-blue-500", "rounded")
 */
export const cn = (...classes: (string | boolean | null | undefined)[]): string => {
  return classes.filter(Boolean).join(" ");
};
