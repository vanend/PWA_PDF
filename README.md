# PDF Studio Pro (PWA)

Aplikasi web Progressive Web App (PWA) untuk membaca PDF, menambahkan anotasi, mengatur halaman, mengekspor PDF baru, dan mengonversi halaman PDF menjadi gambar PNG HD—baik per halaman maupun gabungan (**1 Hal**, **2 Hal**, **4 Hal**, **6 Hal**) dengan tata letak **Grid** atau **Memanjang ke Bawah (1 Kolom)**.

## Struktur Berkas untuk GitHub
- `index.html` — Antarmuka utama aplikasi dan modal ekspor PNG/PWA
- `style.css` — Gaya tampilan dan animasi antarmuka
- `app.js` — Logika PDF.js, anotasi, pengaturan halaman, ekspor PDF (`pdf-lib`), dan penggabungan PNG HD (`JSZip`)
- `manifest.json` — Konfigurasi instalasi PWA dan ikon
- `sw.js` — *Service worker* untuk *caching* aset aplikasi secara *offline*
- `icons/` — Ikon aplikasi (`icon.svg`, `icon-192x192.png`, `icon-512x512.png`)

## Cara Unggah ke GitHub & Aktifkan GitHub Pages
1. Buat repositori baru di GitHub (misalnya `pdf-studio-pro`).
2. Ekstrak berkas ZIP paket lengkap ini, lalu unggah seluruh isi folder ke *branch* `main` repositori Anda.
3. Buka **Settings → Pages**, pilih **Deploy from a branch**, arahkan ke *branch* `main` dan folder `/ (root)`, lalu simpan.
4. Akses URL GitHub Pages Anda melalui *browser* desktop atau ponsel dan gunakan opsi **Install / Add to Home Screen**.
