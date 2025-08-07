# 🚗 Manado Trans - Travel & Tour

Aplikasi web modern untuk layanan rental mobil dan paket wisata di Manado dan Bunaken. Dibuat dengan React, Vite, dan Tailwind CSS.

## ✨ Fitur Utama

- **Design Modern & Responsive** - Tampilan yang menarik dan responsif untuk semua device
- **Hero Section yang Menakjubkan** - Background image dengan overlay dan call-to-action yang menarik
- **Layanan Rental Mobil** - Menampilkan berbagai pilihan mobil dengan harga dan fitur
- **Paket Wisata** - Paket wisata eksklusif untuk Manado dan Bunaken
- **Testimoni Pelanggan** - Testimoni dan rating dari pelanggan yang puas
- **Form Kontak** - Form kontak yang mudah digunakan
- **Animasi Smooth** - Transisi dan animasi yang halus untuk UX yang lebih baik

## 🛠️ Tech Stack

- **React 18** - Library JavaScript untuk UI
- **Vite** - Build tool yang cepat
- **Tailwind CSS** - Framework CSS utility-first
- **Lucide React** - Icon library yang modern
- **Responsive Design** - Mobile-first approach

## 🚀 Cara Menjalankan

1. **Clone repository**
   ```bash
   git clone <repository-url>
   cd bapontar
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Jalankan development server**
   ```bash
   npm run dev
   ```

4. **Buka browser**
   ```
   http://localhost:5173
   ```

## 📁 Struktur Proyek

```
src/
├── components/
│   ├── Header.jsx          # Navigation header
│   ├── Hero.jsx           # Hero section
│   ├── CarRental.jsx      # Car rental section
│   ├── TourPackages.jsx   # Tour packages section
│   ├── WhyChooseUs.jsx    # Why choose us section
│   ├── Testimonials.jsx   # Customer testimonials
│   ├── Contact.jsx        # Contact form & info
│   └── Footer.jsx         # Footer section
├── App.jsx                # Main app component
├── App.css               # Global styles
└── index.css             # Tailwind CSS imports
```

## 🎨 Design Features

- **Modern UI/UX** dengan gradient colors dan glassmorphism effects
- **Responsive Design** untuk desktop, tablet, dan mobile
- **Smooth Animations** dengan hover effects dan transitions
- **Professional Color Scheme** (Blue, Yellow, White)
- **Interactive Elements** dengan micro-interactions

## 📱 Responsive Breakpoints

- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

## 🔧 Customization

### Mengubah Warna
Warna utama dapat diubah di file `src/index.css` pada bagian `@layer components`:

```css
.btn-primary {
  @apply bg-gradient-to-r from-blue-600 to-blue-700;
}

.btn-secondary {
  @apply bg-gradient-to-r from-yellow-500 to-orange-500;
}
```

### Mengubah Konten
Konten dapat diubah langsung di file komponen yang sesuai:
- `CarRental.jsx` - Data mobil
- `TourPackages.jsx` - Data paket wisata
- `Contact.jsx` - Informasi kontak

## 📄 License

MIT License - feel free to use this project for your own purposes.

## 🤝 Kontribusi

Kontribusi selalu diterima! Silakan buat pull request atau buka issue untuk saran dan perbaikan.

---

**Dibuat dengan ❤️ untuk Manado Trans**
