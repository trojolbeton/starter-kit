# Environment Variables

Buat file `.env.local` di root proyek dan isi dengan nilai dari Firebase Console.

## Template

```
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key_here
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project_id.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project_id.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id

# Firebase Admin SDK — server-side only (tidak pakai prefix NEXT_PUBLIC_)
# Isi dengan JSON service account dari Firebase Console (satu baris, escape newline)
FIREBASE_SERVICE_ACCOUNT_KEY={"type":"service_account","project_id":"...","private_key":"...","client_email":"..."}
```

## Cara Mendapatkan Service Account Key

1. Buka [Firebase Console](https://console.firebase.google.com)
2. Pilih proyek Anda
3. Klik ikon gear > **Project Settings**
4. Tab **Service accounts**
5. Klik **Generate new private key** → download JSON
6. Buka file JSON, salin seluruh isinya sebagai satu baris (ganti newline `\n` di `private_key` dengan literal `\\n`)
7. Paste sebagai nilai `FIREBASE_SERVICE_ACCOUNT_KEY` di `.env.local`

> **Penting:** Jangan commit file JSON service account ke repository. Simpan hanya di `.env.local`.

## Cara Mendapatkan Nilai

1. Buka [Firebase Console](https://console.firebase.google.com)
2. Pilih proyek Anda
3. Klik ikon gear > **Project Settings**
4. Scroll ke bagian **Your apps**
5. Pilih atau buat Web App
6. Salin nilai dari **Firebase SDK snippet**

## Catatan

- Semua variabel diawali `NEXT_PUBLIC_` agar dapat diakses di sisi client.
- Jangan commit `.env.local` ke repository.
- Pastikan `.env.local` sudah ada di `.gitignore`.