# ARSITEKTUR PROYEK

## Overview

Proyek ini adalah Starter Kit Web Mobile berbasis:

* Next.js App Router
* TypeScript
* Firebase Authentication
* Firestore
* Firebase Storage
* Zustand
* Tailwind CSS

Tujuan utama adalah menyediakan fondasi aplikasi yang cepat dikembangkan, mudah dipelihara, dan scalable.

---

# Arsitektur High Level

```text
User
 │
 ▼
Next.js UI
 │
 ├── Components
 ├── Hooks
 ├── Zustand Store
 │
 ▼
Services Layer
 │
 ├── Auth Service
 ├── Firestore Service
 └── Storage Service
 │
 ▼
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
│
├── components/
│   ├── ui/
│   ├── forms/
│   ├── layout/
│   └── shared/
│
├── firebase/
│   ├── config.ts
│   ├── auth.ts
│   ├── firestore.ts
│   └── storage.ts
│
├── services/
│   ├── userService.ts
│   ├── profileService.ts
│   └── notificationService.ts
│
├── store/
│   ├── authStore.ts
│   ├── appStore.ts
│   └── uiStore.ts
│
├── hooks/
│
├── types/
│
├── constants/
│
├── utils/
│
└── middleware.ts
```

---

# Layer Responsibility

## UI Layer

Lokasi:

```text
app/
components/
```

Tanggung jawab:

* Menampilkan data
* Mengelola interaksi pengguna
* Tidak berisi business logic kompleks
* Tidak mengakses Firebase secara langsung

---

## Service Layer

Lokasi:

```text
services/
```

Tanggung jawab:

* Business logic
* CRUD Firestore
* Mapping data
* Validasi tambahan

Contoh:

```text
userService.create()
userService.update()
userService.delete()
```

---

## Firebase Layer

Lokasi:

```text
firebase/
```

Tanggung jawab:

* Konfigurasi Firebase
* Inisialisasi SDK
* Helper Auth
* Helper Storage

Tidak boleh berisi business logic aplikasi.

---

## State Layer

Lokasi:

```text
store/
```

Menggunakan:

* Zustand

Tanggung jawab:

* User Session
* Global Loading
* Global Notification
* UI State

---

# Authentication Flow

## Login

```text
User Login
    │
    ▼
Auth Service
    │
    ▼
Firebase Auth
    │
    ▼
Store User Session
    │
    ▼
Redirect Dashboard
```

---

## Logout

```text
User Logout
    │
    ▼
Firebase SignOut
    │
    ▼
Clear Store
    │
    ▼
Redirect Login
```

---

# Firestore Pattern

## Collection Structure

```text
users/
notifications/
settings/
```

Semua collection harus memiliki field:

```typescript
{
  id: string;
  createdAt: Timestamp;
  updatedAt: Timestamp;
  createdBy: string;
}
```

---

# Service Pattern

Contoh:

```typescript
class UserService {
  async getAll() {}

  async getById(id: string) {}

  async create(data: UserCreateRequest) {}

  async update(id: string, data: UserUpdateRequest) {}

  async delete(id: string) {}
}
```

---

# State Management Pattern

## authStore

Data:

```typescript
{
  user: User | null;
  isAuthenticated: boolean;
}
```

---

## uiStore

Data:

```typescript
{
  loading: boolean;
  sidebarOpen: boolean;
}
```

---

# Navigation Structure

```text
Dashboard
│
├── Home
├── Notification
├── Profile
└── Settings
```

Bottom Navigation hanya menampilkan menu utama.

---

# Error Handling Strategy

Semua error harus melalui helper:

```typescript
handleError(error);
```

Tujuan:

* Logging konsisten
* Pesan error konsisten
* Mudah diintegrasikan dengan monitoring

---

# Security Rules

## Firestore

User hanya boleh mengakses data yang diizinkan.

Contoh:

```text
users/{uid}
```

hanya dapat diakses oleh pemilik UID tersebut.

---

# Performance Rules

* Gunakan Server Component secara default.
* Gunakan Client Component hanya jika diperlukan.
* Lazy load halaman berat.
* Hindari fetch berulang.
* Simpan state global seminimal mungkin.

---

# Future Expansion

Arsitektur harus mendukung:

* Push Notification
* Multi Role User
* Multi Tenant
* Subscription
* Audit Trail
* Offline Mode
* PWA
