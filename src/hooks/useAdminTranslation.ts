import { useAdminUiStore } from "@/store/adminUiStore";
import { translations, TranslationKey } from "@/constants/i18n";

/**
 * Hook terjemahan khusus admin panel.
 * Membaca bahasa dari adminUiStore (key "admin-preferences") sehingga
 * independen dari preferensi bahasa client app.
 *
 * @example
 * const { t, language, setLanguage } = useAdminTranslation();
 * t("admin.users.title") // → "Manajemen Pengguna" atau "User Management"
 */
export const useAdminTranslation = () => {
  const language = useAdminUiStore((state) => state.language);
  const setLanguage = useAdminUiStore((state) => state.setLanguage);

  const t = (key: TranslationKey): string => {
    return translations[language][key];
  };

  return { t, language, setLanguage };
};
