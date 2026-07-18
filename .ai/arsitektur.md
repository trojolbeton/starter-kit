# ARSITEKTUR PROYEK

## Overview

Proyek ini adalah Starter Kit Web Mobile berbasis:

* Next.js App Router
* TypeScript
* Firebase Authentication
* Firestore
* Firebase Storage
* Firebase Admin SDK (server-side)
* Zustand
* Tailwind CSS

Tujuan utama adalah menyediakan fondasi aplikasi yang cepat dikembangkan, mudah dipelihara, dan scalable. Proyek terdiri dari dua aplikasi dalam satu codebase: **User App** (mobile-first) dan **Admin Panel** (desktop).

---

# Arsitektur High Level

```text
Browser (User App)          Browser (Admin Panel)
        │                           │
        ▼                           ▼
   Next.js UI                 Next.js UI
   (dashboard)                  (admin)
        │                           │
        ├── Components              ├── Components/admin
        ├── Hooks                   ├── Hooks (admin)
        ├── Zustand Store           ├── Zustand Store (adminUiStore)
        │                           │
        ▼                           ▼
   Services Layer            Services Layer
   (userService,             (adminService,
    profileService,           themeService)
    notificationService)
        │                           │
        │                           ▼
        │                    Next.js API Routes
        │                    /api/admin/*
        │                    (Firebase Admin SDK)
        │                           │
        ▼                           ▼
                  Firebase
          ├── Authentication
          ├── Firestore
          └── Storage
```

---

# Struktur Folder

```text
src/
│
├── app/
│   ├── (admin)/                    # Admin Panel — route group
│   │   ├── layout.tsx              # Layout admin (sidebar + providers)
│   │   └── admin/
│   │       ├── login/              # /admin/login
│   │       ├── users/              # /admin/users
│   │       └── theme/              # /admin/theme
│   │
│   ├── (auth)/                     # Auth — route group
│   │   ├── layout.tsx
│   │   ├── login/
│   │   ├── register/
│   │   └── forgot-password/
│   │
│   ├── (dashboard)/                # User App — route group
│   │   ├── layout.tsx              # Layout dengan BottomNavigation
│   │   ├── dashboard/
│   │   ├── notification/
│   │   ├── profile/
│   │   └── settings/
│   │
│   └── api/
│       └── admin/
│           └── users/[uid]/        # DELETE — hapus akun Firebase Auth
│
├── components/
│   ├── admin/                      # Komponen khusus admin panel
│   │   ├── AdminSidebar.tsx
│   │   └── CreateUserModal.tsx
│   ├── forms/
│   │   ├── LoginForm.tsx
│   │   ├── RegisterForm.tsx
│   │   └── EditProfileForm.tsx
│   ├── layout/
│   │   ├── BottomNavigation.tsx
│   │   ├── Header.tsx
│   │   └── MobileContainer.tsx
│   ├── shared/
│   │   ├── EmptyState.tsx
│   │   ├── ErrorBoundary.tsx
│   │   └── NotificationItem.tsx
│   └── ui/
│       ├── Avatar.tsx
│       ├── Badge.tsx
│       ├── Button.tsx
│       ├── Card.tsx
│       ├── ConfirmModal.tsx
│       ├── Input.tsx
│       ├── Skeleton.tsx
│       ├── Spinner.tsx
│       └── Toast.tsx
│
├── firebase/
│   ├── config.ts                   # Inisialisasi Firebase client SDK
│   ├── admin.ts                    # Firebase Admin SDK (server-side, lazy init)
│   ├── auth.ts                     # Helper Auth (client)
│   ├── firestore.ts                # Helper Firestore (client)
│   └── storage.ts                  # Helper Storage (client)
│
├── services/
│   ├── adminService.ts             # CRUD user + hapus akun Firebase Auth
│   ├── notificationService.ts
│   ├── profileService.ts
│   ├── themeService.ts             # Baca/tulis konfigurasi tema ke Firestore
│   └── userService.ts
│
├── store/
│   ├── adminUiStore.ts             # State admin panel (language, theme, sidebar)
│   ├── appStore.ts                 # State global app (versi, config)
│   ├── authStore.ts                # State session user
│   └── uiStore.ts                  # State UI user app (loading, sidebar, toast)
│
├── providers/
│   ├── AdminThemeProvider.tsx      # Inject CSS variables tema untuk admin
│   ├── AuthProvider.tsx            # Listen onAuthStateChanged
│   └── ThemeProvider.tsx           # Inject CSS variables tema untuk user app
│
├── hooks/
│   ├── useAdminTranslation.ts      # i18n untuk admin panel
│   ├── useAuth.ts
│   ├── useNotification.ts
│   ├── useProfile.ts
│   ├── useSettings.ts
│   ├── useToast.ts
│   └── useTranslation.ts           # i18n untuk user app
│
├── constants/
│   ├── i18n.ts                     # Kunci terjemahan (id + en) untuk seluruh app
│   ├── messages.ts                 # Pesan error/sukses standar
│   └── routes.ts                   # Konstanta path halaman
│
├── types/
│   ├── common.ts
│   ├── notification.ts
│   ├── theme.ts                    # ThemeConfig, ThemeShades
│   └── user.ts                     # User, UserRole
│
├── lib/
│   └── validations.ts              # Skema validasi Zod
│
├── utils/
│   ├── cn.ts                       # Utility classnames (clsx + tailwind-merge)
│   ├── colorShades.ts              # Generate shade palette dari hex color
│   ├── formatDate.ts
│   └── handleError.ts             # Error handler terpusat
│
└── middleware.ts                   # Route protection (auth + admin guard)
```

