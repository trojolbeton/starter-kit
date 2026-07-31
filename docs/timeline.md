# Timeline Implementasi — Next Firebase Mobile Starter Kit

> Update checklist ini setiap fase selesai dikerjakan.

---

## ✅ Fase 1 — Project Setup
- [x] Init Next.js dengan TypeScript dan App Router
- [x] Konfigurasi Tailwind CSS
- [x] Konfigurasi absolute import (`@/*`)
- [x] Konfigurasi ESLint flat config (migrated dari `next lint`)
- [x] Konfigurasi TypeScript strict mode
- [x] Setup `.gitignore`
- [x] Dokumentasi environment variables
- [x] Build berhasil, dev server berjalan di `localhost:3000`

---

## ✅ Fase 2 — Firebase Foundation
- [x] Install Firebase SDK
- [x] `src/firebase/config.ts` — inisialisasi Firebase app
- [x] `src/firebase/auth.ts` — helper Authentication (Email + Google)
- [x] `src/firebase/firestore.ts` — helper CRUD Firestore
- [x] `src/firebase/storage.ts` — helper upload file

---

## ✅ Fase 3 — Types, Constants, Utils
- [x] `src/types/user.ts`
- [x] `src/types/notification.ts`
- [x] `src/types/common.ts`
- [x] `src/constants/routes.ts`
- [x] `src/constants/messages.ts`
- [x] `src/utils/handleError.ts`
- [x] `src/utils/formatDate.ts`
- [x] `src/utils/cn.ts`
- [x] `src/lib/validations.ts`

---

## ✅ Fase 4 — State Management
- [x] `src/store/authStore.ts`
- [x] `src/store/uiStore.ts`
- [x] `src/store/appStore.ts`

---

## ✅ Fase 5 — Service Layer
- [x] `src/services/userService.ts`
- [x] `src/services/profileService.ts`
- [x] `src/services/notificationService.ts`

---

## ✅ Fase 6 — UI Components
- [x] `src/components/ui/Button.tsx`
- [x] `src/components/ui/Input.tsx`
- [x] `src/components/ui/Avatar.tsx`
- [x] `src/components/ui/Badge.tsx`
- [x] `src/components/ui/Card.tsx`
- [x] `src/components/ui/Spinner.tsx`
- [x] `src/components/layout/MobileContainer.tsx`
- [x] `src/components/layout/BottomNavigation.tsx`
- [x] `src/components/layout/Header.tsx`
- [x] `src/components/forms/LoginForm.tsx`
- [x] `src/components/forms/RegisterForm.tsx`
- [x] `src/components/forms/EditProfileForm.tsx`
- [x] `src/components/shared/NotificationItem.tsx`
- [x] `src/components/shared/EmptyState.tsx`
- [x] `src/components/shared/ErrorBoundary.tsx`

---

## ✅ Fase 7 — Hooks
- [x] `src/hooks/useAuth.ts`
- [x] `src/hooks/useProfile.ts`
- [x] `src/hooks/useNotification.ts`

---

## ✅ Fase 8 — Pages
- [x] `src/app/(auth)/login/page.tsx`
- [x] `src/app/(auth)/register/page.tsx`
- [x] `src/app/(dashboard)/layout.tsx`
- [x] `src/app/(dashboard)/dashboard/page.tsx`
- [x] `src/app/(dashboard)/profile/page.tsx`
- [x] `src/app/(dashboard)/notification/page.tsx`
- [x] `src/app/(dashboard)/settings/page.tsx`

---

## ✅ Fase 9 — Route Protection
- [x] `src/middleware.ts`

---

## ✅ Fase 10 — Polish & Verifikasi
- [x] Build production berhasil
- [x] 0 TypeScript errors
- [x] 0 ESLint errors
- [x] Tampilan mobile 430px verified

---

## ✅ Fase 11 — User & Auth Hardening

- [x] `src/providers/AuthProvider.tsx` — single `onAuthStateChanged` listener, mencegah multiple listener
- [x] `src/store/authStore.ts` — tambah `isReady` untuk global loading state
- [x] `src/hooks/useAuth.ts` — hapus listener lokal, fix `displayName` saat register, sederhanakan `signOut`
- [x] `src/app/layout.tsx` — tambah `<AuthProvider>` wrapper di root
- [x] `src/app/(dashboard)/layout.tsx` — AuthGuard gunakan `isReady` dari store
- [x] `src/app/(auth)/layout.tsx` — GuestGuard cegah user login akses halaman auth
- [x] `src/middleware.ts` — disederhanakan jadi pass-through (guard ada di layout level)
- [x] `src/app/(dashboard)/settings/page.tsx` — loading state lokal untuk tombol logout

