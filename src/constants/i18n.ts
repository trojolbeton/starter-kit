/**
 * Terjemahan UI untuk bahasa Indonesia (id) dan Inggris (en).
 * Gunakan hook useTranslation untuk mengakses terjemahan ini.
 */

export const translations = {
  id: {
    // Auth — Login
    "auth.login.title": "Masuk",
    "auth.login.subtitle": "Selamat datang kembali",
    "auth.login.orDivider": "atau",
    "auth.login.googleButton": "Masuk dengan Google",
    "auth.login.googleLoading": "Memuat...",
    "auth.login.forgotPassword": "Lupa password?",
    "auth.login.noAccount": "Belum punya akun?",
    "auth.login.register": "Daftar",

    // Auth — Register
    "auth.register.title": "Daftar",
    "auth.register.subtitle": "Buat akun baru",
    "auth.register.hasAccount": "Sudah punya akun?",
    "auth.register.login": "Masuk",

    // Auth — Forgot Password
    "auth.forgot.title": "Lupa Password",
    "auth.forgot.subtitle": "Masukkan email untuk reset password",
    "auth.forgot.backToLogin": "Kembali ke login",

    // Dashboard
    "dashboard.title": "Beranda",
    "dashboard.welcome": "Selamat datang,",
    "dashboard.quickMenu": "Menu Cepat",
    "dashboard.profile": "Profil",
    "dashboard.notification": "Notifikasi",
    "dashboard.settings": "Pengaturan",
    "dashboard.logout": "Keluar",

    // Profile
    "profile.title": "Profil Saya",
    "profile.editSection": "Edit Profil",
    "profile.changePhoto": "Ganti foto profil",
    "profile.updateSuccess": "Profil berhasil diperbarui.",
    "profile.photoSuccess": "Foto profil berhasil diperbarui.",
    "profile.form.displayName": "Nama Lengkap",
    "profile.form.displayNamePlaceholder": "Nama kamu",
    "profile.form.save": "Simpan Perubahan",

    // Notification
    "notification.title": "Notifikasi",
    "notification.markAllRead": "Tandai semua dibaca",
    "notification.empty.title": "Belum ada notifikasi",
    "notification.empty.description": "Notifikasi baru akan muncul di sini.",
    "notification.loading": "Memuat notifikasi",
    "notification.error": "Terjadi kesalahan saat memuat notifikasi.",
    "notification.retry": "Coba Lagi",
    "notification.unread": "Belum dibaca",
    "notification.badge.info": "Info",
    "notification.badge.success": "Sukses",
    "notification.badge.warning": "Peringatan",
    "notification.badge.error": "Error",

    // Settings
    "settings.title": "Pengaturan",
    "settings.section.display": "Tampilan",
    "settings.section.language": "Bahasa",
    "settings.section.other": "Lainnya",
    "settings.darkMode.label": "Mode Gelap",
    "settings.darkMode.on": "Aktif",
    "settings.darkMode.off": "Nonaktif",
    "settings.darkMode.toggle": "Toggle mode gelap",
    "settings.editProfile.label": "Edit Profil",
    "settings.editProfile.description": "Ubah nama dan foto profil",
    "settings.appVersion.label": "Versi Aplikasi",
    "settings.logout": "Keluar",
  },

  en: {
    // Auth — Login
    "auth.login.title": "Sign In",
    "auth.login.subtitle": "Welcome back",
    "auth.login.orDivider": "or",
    "auth.login.googleButton": "Sign in with Google",
    "auth.login.googleLoading": "Loading...",
    "auth.login.forgotPassword": "Forgot password?",
    "auth.login.noAccount": "Don't have an account?",
    "auth.login.register": "Register",

    // Auth — Register
    "auth.register.title": "Register",
    "auth.register.subtitle": "Create a new account",
    "auth.register.hasAccount": "Already have an account?",
    "auth.register.login": "Sign In",

    // Auth — Forgot Password
    "auth.forgot.title": "Forgot Password",
    "auth.forgot.subtitle": "Enter your email to reset your password",
    "auth.forgot.backToLogin": "Back to login",

    // Dashboard
    "dashboard.title": "Home",
    "dashboard.welcome": "Welcome,",
    "dashboard.quickMenu": "Quick Menu",
    "dashboard.profile": "Profile",
    "dashboard.notification": "Notifications",
    "dashboard.settings": "Settings",
    "dashboard.logout": "Sign Out",

    // Profile
    "profile.title": "My Profile",
    "profile.editSection": "Edit Profile",
    "profile.changePhoto": "Change profile photo",
    "profile.updateSuccess": "Profile updated successfully.",
    "profile.photoSuccess": "Profile photo updated successfully.",
    "profile.form.displayName": "Full Name",
    "profile.form.displayNamePlaceholder": "Your name",
    "profile.form.save": "Save Changes",

    // Notification
    "notification.title": "Notifications",
    "notification.markAllRead": "Mark all as read",
    "notification.empty.title": "No notifications yet",
    "notification.empty.description": "New notifications will appear here.",
    "notification.loading": "Loading notifications",
    "notification.error": "An error occurred while loading notifications.",
    "notification.retry": "Try Again",
    "notification.unread": "Unread",
    "notification.badge.info": "Info",
    "notification.badge.success": "Success",
    "notification.badge.warning": "Warning",
    "notification.badge.error": "Error",

    // Settings
    "settings.title": "Settings",
    "settings.section.display": "Display",
    "settings.section.language": "Language",
    "settings.section.other": "Other",
    "settings.darkMode.label": "Dark Mode",
    "settings.darkMode.on": "On",
    "settings.darkMode.off": "Off",
    "settings.darkMode.toggle": "Toggle dark mode",
    "settings.editProfile.label": "Edit Profile",
    "settings.editProfile.description": "Change name and profile photo",
    "settings.appVersion.label": "App Version",
    "settings.logout": "Sign Out",
  },
} as const;

export type TranslationKey = keyof typeof translations.id;
export type Language = keyof typeof translations;
