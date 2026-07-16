// Deklarasi modul untuk CSS imports di TypeScript
// Menghilangkan false positive error saat import CSS files di layout.tsx
declare module "*.css" {
  const content: Record<string, string>;
  export default content;
}