---

## ✅ Fase 12 — UX Polish

Menyempurnakan pengalaman pengguna dengan komponen dan halaman pendukung yang belum ada.

- [x] `src/components/ui/Toast.tsx` — komponen toast/snackbar untuk feedback aksi (sukses, error, info)
- [x] `src/store/uiStore.ts` — state toast sudah ada sejak Fase 4, digunakan langsung
- [x] `src/hooks/useToast.ts` — hook untuk memunculkan toast
- [x] `src/components/ui/Skeleton.tsx` — loading skeleton untuk list dan card
- [x] `src/app/(auth)/forgot-password/page.tsx` — halaman lupa password
- [x] `src/app/not-found.tsx` — halaman 404 custom
- [x] `src/app/error.tsx` — halaman error global
- [x] `src/app/layout.tsx` — tambah ToastContainer di root
- [x] `src/constants/routes.ts` — tambah FORGOT_PASSWORD route

---

## ✅ Fase 13 — Settings Lanjutan

Menyelesaikan fitur Settings yang disebutkan di PRD namun belum diimplementasi.

- [x] `src/store/uiStore.ts` — tambah state `theme` (light/dark) dan `language` (id/en) dengan persist localStorage
- [x] `src/hooks/useSettings.ts` — hook untuk baca dan ubah preferensi theme & bahasa
- [x] `src/app/(dashboard)/settings/page.tsx` — tambah toggle Dark Mode dan pilihan bahasa
- [x] `src/providers/ThemeProvider.tsx` — client component untuk menerapkan class dark ke `<html>`
- [x] `src/app/layout.tsx` — tambah ThemeProvider di root
- [x] `tailwind.config.ts` — aktifkan darkMode: "class"

---

## ✅ Fase 14 — Dark Mode UI Consistency

Menerapkan dark mode secara konsisten di seluruh halaman dan komponen, serta mendokumentasikan panduan penggunaannya.

- [x] `src/app/(auth)/login/page.tsx` — dark mode pada semua elemen
- [x] `src/app/(auth)/register/page.tsx` — dark mode pada semua elemen
- [x] `src/app/(auth)/forgot-password/page.tsx` — dark mode pada semua elemen
- [x] `src/app/(dashboard)/dashboard/page.tsx` — dark mode pada semua elemen
- [x] `src/app/(dashboard)/profile/page.tsx` — dark mode pada semua elemen
- [x] `src/app/(dashboard)/notification/page.tsx` — dark mode pada semua elemen
- [x] `src/app/(dashboard)/settings/page.tsx` — dark mode pada semua elemen
- [x] `src/components/shared/NotificationItem.tsx` — dark mode pada semua elemen
- [x] `.ai/aturan.md` — tambah section Dark Mode dengan panduan warna dan checklist

---

## ✅ Fase 15 — Internasionalisasi (i18n)

Menambahkan dukungan multi-bahasa (Indonesia dan Inggris) yang dapat diubah dari halaman Settings.

- [x] `src/constants/i18n.ts` — objek terjemahan `id` dan `en` dengan 50+ key
- [x] `src/hooks/useTranslation.ts` — hook `useTranslation()` yang return fungsi `t(key)`
- [x] `src/app/(auth)/login/page.tsx` — semua teks UI pakai `t()`
- [x] `src/app/(auth)/register/page.tsx` — semua teks UI pakai `t()`
- [x] `src/app/(auth)/forgot-password/page.tsx` — semua teks UI pakai `t()`
- [x] `src/app/(dashboard)/dashboard/page.tsx` — semua teks UI pakai `t()`
- [x] `src/app/(dashboard)/profile/page.tsx` — semua teks UI pakai `t()`
- [x] `src/app/(dashboard)/notification/page.tsx` — semua teks UI pakai `t()`
- [x] `src/app/(dashboard)/settings/page.tsx` — semua teks UI pakai `t()`
- [x] `src/components/shared/NotificationItem.tsx` — badge dan aria-label pakai `t()`
- [x] `src/components/forms/EditProfileForm.tsx` — label dan button pakai `t()`
- [x] `.ai/aturan.md` — tambah section i18n dengan aturan, panduan key, dan checklist

---

## ✅ Fase 16 — PWA Support

Menjadikan aplikasi installable dan bisa digunakan secara offline (Roadmap v1.1).

