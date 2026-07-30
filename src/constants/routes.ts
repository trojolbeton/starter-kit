export const ROUTES = {
  // Auth
  LOGIN: "/login",
  REGISTER: "/register",
  FORGOT_PASSWORD: "/forgot-password",

  // Dashboard — route group (dashboard) tidak menjadi bagian URL
  HOME: "/dashboard",
  PROFILE: "/profile",
  NOTIFICATION: "/notification",
  SETTINGS: "/settings",

  // Admin — route group (admin) tidak menjadi bagian URL
  ADMIN_LOGIN: "/admin/login",
  ADMIN_USERS: "/admin/users",

  // Admin — Menu management
  ADMIN_MENUS: "/admin/menus",

  // Admin — Settings submenu
  ADMIN_SETTINGS_THEME: "/admin/settings/theme",
  ADMIN_SETTINGS_GENERAL: "/admin/settings/general",

  /**
   * @deprecated Gunakan ADMIN_SETTINGS_THEME.
   * Dijaga untuk backward compatibility redirect jika ada link lama.
   */
  ADMIN_THEME: "/admin/theme",
} as const;

export type AppRoute = (typeof ROUTES)[keyof typeof ROUTES];
