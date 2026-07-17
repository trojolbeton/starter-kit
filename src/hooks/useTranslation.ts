import { useUiStore } from "@/store/uiStore";
import { translations, TranslationKey } from "@/constants/i18n";

/**
 * Hook untuk mengakses terjemahan UI berdasarkan bahasa aktif.
 * Bahasa diambil dari uiStore yang sudah dipersist ke localStorage.
 *
 * @example
 * const { t } = useTranslation();
 * t("dashboard.title") // → "Beranda" atau "Home"
 */
export const useTranslation = () => {
  const language = useUiStore((state) => state.language);

  const t = (key: TranslationKey): string => {
    return translations[language][key];
  };

  return { t, language };
};