---

# Route Groups

## `(admin)` — Admin Panel

URL prefix: `/admin/*`

Akses: hanya user dengan `role === "admin"`. Guard dijalankan di `middleware.ts`.

Halaman:
- `/admin/login` — login khusus admin
- `/admin/users` — manajemen user (list, buat, hapus, ubah role)
- `/admin/theme` — konfigurasi warna primary aplikasi

Layout: menggunakan `AdminSidebar` (desktop sidebar), bukan BottomNavigation.

---

## `(auth)` — Autentikasi User

URL: `/login`, `/register`, `/forgot-password`

Redirect ke `/dashboard` jika sudah login.

---

## `(dashboard)` — User App

URL: `/dashboard`, `/notification`, `/profile`, `/settings`

Layout mobile-first dengan `BottomNavigation` di bawah dan `MobileContainer` untuk membatasi lebar konten.

---

# Layer Responsibility

## UI Layer

Lokasi: `app/`, `components/`

- Menampilkan data
- Mengelola interaksi pengguna
- Tidak berisi business logic kompleks
- Tidak mengakses Firebase secara langsung

---

## Service Layer

Lokasi: `services/`

- Business logic
- CRUD Firestore
- Mapping data
- Validasi tambahan

Contoh:

```typescript
adminService.getAllUsers()
adminService.createUser(payload)
adminService.updateUserRole(uid, role)
adminService.deleteUser(uid)   // hapus dari Firebase Auth + Firestore
```

---

## API Routes Layer

Lokasi: `app/api/`

Digunakan untuk operasi yang **tidak bisa dilakukan dari client**, yaitu operasi yang memerlukan Firebase Admin SDK (server-side privilege).

Saat ini:

| Route | Method | Fungsi |
|---|---|---|
| `/api/admin/users/[uid]` | DELETE | Hapus akun dari Firebase Authentication |

Pola:
- Caller mengirim `idToken` di header `Authorization: Bearer <token>`
- Server verifikasi idToken via `adminAuth.verifyIdToken()`
- Eksekusi operasi Admin SDK
- Return JSON `{ success: true }` atau `{ error: string }`

---

## Firebase Layer

Lokasi: `firebase/`

### Client SDK (`config.ts`, `auth.ts`, `firestore.ts`, `storage.ts`)

- Konfigurasi dan inisialisasi Firebase client
- Helper untuk operasi auth, Firestore, Storage dari browser
- Tidak boleh berisi business logic

### Admin SDK (`admin.ts`)

- Digunakan **hanya di server** (API Routes)
- Lazy initialization — tidak dieksekusi saat build time
- Credentials dari env var `FIREBASE_SERVICE_ACCOUNT_KEY`

```typescript
// Selalu panggil di dalam handler, bukan di module level
const adminAuth = getAdminAuth();
```

---

## State Layer

Lokasi: `store/`

Menggunakan Zustand.

### `authStore`

```typescript
{
  user: User | null;
  isAuthenticated: boolean;
}
```

### `uiStore`

State UI user app. Disimpan di localStorage dengan key `"ui-preferences"`.

```typescript
{
  loading: boolean;
  sidebarOpen: boolean;
  theme: "light" | "dark";
  language: Language;
}
```

### `adminUiStore`

State UI admin panel. Disimpan di localStorage dengan key `"admin-preferences"` — **terpisah** dari `uiStore`.

```typescript
{
  language: Language;
  theme: "light" | "dark";
  sidebarCollapsed: boolean;
}
```

### `appStore`

