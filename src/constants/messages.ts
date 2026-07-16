export const MESSAGES = {
  // Auth
  AUTH: {
    LOGIN_SUCCESS: "Login berhasil.",
    LOGIN_FAILED: "Email atau password salah.",
    REGISTER_SUCCESS: "Akun berhasil dibuat.",
    REGISTER_FAILED: "Gagal membuat akun.",
    LOGOUT_SUCCESS: "Berhasil logout.",
    RESET_PASSWORD_SENT: "Link reset password telah dikirim ke email kamu.",
    UNAUTHORIZED: "Silakan login terlebih dahulu.",
  },

  // Profile
  PROFILE: {
    UPDATE_SUCCESS: "Profil berhasil diperbarui.",
    UPDATE_FAILED: "Gagal memperbarui profil.",
    UPLOAD_SUCCESS: "Foto profil berhasil diperbarui.",
    UPLOAD_FAILED: "Gagal mengupload foto.",
  },

  // General
  GENERAL: {
    LOADING: "Memuat...",
    ERROR: "Terjadi kesalahan. Silakan coba lagi.",
    NOT_FOUND: "Data tidak ditemukan.",
    SAVE_SUCCESS: "Data berhasil disimpan.",
    DELETE_SUCCESS: "Data berhasil dihapus.",
    NETWORK_ERROR: "Koneksi bermasalah. Periksa internet kamu.",
  },
} as const;
