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

**Progress: 11 / 11 Fase selesai 🎉**
