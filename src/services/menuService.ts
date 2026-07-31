import {
  getDocument,
  setDocument,
  getCollection,
  updateDocument,
  deleteDocument,
} from "@/firebase/firestore";
import { MenuConfig } from "@/types/menu";
import { handleError } from "@/utils/handleError";
import { ROUTES } from "@/constants/routes";

const SETTINGS_COLLECTION = "settings";
const MENUS_DOC = "menus";
const ITEMS_COLLECTION = "items";

/** Path sub-collection: settings/menus/items */
const itemsPath = `${SETTINGS_COLLECTION}/${MENUS_DOC}/${ITEMS_COLLECTION}`;

/**
 * Data default menu jika collection masih kosong.
 * Urutan dan visibilitas mengikuti konfigurasi awal bottom navigation.
 */
const DEFAULT_MENUS: Omit<MenuConfig, "id">[] = [
  {
    route: ROUTES.HOME,
    labelId: "Beranda",
    labelEn: "Home",
    icon: "home",
    visible: true,
    showInTaskbar: true,
    order: 1,
    isDefault: true,
  },
  {
    route: ROUTES.NOTIFICATION,
    labelId: "Notifikasi",
    labelEn: "Notifications",
    icon: "notification",
    visible: true,
    showInTaskbar: true,
    order: 2,
    isDefault: true,
  },
  {
    route: ROUTES.PROFILE,
    labelId: "Profil",
    labelEn: "Profile",
    icon: "profile",
    visible: true,
    showInTaskbar: true,
    order: 3,
    isDefault: true,
  },
  {
    route: ROUTES.SETTINGS,
    labelId: "Pengaturan",
    labelEn: "Settings",
    icon: "settings",
    visible: true,
    showInTaskbar: true,
    order: 4,
    isDefault: true,
  },
];

/** ID tetap untuk setiap menu agar mudah di-update */
const MENU_IDS: Record<string, string> = {
  [ROUTES.HOME]: "dashboard",
  [ROUTES.NOTIFICATION]: "notification",
  [ROUTES.PROFILE]: "profile",
  [ROUTES.SETTINGS]: "settings",
};

class MenuService {
  /**
   * Ambil semua konfigurasi menu dari Firestore.
   * Jika collection kosong, seed data default terlebih dahulu.
   */
  async getMenus(): Promise<MenuConfig[]> {
    try {
      const items = await getCollection<MenuConfig>(itemsPath);

      if (items.length === 0) {
        await this.seedDefaults();
        return await getCollection<MenuConfig>(itemsPath);
      }

      // Normalisasi: pastikan field isDefault sesuai DEFAULT_MENUS
      // untuk menangani dokumen lama yang dibuat sebelum field ini ditambahkan
      const defaultMap = new Map(
        DEFAULT_MENUS.map((m) => {
          const id = MENU_IDS[m.route] ?? m.route.replace("/", "");
          return [id, m.isDefault ?? false];
        })
      );
      const normalized = items.map((item) =>
        defaultMap.has(item.id)
          ? { ...item, isDefault: defaultMap.get(item.id) }
          : item
      );

      return normalized.sort((a, b) => a.order - b.order);
    } catch (error) {
      throw handleError(error);
    }
  }

  /**
   * Ambil satu menu berdasarkan ID.
   */
  async getMenu(id: string): Promise<MenuConfig | null> {
    try {
      return await getDocument<MenuConfig>(itemsPath, id);
    } catch (error) {
      throw handleError(error);
    }
  }

  /**
   * Tambah menu baru ke Firestore.
   * ID di-generate otomatis dari route (strip leading slash + replace non-alphanumeric).
   */
  async addMenu(data: Omit<MenuConfig, "id">): Promise<MenuConfig> {
    try {
      // Generate ID dari route, misal "/laporan" → "laporan"
      const generatedId = data.route
        .replace(/^\//, "")
        .replace(/[^a-z0-9]/gi, "-")
        .toLowerCase();

      // Cek apakah ID sudah dipakai
      const existing = await getDocument<MenuConfig>(itemsPath, generatedId);
      if (existing) {
        throw new Error(`Menu dengan route "${data.route}" sudah ada.`);
      }

      await setDocument<Omit<MenuConfig, "id">>(itemsPath, generatedId, data);
      return { ...data, id: generatedId };
    } catch (error) {
      throw handleError(error);
    }
  }

  /**
   * Hapus menu berdasarkan ID.
   * Menu default (isDefault: true) tidak boleh dihapus.
   */
  async deleteMenu(id: string): Promise<void> {
    try {
      await deleteDocument(itemsPath, id);
    } catch (error) {
      throw handleError(error);
    }
  }

  /**
   * Update visibilitas dan urutan sebuah menu.
   */
  async updateMenu(
    id: string,
    data: Pick<MenuConfig, "visible" | "order" | "showInTaskbar">
  ): Promise<void> {
    try {
      await updateDocument<MenuConfig>(itemsPath, id, data);
    } catch (error) {
      throw handleError(error);
    }
  }

  /**
   * Simpan semua perubahan menu sekaligus (batch update).
   * Dipanggil saat admin klik "Simpan" di halaman menu management.
   */
  async saveMenus(menus: MenuConfig[]): Promise<void> {
    try {
      await Promise.all(
        menus.map((menu) =>
          updateDocument<MenuConfig>(itemsPath, menu.id, {
            visible: menu.visible,
            showInTaskbar: menu.showInTaskbar ?? false,
            order: menu.order,
          })
        )
      );
    } catch (error) {
      throw handleError(error);
    }
  }

  /**
   * Seed data default ke Firestore jika collection masih kosong.
   */
  private async seedDefaults(): Promise<void> {
    try {
      await Promise.all(
        DEFAULT_MENUS.map((menu) => {
          const id = MENU_IDS[menu.route] ?? menu.route.replace("/", "");
          return setDocument<Omit<MenuConfig, "id">>(itemsPath, id, menu);
        })
      );
    } catch (error) {
      throw handleError(error);
    }
  }
}

export const menuService = new MenuService();