- [x] `public/manifest.json` — web app manifest (nama, icon, theme color)
- [x] `public/icons/` — icon set placeholder 192x192 dan 512x512 (biru primary)
- [x] `next.config.ts` — konfigurasi PWA dengan `@ducanh2912/next-pwa` (service worker di-generate otomatis saat build)
- [x] `src/app/layout.tsx` — tambah meta manifest dan apple-web-app meta tag
- [x] `.gitignore` — exclude file PWA yang di-generate (sw.js, workbox-*, swe-worker-*)
- [x] Build berhasil, service worker ter-generate di `public/sw.js`

> **Catatan:** Icon placeholder perlu diganti dengan icon aplikasi yang sesungguhnya sebelum deploy ke production. Verifikasi Lighthouse score dilakukan setelah deploy.

---

## ✅ Fase 17 — Theme Color Foundation

Menyiapkan fondasi agar warna tema aplikasi dapat diubah secara dinamis (runtime) tanpa rebuild, sebagai persiapan sebelum Admin Panel dibangun.

Pendekatan: warna `primary` di Tailwind diarahkan ke CSS custom properties (`--color-primary-*`) sehingga nanti admin panel cukup mengubah nilai variabel tersebut di `<html>` style tanpa menyentuh komponen yang sudah ada.

- [x] `tailwind.config.ts` — warna `primary` sekarang merujuk ke `var(--color-primary-*)`, bukan hardcoded hex
- [x] `src/app/globals.css` — definisikan nilai default CSS variables (biru primary, nilai identik dengan sebelumnya)
- [x] Verifikasi build — berhasil, 0 errors, tampilan tidak berubah

---

## ✅ Fase 18 — Admin Panel & Role Management (Opsional — v2.0)

Fondasi untuk multi-role user dan admin panel (Roadmap v2.0). Termasuk color picker untuk mengubah tema warna aplikasi secara dinamis (memanfaatkan CSS variables dari Fase 17).

- [x] `src/types/theme.ts` — type konfigurasi tema (ThemeConfig, ThemeShades)
- [x] `src/utils/colorShades.ts` — generate 9 shade warna (50–900) dari 1 hex input
- [x] `src/services/adminService.ts` — service untuk operasi admin (getAllUsers, updateUserRole)
- [x] `src/services/themeService.ts` — simpan dan load konfigurasi tema dari Firestore collection `settings/theme`
- [x] `src/constants/routes.ts` — tambah ADMIN_USERS dan ADMIN_THEME route
- [x] `src/app/(admin)/layout.tsx` — AdminGuard: hanya role admin yang bisa akses, redirect ke dashboard jika bukan admin
- [x] `src/app/(admin)/users/page.tsx` — halaman manajemen user: daftar semua user, toggle role admin/user
- [x] `src/app/(admin)/theme/page.tsx` — color picker dengan preview realtime, shade swatch, preview komponen, simpan ke Firestore
- [x] `src/providers/ThemeProvider.tsx` — update: load warna tema dari Firestore saat app startup, inject CSS variables
- [x] Build berhasil, 0 TypeScript errors, 0 ESLint errors

> **Catatan:** `firestore.rules` perlu diupdate secara manual untuk membatasi akses collection `settings/theme` hanya ke admin sebelum deploy ke production. Role user disimpan di Firestore — pastikan hanya admin yang dapat mengubah field `role` via security rules.

---

## ✅ Fase 19 — Admin Panel Web Terpisah

Mengubah admin panel dari mobile layout menjadi tampilan web desktop-first yang benar-benar terpisah, dengan halaman login khusus admin, sidebar navigasi, dan layout tabel.

- [x] `src/app/(admin)/admin/login/page.tsx` — halaman login admin (desktop centered, pakai Firebase Auth yang sama)
- [x] `src/components/admin/AdminSidebar.tsx` — sidebar navigasi dengan link Users & Theme, user info, dan tombol logout/back to app
- [x] `src/app/(admin)/layout.tsx` — revisi total: desktop-first (sidebar + main content), `/admin/login` dikecualikan dari AdminGuard dan sidebar
- [x] `src/app/(admin)/admin/users/page.tsx` — ganti list card mobile ke tabel desktop dengan header kolom
- [x] `src/app/(admin)/admin/theme/page.tsx` — layout 2-kolom (color picker + shade kiri, component preview + save kanan)
- [x] `src/constants/routes.ts` — tambah `ADMIN_LOGIN` route
- [x] `src/constants/i18n.ts` — tambah 36 key terjemahan admin (id + en)
- [x] Build berhasil, 0 TypeScript errors, 0 ESLint errors

> **Akses admin:** `/admin/login` untuk masuk, otomatis redirect ke `/admin/users` jika sudah login sebagai admin. User non-admin diarahkan ke `/dashboard`.

