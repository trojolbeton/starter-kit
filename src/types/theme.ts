import { Timestamp } from "firebase/firestore";

export interface ThemeConfig {
  /** Primary color dalam format hex, misal "#2563eb" */
  primaryColor: string;
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
  updatedBy?: string;
}

export interface ThemeShades {
  50: string;
  100: string;
  200: string;
  300: string;
  400: string;
  500: string;
  600: string;
  700: string;
  800: string;
  900: string;
}