State global app (versi, konfigurasi runtime).

---

# Theming System

Admin dapat mengubah warna primary aplikasi melalui `/admin/theme`. Konfigurasi disimpan di Firestore collection `settings`.

Alur:

```text
Admin pilih warna hex
    │
    ▼
themeService.saveTheme()  →  Firestore: settings/theme
    │
    ▼
ThemeProvider / AdminThemeProvider
  └── colorShades(hex)  →  generate 10 shade (50–900)
  └── inject CSS variables ke :root
        --color-primary-50: ...
        --color-primary-500: ...
        --color-primary-900: ...
```

Semua komponen UI menggunakan CSS variables tersebut, sehingga perubahan tema langsung terlihat tanpa rebuild.

---

# i18n (Internasionalisasi)

Lokasi: `constants/i18n.ts`

Mendukung dua bahasa: **Indonesia (`id`)** dan **Inggris (`en`)**.

Kunci terjemahan dikelompokkan per domain:
- `auth.*` — halaman login, register, lupa password
- `dashboard.*` — halaman dashboard
- `profile.*` — halaman profil
- `notification.*` — halaman notifikasi
- `settings.*` — halaman pengaturan
- `admin.*` — admin panel

Hook:
- `useTranslation()` — untuk user app, membaca dari `uiStore.language`
- `useAdminTranslation()` — untuk admin panel, membaca dari `adminUiStore.language`

---

# Authentication Flow

## User Login

```text
User Login (/login)
    │
    ▼
Firebase Auth (email/password atau Google)
    │
    ▼
AuthProvider.onAuthStateChanged
    │
    ▼
authStore.setUser()
    │
    ▼
middleware.ts → redirect ke /dashboard
```

## Admin Login

```text
Admin Login (/admin/login)
    │
    ▼
Firebase Auth (email/password)
    │
    ▼
Cek Firestore: users/{uid}.role === "admin"
    │
    ├── bukan admin → tampil error
    └── admin → redirect ke /admin/users
```

## Logout

```text
Firebase signOut()
    │
    ▼
authStore.clearUser()
    │
    ▼
redirect ke /login
```

---

# Middleware (Route Protection)

Lokasi: `middleware.ts`

Aturan:
- `/admin/*` — redirect ke `/admin/login` jika belum ada session token
- `/(dashboard)/*` — redirect ke `/login` jika belum login
- `/(auth)/*` — redirect ke `/dashboard` jika sudah login

---

# Firestore Pattern

## Collection Structure

```text
users/           — profil pengguna
notifications/   — notifikasi per user
settings/        — konfigurasi global (tema, dll.)
```

Semua dokumen harus memiliki field:

```typescript
{
  id: string;
  createdAt: Timestamp;
  updatedAt: Timestamp;
  createdBy: string;
}
```

## Security Rules (prinsip)

- `users/{uid}` — hanya pemilik UID yang dapat baca/tulis data sendiri
- `settings/*` — read publik, write hanya oleh admin (via server)

---

# Navigation Structure

## User App

```text
Bottom Navigation
├── Dashboard   (/dashboard)
├── Notification (/notification)
├── Profile     (/profile)
└── Settings    (/settings)
```

## Admin Panel

```text
Admin Sidebar
├── Users       (/admin/users)
└── Theme       (/admin/theme)
```

---

# Error Handling Strategy

Semua error harus melalui:

```typescript
handleError(error);
```

Tujuan:
- Logging konsisten
- Pesan error konsisten (dari `constants/messages.ts`)
- Mudah diintegrasikan dengan monitoring

---

# Performance Rules

* Gunakan Server Component secara default.
* Gunakan Client Component hanya jika diperlukan (`"use client"`).
* Lazy load halaman berat.
* Hindari fetch berulang — gunakan Zustand store sebagai cache ringan.
* Simpan state global seminimal mungkin.
* Firebase Admin SDK hanya berjalan di server (API Routes), tidak pernah di-bundle ke client.

---

# Security Rules

* Env var server (`FIREBASE_SERVICE_ACCOUNT_KEY`) tidak boleh diawali `NEXT_PUBLIC_`.
* Semua operasi Admin SDK harus verifikasi idToken caller terlebih dahulu.
* Admin tidak dapat menghapus atau mengubah role akunnya sendiri.

---

# Future Expansion

Arsitektur harus mendukung:

* Push Notification
* Multi Role User (sudah sebagian: `admin` dan `user`)
* Multi Tenant
* Subscription
* Audit Trail
* Offline Mode
* PWA (sudah ada `public/manifest.json` dan service worker)