---

## ✅ Fase 20 — Admin Panel Preferensi Independen

Memisahkan preferensi UI admin panel (bahasa dan dark mode) dari preferensi client app agar perubahan di salah satu tidak mempengaruhi yang lain.

- [x] `src/store/adminUiStore.ts` — store baru khusus admin, persist ke localStorage key `"admin-preferences"` (terpisah dari `"ui-preferences"` milik client), menyimpan `language` dan `theme`
- [x] `src/hooks/useAdminTranslation.ts` — hook baru yang baca `language` dari `adminUiStore`, return `t`, `language`, dan `setLanguage`
- [x] `src/providers/AdminThemeProvider.tsx` — provider baru yang apply class `dark` ke `<html>` berdasarkan `theme` dari `adminUiStore`
- [x] `src/app/(admin)/layout.tsx` — wrap konten dengan `AdminThemeProvider`
- [x] `src/components/admin/AdminSidebar.tsx` — ganti ke `useAdminTranslation` + `useAdminUiStore`, tambah toggle bahasa `ID | EN` dan toggle dark mode (switch) di footer sidebar
- [x] `src/app/(admin)/admin/login/page.tsx` — pakai `useAdminTranslation`
- [x] `src/app/(admin)/admin/users/page.tsx` — pakai `useAdminTranslation`
- [x] `src/app/(admin)/admin/theme/page.tsx` — pakai `useAdminTranslation`
- [x] `src/constants/i18n.ts` — tambah key `admin.sidebar.language` dan `admin.sidebar.darkMode` (id + en)
- [x] Build berhasil, 0 TypeScript errors, 0 ESLint errors

---

## ✅ Fase 21 — Admin: Tambah User Baru

Menambahkan kemampuan admin untuk membuat user baru langsung dari panel admin.

- [x] `src/services/adminService.ts` — tambah fungsi `createUser` (email, password, displayName, role) via Firebase Auth REST API; jika email sudah ada, lookup UID via `accounts:lookup` dengan idToken admin lalu upsert profil Firestore
- [x] `src/app/(admin)/admin/users/page.tsx` — tombol "Tambah User", handler `handleCreateUser`, reload list setelah create
- [x] `src/components/admin/CreateUserModal.tsx` — modal form dengan React Hook Form + Zod, field displayName/email/password/role
- [x] `src/constants/i18n.ts` — key terjemahan form tambah user (id + en)
- [x] `src/providers/AuthProvider.tsx` — fix: clear stale user dari localStorage jika getById gagal/null
- [x] Build berhasil, 0 TypeScript errors, 0 ESLint errors

> **Catatan:** Firestore rules harus mengizinkan admin melakukan list query. Paste rules berikut di Firebase Console → Firestore → Rules:
> ```
> match /users/{userId} {
>   allow read, write: if request.auth != null && request.auth.uid == userId;
>   allow read, create, update, delete: if isAdmin();
> }
> ```

---

## ✅ Fase 22 — Admin: Settings Menu + Halaman General

Merestrukturisasi navigasi admin dengan mengelompokkan konfigurasi di bawah menu Settings, dan menambahkan halaman General untuk konfigurasi dasar aplikasi.

- [x] `src/constants/routes.ts` — tambah `ADMIN_SETTINGS_THEME` dan `ADMIN_SETTINGS_GENERAL` route, route lama `/admin/theme` di-redirect ke `/admin/settings/theme`
- [x] `src/components/admin/AdminSidebar.tsx` — ganti menu "Theme" menjadi menu "Settings" dengan submenu accordion: Theme dan General; collapsed mode link langsung ke Settings Theme
- [x] `src/app/(admin)/admin/settings/theme/page.tsx` — halaman theme dipindah ke route baru
- [x] `src/app/(admin)/admin/settings/general/page.tsx` — halaman baru: form app name (disimpan ke Firestore `settings/general`) dan upload favicon (ke Firebase Storage, URL disimpan ke Firestore)
- [x] `src/app/(admin)/admin/theme/page.tsx` — halaman lama diubah jadi server redirect ke `/admin/settings/theme`
- [x] `src/services/generalService.ts` — service baca/tulis konfigurasi general (appName, faviconUrl) ke Firestore dan upload favicon ke Storage
- [x] `src/providers/ThemeProvider.tsx` — baca `appName` dan `faviconUrl` dari Firestore saat startup, inject ke `document.title` dan `<link rel="icon">`
- [x] `src/constants/i18n.ts` — tambah 23 key terjemahan untuk menu Settings, General, dan field-field halaman General (id + en)
- [x] Build berhasil, 0 TypeScript errors, 0 ESLint errors

