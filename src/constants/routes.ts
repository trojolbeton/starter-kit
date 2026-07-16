export const ROUTES = {
  // Auth
  LOGIN: "/login",
  REGISTER: "/register",

  // Dashboard
  HOME: "/dashboard",
  PROFILE: "/dashboard/profile",
  NOTIFICATION: "/dashboard/notification",
  SETTINGS: "/dashboard/settings",
} as const;

export type AppRoute = (typeof ROUTES)[keyof typeof ROUTES];
