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
} as const;

export type AppRoute = (typeof ROUTES)[keyof typeof ROUTES];
