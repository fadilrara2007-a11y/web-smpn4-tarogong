# 🎓 Platform Web Pembelajaran Interaktif SMPN 4 Tarogong Kidul (PATARKID)

Website pembelajaran mandiri, cerdas, dan interaktif untuk **SMP Negeri 4 Tarogong Kidul**, Kabupaten Garut. Dirancang khusus dengan estetika **Modern Academic & Glassmorphism Clean** bernuansa edukatif yang segar, ramah remaja, dan jauh dari kesan template kaku portal berita lama.

---

## 🌟 Fitur Utama & Struktur Halaman

1. **Beranda (Home)**
   - Banner sambutan dinamis menyesuaikan waktu pengguna (*Pagi / Siang / Sore / Malam*).
   - Headline atraktif & visual stack kartu simulasi aktivitas belajar siswa.
   - 4 Kartu Statistik Sekolah Terverifikasi (Siswa Aktif, Pendidik Inovatif, Modul Digital, Tingkat Kepuasan).
   - 4 Shortcut Cepat Fitur Utama.

2. **Profil Sekolah**
   - Visi & 5 Misi Strategis SMPN 4 Tarogong Kidul.
   - 4 Nilai Karakter Pelajar Pancasila (Religius, Berpikir Kritis, Kreatif & Mandiri, Kolaboratif).
   - Sekilas Fasilitas Digital: Smart Class, Lab Komputer Multimedia, Wi-Fi Edukasi, dan E-Library.

3. **Tujuan Web Pembelajaran**
   - 3 Pilar Alih Fungsi: *Self-Paced Learning*, *Instant Feedback Quiz*, & *Gamified Experience*.
   - Komparasi Interaktif: Model Belajar Lama vs Platform Baru PATARKID.

4. **Area Materi Pelajaran (Modul Digital)**
   - Filter Kategori: Sains & Matematika, Bahasa, Teknologi, Sosial & Budaya.
   - Modal Reader Interaktif: Rangkuman materi, struktur teori, dan poin penting untuk persiapan ujian.
   - Tombol "Tandai Sudah Dipelajari" dengan hadiah +25 XP dan lencana prestasi.

5. **Kelas Evaluasi & Dashboard Progres**
   - Simulasi Dashboard Siswa dengan filter jenjang: **Kelas 7, Kelas 8, dan Kelas 9**.
   - Visual Progress Bar capaian materi per mata pelajaran.
   - Koleksi Lencana Keaktifan & Indikator Rata-Rata Nilai.

6. **Zona Kuis Interaktif**
   - Engine kuis pilihan ganda fungsional dengan **Countdown Timer** (30 detik per soal).
   - Umpan balik langsung (benar/salah) disertai ulasan pembahasan detail.
   - Skor otomatis dihitung dengan rekapitulasi benar-salah dan opsi ulangi kuis (*retry*).

7. **Profil Pembuat / Guru Pengembang**
   - Spotlight pendidik pengembang platform, avatar berbingkai glassmorphism, sertifikasi kompetensi, kutipan motivasi, dan jam konsultasi.

8. **Sosial Hub & Footer Resmi**
   - Tautan langsung ke Instagram resmi, YouTube sekolah, dan WhatsApp Helpdesk Bimbingan.
   - Formulir Aspirasi Siswa & Orang Tua interaktif.
   - Alamat lengkap kampus di Tarogong Kidul Garut & tombol *Back-to-top*.

---

## 📁 Struktur Folder Proyek

```
c:\Web Pembelajaran\
├── index.html                  # Entry point HTML & font Plus Jakarta Sans
├── package.json                # Dependensi proyek (React, Tailwind, Lucide)
├── vite.config.js              # Konfigurasi Vite dev server
├── tailwind.config.js          # Skema warna (Navy Blue, Mint Green, Amber Warm)
├── postcss.config.js           # Konfigurasi PostCSS
├── src/
│   ├── main.jsx                # React root mount
│   ├── App.jsx                 # Komponen induk perakitan seluruh section
│   ├── index.css               # Utilitas glassmorphism & kustom scrollbar
│   ├── data/
│   │   ├── schoolData.js       # Data profil sekolah, visi misi, nilai, guru, sosmed
│   │   ├── coursesData.js      # Bank materi dan modul pelajaran per kategori
│   │   └── quizData.js         # Bank soal kuis pilihan ganda & pembahasan
│   └── components/
│       ├── layout/
│       │   ├── Navbar.jsx      # Sticky navbar dengan backdrop blur & mobile drawer
│       │   └── Footer.jsx      # Footer resmi dengan peta navigasi
│       ├── home/
│       │   ├── HeroBanner.jsx  # Dynamic hero banner dengan greeting waktu
│       │   ├── QuickStats.jsx  # 4 statistik sekolah
│       │   └── FeatureShortcuts.jsx # Shortcut cepat
│       ├── profile/
│       │   └── VisionMission.jsx    # Tab interaktif Visi, Misi, Nilai & Fasilitas
│       ├── purpose/
│       │   └── WebPurpose.jsx       # 3 pilar tujuan & komparasi edukasi
│       ├── learning/
│       │   ├── SubjectCards.jsx     # Kartu mapel interaktif
│       │   └── MaterialModal.jsx    # Pop-up reader materi & ringkasan
│       ├── evaluation/
│       │   └── EvaluationDashboard.jsx # Dashboard nilai & progres per kelas
│       ├── quiz/
│       │   └── InteractiveQuiz.jsx  # Kuis interaktif dengan timer & feedback
│       ├── teacher/
│       │   └── TeacherProfile.jsx   # Card pengembang / profil guru
│       └── contact/
│           └── SocialHub.jsx        # Sosmed hub & form aspirasi
```

---

## 🚀 Cara Menjalankan Proyek

1. **Jalankan Development Server**:
   ```bash
   npm run dev
   ```
   Buka peramban pada alamat `http://localhost:3000`.

2. **Build untuk Produksi**:
   ```bash
   npm run build
   ```
   Folder `dist` siap diunggah ke hosting sekolah, Vercel, Netlify, atau GitHub Pages.

---

## ✏️ Panduan Kustomisasi Mudah

- **Menambah / Mengubah Materi**: Buka file `src/data/coursesData.js` dan tambahkan objek mata pelajaran atau modul baru.
- **Menambah Soal Kuis**: Buka file `src/data/quizData.js`, sesuaikan pertanyaan, pilihan jawaban, kunci jawaban, dan pembahasannya.
- **Mengubah Profil / Kontak Sekolah**: Buka file `src/data/schoolData.js` untuk menyesuaikan nomor telepon, alamat, akun Instagram, atau nama guru.
