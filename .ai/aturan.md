# ATURAN PROYEK

## Tujuan Proyek

Membangun Starter Kit Web Mobile menggunakan:

* Next.js (App Router)
* TypeScript
* Tailwind CSS
* Firebase Authentication
* Firestore
* Firebase Storage
* Zustand

Aplikasi harus mobile-first dan dapat digunakan kembali sebagai template proyek baru.

---

# Prinsip Utama

1. Semua kode harus menggunakan TypeScript.
2. Hindari penggunaan `any`.
3. Gunakan App Router Next.js.
4. Gunakan Functional Component.
5. Gunakan React Hooks.
6. Selalu prioritaskan clean code dan maintainability.
7. Setiap fitur baru harus mudah di-maintain dan scalable.
8. Hindari duplikasi kode (DRY Principle).
9. Pisahkan business logic dari UI.
10. Selalu gunakan async/await dibanding promise chaining.

---

# Standar UI

## Mobile First

Semua halaman harus dirancang untuk layar mobile terlebih dahulu.

Target lebar:

```css
max-width: 430px;
```

Container utama:

```tsx
className="mx-auto max-w-[430px] min-h-screen"
```

---

## Komponen UI

Komponen harus reusable.

Contoh:

```text
components/
├── ui/
├── forms/
├── layout/
└── shared/
```

Jangan membuat UI langsung di page jika dapat dijadikan komponen reusable.

---

# Struktur Folder

```text
src/
├── app/
├── components/
├── firebase/
├── hooks/
├── lib/
├── services/
├── store/
├── types/
├── constants/
└── utils/
```

---

# Firebase

## Authentication

Gunakan Firebase Authentication.

Provider yang didukung:

* Email Password
* Google

Semua logic auth harus berada di:

```text
src/firebase/auth.ts
```

---

## Firestore

Semua query Firestore harus melalui service.

Contoh:

```text
src/services/userService.ts
src/services/productService.ts
```

Jangan memanggil Firestore langsung dari page.

---

## Storage

Upload file harus melalui helper.

Contoh:

```text
src/firebase/storage.ts
```

---

# State Management

Gunakan Zustand.

Struktur:

```text
store/
├── authStore.ts
├── appStore.ts
└── uiStore.ts
```

Jangan menggunakan Context API kecuali memang diperlukan.

---

# Form

Gunakan:

* React Hook Form
* Zod

Semua validasi harus menggunakan Zod.

Contoh:

```typescript
const schema = z.object({
  email: z.string().email(),
  password: z.string().min(6)
});
```

---

# API dan Service

Business logic tidak boleh berada di komponen.

Salah:

```tsx
const handleSubmit = async () => {
  await addDoc(...)
}
```

Benar:

```tsx
await userService.create(data)
```

---

# Penamaan File

Gunakan format:

```text
camelCase
```

Contoh:

```text
userService.ts
authStore.ts
firebaseConfig.ts
```

Komponen React:

```text
PascalCase
```

Contoh:

```text
LoginForm.tsx
BottomNavigation.tsx
UserCard.tsx
```

---

# Styling

Gunakan Tailwind CSS.

Prioritas:

1. Tailwind Utility Class
2. Reusable Component
3. CSS Module jika benar-benar diperlukan

Hindari inline style.

---

# Error Handling

Semua proses async wajib menggunakan try-catch.

Contoh:

```typescript
try {
  const result = await service.save();
  return result;
} catch (error) {
  console.error(error);
  throw error;
}
```

---

# Logging

Gunakan:

```typescript
console.error()
```

untuk error.

Jangan meninggalkan console.log yang tidak diperlukan pada production code.

---

# Import Rules

Gunakan absolute import.

Contoh:

```typescript
import { Button } from "@/components/ui/Button";
```

Jangan gunakan:

```typescript
import { Button } from "../../../components/ui/Button";
```

---

# AI Coding Rules

Ketika membuat kode:

1. Selalu cek apakah komponen serupa sudah ada.
2. Gunakan komponen reusable jika tersedia.
3. Jangan membuat kode duplikat.
4. Jangan membuat file baru jika file lama masih dapat digunakan.
5. Jika mengubah struktur folder, jelaskan alasannya.
6. Berikan alasan teknis sebelum melakukan refactor besar.
7. Ikuti struktur proyek yang telah ditentukan.
8. Gunakan TypeScript strict mode.
9. Jangan menggunakan any.
10. Selalu tampilkan file yang perlu dibuat atau diubah sebelum memberikan kode.
11. Setiap teks UI yang tampil ke pengguna harus menggunakan sistem terjemahan. Jangan hardcode string teks langsung di JSX.
12. Setiap elemen UI harus mendukung dark mode menggunakan Tailwind `dark:` variant.

---

# Output AI

Saat membuat fitur baru, AI wajib memberikan:

## Ringkasan

Tujuan fitur.

## File Baru

Daftar file yang perlu dibuat.

## File Diubah

Daftar file yang perlu diubah.

## Implementasi

Kode lengkap.

## Catatan

Dampak terhadap sistem yang sudah ada.

---

# Dark Mode

Proyek ini mendukung dark mode yang dapat diaktifkan dari halaman Settings. Dark mode dikelola oleh `ThemeProvider` menggunakan class `dark` pada `<html>`.

## Aturan

* Setiap komponen dan halaman baru **wajib** mendukung dark mode.
* Gunakan Tailwind `dark:` variant untuk semua warna teks, background, border, dan surface.
* Jangan mengandalkan warna default saja — selalu sertakan pasangan `dark:` variant-nya.

## Panduan Warna

| Elemen | Light | Dark |
|---|---|---|
| Background halaman | `bg-white` / `bg-gray-50` | `dark:bg-gray-900` |
| Background card/surface | `bg-white` | `dark:bg-gray-800` |
| Teks utama | `text-gray-900` | `dark:text-gray-100` |
| Teks sekunder | `text-gray-500` | `dark:text-gray-400` |
| Teks tersier | `text-gray-400` | `dark:text-gray-500` |
| Border | `border-gray-100` / `border-gray-200` | `dark:border-gray-700` |
| Divider | `divide-gray-100` | `dark:divide-gray-700` |
| Input | `border-gray-300 bg-white` | `dark:border-gray-600 dark:bg-gray-800` |

## Checklist Halaman/Komponen Baru

Saat membuat halaman atau komponen baru:

1. Pastikan semua teks menggunakan pasangan `text-gray-*` + `dark:text-gray-*`.
2. Pastikan semua background menggunakan pasangan `bg-*` + `dark:bg-*`.
3. Pastikan semua border menggunakan pasangan `border-*` + `dark:border-*`.

---

# Internasionalisasi (i18n)

Proyek ini mendukung multi-bahasa (Indonesia dan Inggris) yang dapat diubah dari halaman Settings.

## Aturan

* Setiap teks yang tampil ke pengguna **wajib** ditambahkan ke `src/constants/i18n.ts` untuk kedua bahasa (`id` dan `en`).
* Gunakan hook `useTranslation` untuk mengakses terjemahan di komponen dan halaman.
* Jangan hardcode string teks UI langsung di JSX.

## Cara Penggunaan

```typescript
import { useTranslation } from "@/hooks/useTranslation";

const { t } = useTranslation();
// Gunakan key yang sudah didefinisikan di i18n.ts
<h1>{t("dashboard.title")}</h1>
```

## Penamaan Key

Gunakan format `namespace.konteks` untuk key terjemahan:

```text
auth.login.title
dashboard.welcome
profile.form.save
notification.empty.title
settings.darkMode.label
```

## Checklist Halaman Baru

Saat membuat halaman atau komponen baru:

1. Tentukan semua teks UI yang akan tampil ke pengguna.
2. Tambahkan key dan terjemahan `id` + `en` ke `src/constants/i18n.ts`.
3. Gunakan `t("key")` di JSX, bukan teks langsung.

---

# Definition of Done

Fitur dianggap selesai jika:

* Build berhasil.
* Tidak ada TypeScript error.
* Tidak ada ESLint error.
* Responsive pada mobile.
* Mengikuti struktur folder proyek.
* Mengikuti seluruh aturan pada dokumen ini.
* Semua teks UI menggunakan `useTranslation` dan key terdaftar di `src/constants/i18n.ts`.
* Semua elemen UI mendukung dark mode dengan Tailwind `dark:` variant.