---

## ✅ Fase 23 — Admin: Kustomisasi Warna Font

Menambahkan pilihan warna font di halaman Theme agar admin dapat mengubah warna teks utama aplikasi secara dinamis, berlaku ke seluruh app (user-facing dan admin).

- [x] `src/types/theme.ts` — tambah field `fontColor?: string` ke `ThemeConfig`
- [x] `src/services/themeService.ts` — tambah `DEFAULT_FONT_COLOR`, update `saveTheme` untuk menyimpan `fontColor`
- [x] `src/utils/colorShades.ts` — tambah fungsi `applyFontColor(color)` yang set CSS variable `--color-font`
- [x] `src/app/globals.css` — tambah `--color-font: #111827` sebagai default, `body` pakai `color: var(--color-font)`
- [x] `src/providers/ThemeProvider.tsx` — load `fontColor` dari Firestore saat startup dan apply ke `--color-font`
- [x] `src/app/(admin)/admin/settings/theme/page.tsx` — tambah color picker kedua untuk font color, preview teks langsung, tombol Reset Font, tombol Save mengirim kedua warna
- [x] `src/constants/i18n.ts` — tambah key `fontColorLabel`, `fontColorHint`, `fontColorReset` (id + en)
- [x] Build berhasil, 0 TypeScript errors, 0 ESLint errors

---

## ✅ Fase 24 — Admin: Menu Management

Menambahkan halaman menu management di admin panel agar admin dapat mengatur menu mana yang tampil di bottom navigation client app beserta urutannya, tanpa mengubah kode.

Pendekatan: data menu disimpan di Firestore sub-collection `settings/menus/items`. Route tetap hardcoded di kode, admin hanya mengontrol visibilitas dan urutan.

- [x] `src/types/menu.ts` — type `MenuConfig` (route, labelId, labelEn, icon, visible, order)
- [x] `src/services/menuService.ts` — baca/tulis konfigurasi menu ke Firestore `settings/menus/items`, seed data default jika collection kosong
- [x] `src/app/(admin)/admin/menus/page.tsx` — halaman menu management: tabel daftar menu, toggle visible, input order, save
- [x] `src/constants/routes.ts` — tambah `ADMIN_MENUS` route
- [x] `src/components/admin/AdminSidebar.tsx` — tambah menu "Menus" di sidebar admin
- [x] `src/hooks/useMenuConfig.ts` — hook di client app untuk baca konfigurasi menu dari Firestore, fallback ke default jika gagal
- [x] `src/components/layout/BottomNavigation.tsx` — update: render menu berdasarkan data dari `useMenuConfig`, sorted by order, filtered by visible
- [x] `src/constants/i18n.ts` — tambah 14 key terjemahan untuk halaman menu management (id + en)
- [x] Build berhasil, 0 TypeScript errors, 0 ESLint errors

---

## ✅ Fase 24b — Menu Management: Quick Menu, Route Guard & Default Menu

Melengkapi fitur Menu Management dari Fase 24 dengan tiga hal yang belum diimplementasi:

1. **Quick Menu di Dashboard** — section shortcut di halaman beranda sekarang hardcoded. Harus mengikuti konfigurasi menu yang sama dari Firestore (visible + order), konsisten dengan BottomNavigation.
2. **Route Guard per Menu** — jika menu dinonaktifkan admin, user yang mengakses route tersebut secara langsung (via URL) akan di-redirect ke `/dashboard`.
3. **Default Menu** — tambah field `isDefault: boolean` ke `MenuConfig`. Menu dengan `isDefault: true` tidak bisa dinonaktifkan dari admin panel (toggle disabled + tooltip). Admin bisa ubah urutan tapi tidak bisa menyembunyikan menu default.

- [x] `src/types/menu.ts` — tambah field `isDefault?: boolean` ke `MenuConfig`
- [x] `src/services/menuService.ts` — update seed data: tandai menu `profile`, `notification`, `settings` sebagai `isDefault: true`
- [x] `src/app/(dashboard)/dashboard/page.tsx` — quick menu render dari `useMenuConfig` (skip menu home karena itu halaman saat ini), sorted by order, filtered by visible
- [x] `src/app/(dashboard)/layout.tsx` — tambah route guard: cek menu config, jika route aktif tapi visible false → redirect ke dashboard
- [x] `src/app/(admin)/admin/menus/page.tsx` — toggle visible disabled + visual indicator untuk menu isDefault
- [x] `src/constants/i18n.ts` — tambah key untuk tooltip "menu default tidak bisa dinonaktifkan" (id + en)
- [x] Build berhasil, 0 TypeScript errors, 0 ESLint errors

