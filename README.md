# 🎓 DesignLearn - Platform Pembelajaran Design Premium

Platform pembelajaran design interaktif dengan fitur-fitur lengkap untuk belajar design dari pemula hingga profesional.

## ✨ Fitur Utama

### 📚 Kursus Terstruktur
- **3 Kursus Premium**: Graphic Design, UI/UX Design, Web Design
- **5 Level per Kursus**: Progression yang terstruktur dari pemula hingga advanced
- **Gambar & Deskripsi Detail**: Setiap kursus dilengkapi dengan visual yang menarik dan deskripsi lengkap
- **Instruktur Expert**: Informasi detail tentang pengajar dengan pengalaman puluhan tahun

### ✅ Sistem Quiz Interaktif
- **10 Pertanyaan per Level**: Setiap level memiliki quiz dengan 10 soal pilihan ganda
- **Scoring Otomatis**: Sistem penilaian real-time dengan persentase kelulusan
- **Pass Grade 70%**: Minimal nilai untuk melanjutkan ke case study
- **Instant Feedback**: Langsung tahu hasil quiz Anda

### 💼 Case Study & Project
- **Real-World Projects**: Setiap level memiliki case study yang realistis
- **Submission System**: Upload file project, deskripsi, dan portfolio link
- **Detailed Requirements**: Setiap case study memiliki requirements yang jelas
- **Progress Tracking**: Pantau progress learning Anda

### 💳 Sistem Pembayaran
- **Dual Payment Methods**:
  - 📱 **QRIS**: Scan QR code dengan aplikasi pembayaran
  - 🏦 **Bank Transfer**: Transfer ke rekening BCA DesignLearn
- **Instant Access**: Akses kursus langsung setelah pembayaran
- **Course Enrollment**: Kelola kursus yang sudah didaftar

### 🎨 Desain Modern & Unik
- **Color Palette Eksklusif**: Kombinasi Deep Teal, Warm Rose, Mustard Gold yang belum pernah ada
- **Responsive Design**: Sempurna di desktop, tablet, dan mobile
- **Smooth Animations**: Transisi dan animasi yang elegan
- **Modern UI Components**: Button, card, modal, dan form yang modern

### 👤 Sistem Autentikasi
- **Sign Up & Sign In**: Registrasi mudah dan secure
- **User Dashboard**: Dashboard pribadi untuk track progress
- **Course Tracking**: Lihat semua kursus yang sudah didaftar
- **Progress History**: Record riwayat pembelajaran Anda

## 🚀 Cara Menggunakan

### 1. Buka Website
- Buka file `index.html` di browser Anda
- Atau gunakan local server:
  ```bash
  # Jika menggunakan Python 3
  python -m http.server 8000
  
  # Jika menggunakan Node.js
  npx http-server -p 8000
  ```
- Akses di `http://localhost:8000`

### 2. Daftar Akun
- Klik tombol "Masuk" di header
- Pilih "Daftar di sini"
- Isi Nama, Email, dan Password
- Klik "Daftar"

### 3. Lihat Katalog Kursus
- Di halaman Beranda, klik "Lihat Kursus"
- Atau navigasi ke menu "Kursus"
- Pilih kursus yang menarik

### 4. Daftar Kursus
- Klik "Lihat Detail" pada kursus pilihan
- Klik "Daftar Sekarang"
- Pilih metode pembayaran (QRIS atau Bank Transfer)
- Konfirmasi pembayaran
- Akses kursus langsung!

### 5. Mulai Belajar
- Lihat semua 5 level kursus
- Untuk setiap level, ada:
  - **Quiz**: Ujian 10 soal untuk validasi pemahaman
  - **Case Study**: Project praktis untuk aplikasi skill
- Pass grade untuk quiz adalah 70%

### 6. Submit Case Study
- Setelah lulus quiz, buka Case Study
- Isi judul project Anda
- Deskripsikan apa yang Anda buat
- Upload file project (ZIP/PDF)
- Opsi: Tambahkan link portfolio Behance/dribbble
- Klik "Kirim Case Study"

### 7. Track Progress
- Klik "Dashboard" di header setelah login
- Lihat semua kursus yang sudah didaftar
- Monitor progress learning Anda

## 📊 Struktur Data Kursus

### Graphic Design Fundamental (Level 1-5)
- **Level 1**: Color Theory & Basic Principles
- **Level 2**: Typography Mastery
- **Level 3**: Composition & Layout
- **Level 4**: Visual Communication
- **Level 5**: Advanced Design Projects

### UI/UX Design Masterclass (Level 1-5)
- **Level 1**: UX Research Fundamentals
- **Level 2**: Information Architecture & Wireframing
- **Level 3**: High-Fidelity Design & Visual Design
- **Level 4**: Advanced Prototyping & Interaction
- **Level 5**: Product Design & UX Strategy

