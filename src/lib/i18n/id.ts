export const id = {
  siteName: "Bank Soal UAS",
  tagline: "Kumpulan soal Ujian Akhir Semester Ilmu Hadis dan Hukum Keluarga Islam.",
  nav: {
    exams: "Soal",
    donate: "Dukung pengembang",
    login: "Masuk",
    register: "Daftar",
    logout: "Keluar",
    dashboard: "Dasbor",
  },
  language: { label: "Bahasa", id: "Indonesia", ar: "العربية" },
  auth: {
    loginTitle: "Masuk",
    registerTitle: "Daftar",
    name: "Nama",
    email: "Email",
    password: "Kata sandi",
    passwordHint: "Minimal 8 karakter.",
    loginSubmit: "Masuk",
    registerSubmit: "Buat akun",
    toRegister: "Belum punya akun?",
    toLogin: "Sudah punya akun?",
    noReset: "Lupa kata sandi? Hubungi admin untuk mengatur ulang.",
    pending: "Memproses…",
    errors: {
      invalid: "Email atau kata sandi salah.",
      exists: "Email ini sudah terdaftar.",
      passwordLength: "Kata sandi minimal 8 karakter.",
      tooMany: "Terlalu banyak percobaan. Coba lagi nanti.",
      banned: "Akun ini ditangguhkan.",
      generic: "Terjadi kesalahan. Coba lagi.",
    },
  },
  dashboard: { title: "Dasbor", signedInAs: "Masuk sebagai" },
  admin: { title: "Admin" },
};

export type Dictionary = typeof id;