---

## ✅ Fase 24c — Menu Flash Fix (Zustand Persist)

Memperbaiki masalah menu bottom navigation kosong/ngedip saat pertama kali login atau hard refresh.

Root cause: sebelumnya menu di-fetch dari Firestore setiap kali komponen mount, sehingga ada gap antara mount dan data tersedia. Solusi: pindah ke Zustand store dengan persist middleware sehingga data menu di-restore dari localStorage secara synchronous saat app load.

- [x] `src/store/menuStore.ts` — Zustand store baru dengan persist middleware ke localStorage + flag `_hasHydrated` untuk deteksi hydration gap
- [x] `src/providers/AuthProvider.tsx` — fetch menu dari Firestore saat login (jika belum ada di store), simpan via `setMenus()`; clear menu saat logout
- [x] `src/providers/MenuConfigProvider.tsx` — baca dari `menuStore` langsung; `loading = !_hasHydrated` (hanya true selama hydration gap, bukan selama fetch Firestore)
- [x] `src/hooks/useMenuConfig.ts` — disederhanakan: hanya baca dari `menuStore`, tidak ada Firestore fetch; export helper `invalidateMenuCache()`
- [x] `src/components/layout/BottomNavigation.tsx` — render skeleton animated (4 item placeholder) saat hydration belum selesai atau menu belum tersedia, lalu tampil menu aktual
- [x] Build berhasil, 0 TypeScript errors, 0 ESLint errors

> **Flow:** Login → fetch Firestore → simpan ke store (persist ke localStorage). Refresh → Zustand restore dari localStorage (sync, tanpa loading). Logout → clearMenus(). Perubahan menu admin → user harus re-login.

---

## ✅ Fase 24d — Theme Flash Fix (Zustand Persist + Theme Gate)

Memperbaiki masalah warna tema aplikasi kembali ke warna default saat website pertama kali dibuka.

Root cause (iterasi debugging):
1. `ThemeProvider` fetch Firestore secara async — ada gap sebelum CSS variables diinjeksi
2. `onRehydrateStorage` Zustand berjalan async — React sudah render sebelum callback selesai, flash tetap terjadi
3. `useState` lazy initializer berjalan di SSR (server) — `window` tidak tersedia, pengecekan localStorage tidak efektif
4. Firestore rules tidak mengizinkan public read — fetch tema gagal 403 saat user belum login

Solusi final (multi-layer):

- [x] `src/store/themeStore.ts` — Zustand store baru dengan persist middleware ke localStorage; `setThemeColors()` apply CSS variables sekaligus cache ke store
- [x] `src/app/layout.tsx` — tambah inline `<script>` di `<head>` yang membaca localStorage secara synchronous sebelum paint pertama, apply CSS variables langsung — menghilangkan flash untuk kunjungan berikutnya / refresh
- [x] `src/providers/ThemeProvider.tsx` — **theme gate**: cek localStorage di `useEffect` (client-only, bukan SSR); jika kosong tahan render (`return null`), fetch tema dulu baru tampilkan UI; jika ada → render langsung, sync Firestore di background
- [x] `src/services/themeService.ts` — tambah `getThemePublic()` via Firestore REST API (tanpa Firebase Auth) untuk fetch tema saat kunjungan pertama sebelum user login, bypass Firestore SDK rules
- [x] `src/app/(admin)/admin/settings/theme/page.tsx` — setelah admin save tema, panggil `setThemeColors()` untuk update store + cache ke localStorage
- [x] Build berhasil, 0 TypeScript errors, 0 ESLint errors

> **Flow:**
> - Kunjungan pertama: localStorage kosong → UI ditahan → `getThemePublic()` via REST API (no auth) → apply warna + cache ke localStorage → render UI dengan warna benar
> - Refresh / kunjungan berikutnya: inline script apply CSS dari localStorage sebelum paint → render langsung → sync Firestore di background
> - Admin ubah warna: save Firestore + `setThemeColors()` → update cache localStorage → berlaku langsung

> **Catatan:** Firestore rules harus mengizinkan public read untuk `settings` collection agar `getThemePublic()` berhasil. Paste rules berikut di Firebase Console → Firestore → Rules:
> ```
> match /settings/{document=**} {
>   allow read: if true;
>   allow write: if isAdmin();
> }
> ```

---

## ✅ Fase 24e — Menu: Tampilkan di Taskbar (showInTaskbar)

