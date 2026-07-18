import { redirect } from "next/navigation";
import { ROUTES } from "@/constants/routes";

/**
 * @deprecated Route lama /admin/theme.
 * Redirect permanen ke /admin/settings/theme.
 */
export default function AdminThemeRedirectPage() {
  redirect(ROUTES.ADMIN_SETTINGS_THEME);
}
