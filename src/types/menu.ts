/**
 * Konfigurasi satu item menu di bottom navigation.
 * Data disimpan di Firestore collection `settings/menus/items/{id}`.
 */
export interface MenuConfig {
  /** ID unik menu — sama dengan key route, misal "dashboard", "notification" */
  id: string;
  /** Path URL menu, misal "/dashboard" */
  route: string;
  /** Label default (bahasa Indonesia) */
  labelId: string;
  /** Label default (bahasa Inggris) */
  labelEn: string;
  /** Nama icon — digunakan untuk render icon yang sudah didefinisikan */
  icon: MenuIcon;
  /** Apakah menu tampil di quick menu beranda */
  visible: boolean;
  /** Apakah menu tampil di bottom navigation (taskbar) */
  showInTaskbar?: boolean;
  /** Urutan tampil (ascending) */
  order: number;
  /**
   * Menu default tidak bisa dinonaktifkan oleh admin.
   * Toggle visible akan di-disable di halaman menu management.
   */
  isDefault?: boolean;
}

/**
 * Nama-nama icon yang tersedia untuk menu.
 * Semua icon menggunakan Heroicons outline SVG (inline).
 */
export type MenuIcon =
  | "home"
  | "notification"
  | "profile"
  | "settings"
  | "chart"
  | "document"
  | "calendar"
  | "users"
  | "star"
  | "grid"
  | "map"
  | "heart"
  | "bookmark"
  | "shield"
  | "briefcase"
  | "search"
  | "chat"
  | "globe"
  | "tag"
  | "clipboard"
  | "arrow-right"
  | "link"
  | "shopping-cart"
  | "credit-card"
  | "gift"
  | "photo"
  | "play"
  | "share"
  | "flag"
  | "trophy"
  | "list"
  | "inbox"
  | "lock"
  | "key"
  | "archive"
  | "building"
  | "academic-cap"
  | "wrench"
  | "fire"
  | "envelope"
  | "camera"
  | "cube"
  | "light-bulb"
  | "sparkles"
  | "truck"
  | "wallet"
  | "phone"
  | "qr-code"
  | "chart-pie"
  | "table-cells";