Menambahkan kontrol eksplisit per-menu untuk visibilitas di bottom navigation (taskbar). Sebelumnya, 4 menu dengan urutan terkecil otomatis tampil di taskbar. Sekarang admin memilih sendiri menu mana yang masuk taskbar via toggle baru.

Aturan bisnis yang diterapkan:
- **Beranda selalu ON** di taskbar dan visible — toggle disabled, tidak bisa diubah siapapun
- **Menu isDefault** (Notifikasi, Profil, Pengaturan) — visible toggle disabled, tidak bisa dinonaktifkan
- **Maksimum 4 menu** boleh aktif di taskbar — jika melebihi, tampil toast error dan toggle auto-off
- **Visible harus ON** sebelum bisa mengaktifkan taskbar — jika visible off, toggle taskbar ditolak dengan toast
- **Auto-cascade** — jika visible dimatikan, showInTaskbar ikut dimatikan otomatis
- **Delete disabled** untuk Beranda — tombol hapus disembunyikan

- [x] `src/types/menu.ts` — tambah field `showInTaskbar?: boolean` ke `MenuConfig`
- [x] `src/services/menuService.ts` — update `DEFAULT_MENUS`: tambah `showInTaskbar: true` untuk 4 menu default; update `saveMenus` untuk persist field `showInTaskbar`; perluasan parameter type `updateMenu`
- [x] `src/components/layout/BottomNavigation.tsx` — filter diubah dari `m.visible + .slice(0,4)` ke `m.visible && m.showInTaskbar` tanpa batas; tambah guard `visibleItems.length === 0 → return null`
- [x] `src/app/(admin)/admin/menus/page.tsx` — kolom "Taskbar" baru di tabel; toggle `showInTaskbar` per baris; `handleTaskbarToggle` dengan 3 guard (home lock, visible required, max 4); `handleVisibleToggle` diperbarui (home + isDefault lock, auto-cascade taskbar); visible toggle button `disabled` + tooltip untuk Beranda dan isDefault; delete button disembunyikan untuk Beranda; checkbox `showInTaskbar` di modal Add Menu; import `ROUTES`
- [x] `src/constants/i18n.ts` — rename `columnVisible` → "Menu", `columnTaskbar` → "Taskbar"; tambah 4 key baru: `taskbarMaxError`, `taskbarHomeFixed`, `visibleHomeFixed`, `taskbarRequiresVisible`; update `bottomNavInfo` (id + en)
- [x] Build berhasil, 0 TypeScript errors, 0 ESLint errors

---

## 🔲 Fase 25 — Admin: Group Management

Menambahkan sistem group untuk mengontrol akses menu per user. Admin bebas membuat group dengan nama apapun, setiap group memiliki daftar menu yang diizinkan. User bisa masuk ke beberapa group sekaligus.

Pendekatan: data group disimpan di Firestore collection `groups`. Field `groupIds` ditambahkan ke dokumen user. Client app menggabungkan `allowedMenus` dari semua group yang diikuti user, ditambah menu default yang selalu tampil.

- [ ] `src/types/group.ts` — type `GroupConfig` (id, name, description, allowedMenus, createdAt)
- [ ] `src/services/groupService.ts` — CRUD group di Firestore, fungsi assign/remove user dari group
- [ ] `src/app/(admin)/admin/groups/page.tsx` — halaman list group: tabel, buat group baru, hapus group
- [ ] `src/app/(admin)/admin/groups/[id]/page.tsx` — halaman detail/edit group: edit nama & deskripsi, checklist menu yang diizinkan, daftar anggota
- [ ] `src/constants/routes.ts` — tambah `ADMIN_GROUPS` route
- [ ] `src/components/admin/AdminSidebar.tsx` — tambah menu "Groups" di sidebar admin
- [ ] `src/app/(admin)/admin/users/page.tsx` — tambah kolom group + aksi assign/remove user dari group
- [ ] `src/hooks/useMenuAccess.ts` — hook client: baca groupIds user → ambil allowedMenus dari semua group → union + tambah menu default (profile, notifikasi, settings)
- [ ] `src/components/layout/BottomNavigation.tsx` — update: filter menu pakai `useMenuAccess`
- [ ] `src/constants/i18n.ts` — tambah key terjemahan untuk halaman group management (id + en)
- [ ] Build berhasil, 0 TypeScript errors, 0 ESLint errors

> **Menu default** (selalu tampil terlepas dari group): profile, notifikasi, settings. User tanpa group hanya mendapat menu default.

---

## 🔲 Fase 26 — Installer Script & README

Script standalone interaktif untuk mempermudah developer baru setup project dari awal, lengkap dengan dokumentasi instalasi.

