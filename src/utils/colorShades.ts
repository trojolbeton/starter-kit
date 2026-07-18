import { ThemeShades } from "@/types/theme";

/** Konversi hex ke HSL (H: 0-360, S: 0-100, L: 0-100) */
function hexToHsl(hex: string): [number, number, number] {
  const r = parseInt(hex.slice(1, 3), 16) / 255;
  const g = parseInt(hex.slice(3, 5), 16) / 255;
  const b = parseInt(hex.slice(5, 7), 16) / 255;

  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const l = (max + min) / 2;

  if (max === min) return [0, 0, Math.round(l * 100)];

  const d = max - min;
  const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);

  let h = 0;
  switch (max) {
    case r:
      h = ((g - b) / d + (g < b ? 6 : 0)) / 6;
      break;
    case g:
      h = ((b - r) / d + 2) / 6;
      break;
    case b:
      h = ((r - g) / d + 4) / 6;
      break;
  }

  return [Math.round(h * 360), Math.round(s * 100), Math.round(l * 100)];
}

/** Konversi HSL ke hex */
function hslToHex(h: number, s: number, l: number): string {
  const sNorm = s / 100;
  const lNorm = l / 100;

  const c = (1 - Math.abs(2 * lNorm - 1)) * sNorm;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = lNorm - c / 2;

  let r = 0, g = 0, b = 0;

  if (h < 60) { r = c; g = x; b = 0; }
  else if (h < 120) { r = x; g = c; b = 0; }
  else if (h < 180) { r = 0; g = c; b = x; }
  else if (h < 240) { r = 0; g = x; b = c; }
  else if (h < 300) { r = x; g = 0; b = c; }
  else { r = c; g = 0; b = x; }

  const toHex = (n: number) =>
    Math.round((n + m) * 255).toString(16).padStart(2, "0");

  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}

/**
 * Generate 9 shade warna (50–900) dari satu hex input.
 * Shade 500 adalah warna itu sendiri, shade lebih kecil lebih terang,
 * shade lebih besar lebih gelap.
 *
 * @param hex - Warna dasar dalam format hex, misal "#2563eb"
 * @returns ThemeShades dengan 9 shade
 */
export function generateShades(hex: string): ThemeShades {
  const [h, s] = hexToHsl(hex);

  // Nilai lightness per shade — mengikuti pola Tailwind
  const lightnessMap: Record<keyof ThemeShades, number> = {
    50: 97,
    100: 93,
    200: 86,
    300: 74,
    400: 60,
    500: 47,
    600: 38,
    700: 30,
    800: 23,
    900: 17,
  };

  const result = {} as ThemeShades;
  for (const [shade, lightness] of Object.entries(lightnessMap)) {
    result[Number(shade) as keyof ThemeShades] = hslToHex(h, s, lightness);
  }

  return result;
}

/**
 * Terapkan ThemeShades ke CSS variables di document root.
 * Dipanggil oleh ThemeProvider saat aplikasi load atau tema berubah.
 */
export function applyThemeShades(shades: ThemeShades): void {
  const root = document.documentElement;
  const entries: Array<[keyof ThemeShades, string]> = [
    [50, shades[50]],
    [100, shades[100]],
    [200, shades[200]],
    [300, shades[300]],
    [400, shades[400]],
    [500, shades[500]],
    [600, shades[600]],
    [700, shades[700]],
    [800, shades[800]],
    [900, shades[900]],
  ];
  for (const [shade, value] of entries) {
    root.style.setProperty(`--color-primary-${shade}`, value);
  }
}

/**
 * Terapkan warna font ke CSS variable --color-font-custom di document root.
 * Nilai ini hanya berlaku di light mode — dark mode selalu override ke warna
 * terang via class .dark di globals.css, sehingga inline style tidak menimpa.
 *
 * @param color - Warna font dalam format hex, misal "#111827"
 */
export function applyFontColor(color: string): void {
  document.documentElement.style.setProperty("--color-font-custom", color);
}