### Web Design Essentials (Level 1-5)
- **Level 1**: Responsive Design Foundation
- **Level 2**: Modern Web Design & UX
- **Level 3**: E-commerce & Conversion Design
- **Level 4**: Web Animation & Interaction
- **Level 5**: Web Performance & Advanced Topics

## 🎨 Palet Warna Unik

Kombinasi warna yang belum pernah ada di website-website lain:

```css
--primary-color: #0D7D5F;    /* Deep Teal - Professional & Modern */
--secondary-color: #E85D8A;  /* Warm Rose - Energetic & Contemporary */
--accent-color: #D4A574;     /* Mustard Gold - Premium & Warm */
--light-bg: #F5F3F0;         /* Off-white warm */
```

## 📁 Struktur File

```
design-course-website/
├── index.html          # HTML utama (halaman tunggal SPA)
├── app.js             # Logic aplikasi & navigasi
├── data.js            # Data kursus lengkap
├── styles.css         # Styling dengan design unik
└── README.md          # Dokumentasi ini
```

## 🔧 Fitur Teknis

### SPA (Single Page Application)
- Navigasi tanpa reload halaman
- Transisi halus antar view
- State management dengan localStorage

### localStorage Integration
- **Autentikasi**: Simpan user data
- **Course Enrollment**: Track kursus yang sudah didaftar
- **Progress Tracking**: Simpan progress quiz & case study
- **Persistent Data**: Data tersimpan bahkan setelah close browser

### Responsive Breakpoints
- **Desktop**: 1200px+ (full layout)
- **Tablet**: 768px-1199px (adjusted layout)
- **Mobile**: <768px (single column)

## 🎯 Use Cases

### Untuk Pemula
1. Daftar akun
2. Pilih "Graphic Design Fundamental"
3. Mulai dari Level 1
4. Kerjakan quiz dan case study
5. Naik level setelah lulus

### Untuk Designer Intermediate
1. Login dengan akun existing
2. Pilih "UI/UX Design Masterclass"
3. Ikuti advanced topics
4. Submit portfolio-quality projects

### Untuk Web Designer
1. Focus pada "Web Design Essentials"
2. Pelajari responsive design
3. Master e-commerce patterns
4. Implementasi real projects

## 💡 Tips & Tricks

1. **Simpan Progress**: Data automatis disimpan di localStorage
2. **Try Different Methods**: QRIS & Bank Transfer keduanya berfungsi
3. **Project Portfolio**: Gunakan case studies untuk portfolio Anda
4. **Quiz Preparation**: Setiap quiz dirancang untuk reinforce learning
5. **Multiple Attempts**: Bisa retry quiz berkali-kali sampai pass

## 📝 Data Sampel

### Sample Akun untuk Testing
- Email: `test@designlearn.com`
- Password: `test123`
- (Cukup daftar baru untuk testing)

### Sample Payment Data
- **QRIS**: Scan kode di modal pembayaran
- **Bank**: BCA 1234567890 (a.n. PT Design Learn Indonesia)

## 🔐 Security Notes

**⚠️ PENTING**: Ini adalah demo/prototype. Untuk production:
- Implementasi backend authentication (OAuth, JWT)
- Encrypt password dengan bcrypt atau similar
- Setup actual payment gateway (Midtrans, Xendit, etc.)
- Use HTTPS untuk koneksi aman
- Implement server-side validation

## 🌐 Browser Support

- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

## 📞 Support & Updates

Website ini dilengkapi dengan:
- Sistem navigasi yang intuitif
- Form yang user-friendly
- Error handling yang baik
- Responsive design sempurna

## 🎓 Learning Path Recommended

```
Pemula → Graphic Design Fundamental (Level 1-5)
         ↓
         Web Design Essentials (Level 1-5)
         ↓
Intermediate → UI/UX Design Masterclass (Level 1-5)
```

## ✅ Checklist Fitur

- [x] 3 Kursus dengan 5 level masing-masing
- [x] 10 pertanyaan quiz per level (150 total soal)
- [x] Case study untuk setiap level (15 projects)
- [x] Sistem autentikasi (daftar/login)
- [x] Pembayaran QRIS & Bank Transfer
- [x] Dashboard siswa
- [x] Progress tracking
- [x] Desain unik dengan palet warna eksklusif
- [x] Responsive design
- [x] Smooth animations & transitions

## 📈 Future Enhancements

- Integrasi backend API
- Real payment gateway
- Social login (Google, GitHub)
- Community forum
- Peer review system
- Sertifikat digital
- Email notifications
- Video lectures

---

**Dibuat dengan ❤️ untuk DesignLearn Platform**

Versi: 1.0 | Update: November 2025