- [ ] `scripts/create-app.mjs` — script Node.js standalone: `git clone` repo ke folder baru, reset remote origin, opsional set remote baru milik developer, `npm install`, tanya nilai env satu per satu, tulis `.env.local`
- [ ] Validasi input: field wajib tidak boleh kosong
- [ ] `README.md` — dokumentasi step by step untuk developer baru: prerequisite (Node.js, Git), cara download dan jalankan `create-app.mjs`, cara mulai development
- [ ] `.gitignore` — pastikan `.env.local` sudah di-ignore (verifikasi)

---

## Progress

| Fase | Status | Keterangan |
|------|--------|------------|
| Fase 1 — Project Setup | ✅ Selesai | Build OK, dev server running |
| Fase 2 — Firebase Foundation | ✅ Selesai | config, auth, firestore, storage |
| Fase 3 — Types, Constants, Utils | ✅ Selesai | types, constants, utils, validations |
| Fase 4 — State Management | ✅ Selesai | authStore, uiStore, appStore |
| Fase 5 — Service Layer | ✅ Selesai | userService, profileService, notificationService |
| Fase 6 — UI Components | ✅ Selesai | 15 komponen (ui, layout, forms, shared) |
| Fase 7 — Hooks | ✅ Selesai | useAuth, useProfile, useNotification |
| Fase 8 — Pages | ✅ Selesai | login, register, dashboard, profile, notification, settings |
| Fase 9 — Route Protection | ✅ Selesai | middleware.ts |
| Fase 10 — Polish & Verifikasi | ✅ Selesai | Build OK, 0 TS errors, 0 ESLint errors |
| Fase 11 — User & Auth Hardening | ✅ Selesai | AuthProvider, isReady, fix register, fix logout |
| Fase 12 — UX Polish | ✅ Selesai | Toast, Skeleton, Forgot Password, 404, Error pages |
| Fase 13 — Settings Lanjutan | ✅ Selesai | Dark Mode toggle, Language preference, persist localStorage |
| Fase 14 — Dark Mode UI Consistency | ✅ Selesai | dark: variant di semua halaman & komponen, panduan di aturan.md |
| Fase 15 — Internasionalisasi (i18n) | ✅ Selesai | i18n.ts, useTranslation, semua halaman & komponen, aturan di aturan.md |
| Fase 16 — PWA Support | ✅ Selesai | manifest.json, icons, service worker, meta tag PWA |
| Fase 17 — Theme Color Foundation | ✅ Selesai | tailwind.config.ts + globals.css pakai CSS variables |
| Fase 18 — Admin Panel (opsional) | ✅ Selesai | AdminGuard, Users Management, Theme Editor, ThemeProvider update |
| Fase 19 — Admin Panel Web Terpisah | ✅ Selesai | Login khusus admin, sidebar navigasi, layout desktop, tabel users |
| Fase 20 — Admin Panel Preferensi Independen | ✅ Selesai | adminUiStore, AdminThemeProvider, toggle bahasa & dark mode di sidebar |
| Fase 21 — Admin: Tambah User Baru | ✅ Selesai | createUser via REST API, CreateUserModal, AuthProvider fix |
| Fase 22 — Admin: Settings Menu + General Page | ✅ Selesai | Submenu Settings accordion (Theme + General), generalService, ThemeProvider update |
| Fase 23 — Admin: Kustomisasi Warna Font | ✅ Selesai | fontColor picker, CSS variable --color-font, ThemeProvider update |
| Fase 24 — Admin: Menu Management | ✅ Selesai | menuService, useMenuConfig, halaman admin/menus, BottomNavigation update |
| Fase 24b — Menu: Quick Menu, Route Guard & Default | ✅ Selesai | Quick menu dashboard, route guard, isDefault flag |
| Fase 24c — Menu Flash Fix (Zustand Persist) | ✅ Selesai | menuStore + persist, skeleton BottomNavigation, tidak ada flash saat login/refresh |
| Fase 24d — Theme Flash Fix (Zustand Persist + Theme Gate) | ✅ Selesai | themeStore + persist, inline script head, theme gate, getThemePublic REST API |
| Fase 24e — Menu: Tampilkan di Taskbar | ✅ Selesai | showInTaskbar field, toggle kolom baru, max 4 guard, home lock, visible cascade |
| Fase 25 — Admin: Group Management | 🔲 Rencana | CRUD group, assign user ke group, akses menu per group |
| Fase 26 — Installer Script & README | 🔲 Rencana | Script standalone clone repo + setup .env.local, README instalasi |

**Progress: 28 / 30 Fase selesai**
