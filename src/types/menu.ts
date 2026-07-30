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
  /** Apakah menu tampil di bottom navigation */
  visible: boolean;
  /** Urutan tampil (ascending) */
  order: number;
}

/** Nama-nama icon yang tersedia untuk menu */
export type MenuIcon = "home" | "notification" | "profile" | "settings";
