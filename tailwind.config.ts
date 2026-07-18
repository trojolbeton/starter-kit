import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      maxWidth: {
        mobile: "430px",
      },
      colors: {
        // Warna primary diarahkan ke CSS variables agar dapat diubah runtime
        // (tanpa rebuild) oleh admin panel nanti — lihat globals.css untuk nilai default.
        primary: {
          50: "var(--color-primary-50)",
          100: "var(--color-primary-100)",
          200: "var(--color-primary-200)",
          300: "var(--color-primary-300)",
          400: "var(--color-primary-400)",
          500: "var(--color-primary-500)",
          600: "var(--color-primary-600)",
          700: "var(--color-primary-700)",
          800: "var(--color-primary-800)",
          900: "var(--color-primary-900)",
        },
        // Warna font diarahkan ke CSS variable agar dapat diubah runtime oleh admin panel
        font: "var(--color-font)",
      },
    },
  },
  plugins: [],
};

export default config;
