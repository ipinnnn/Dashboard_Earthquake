# Dashboard Aktivitas Gempa Bumi Global (M ≥ 4.5)

> Dashboard interaktif yang memvisualisasikan 499 kejadian gempa bumi global bermagnitudo ≥ 4.5 selama 30 hari terakhir (22 November – 22 Desember 2026) menggunakan data resmi dari USGS Earthquake Hazards Program.

🌐 Demo: https://[isi-link-vercel-anda].vercel.app

## Isi Dashboard
- Chart 1: **Tren Frekuensi Gempa Harian (Line Chart)** — menampilkan jumlah kejadian gempa per hari (M ≥ 4.5 dan M ≥ 5.0) selama 30 hari terakhir.
- Chart 2: **Top 10 Wilayah Aktivitas Gempa (Bar Chart)** — membandingkan wilayah/negara dengan jumlah kejadian gempa terbanyak.
- Chart 3: **Proporsi Kategori Kedalaman (Doughnut Chart)** — distribusi persentase gempa Dangkal (< 70 km), Menengah (70–300 km), dan Dalam (> 300 km).
- Chart 4: **Korelasi Kedalaman vs Magnitudo (Scatter Plot)** — memetakan hubungan kedalaman hiposenter (km) terhadap magnitudo gempa (M).
- Fitur interaktif: Tooltip informatif saat hover, 3 dropdown filter dinamis (Wilayah, Magnitudo Minimum, Kategori Kedalaman) + tombol Reset, serta toggle dataset melalui klik legend Chart.js.
- Animasi: Animasi entrance bawaan Chart.js, animasi count-up angka KPI saat dimuat/difilter, serta CSS fade-in bertahap (`@keyframes fadeInUp`).

## Sumber Data
- Nama dataset: USGS Earthquake Feed — M4.5+ Earthquakes, Past 30 Days (`4.5_month.csv`, 499 baris data)
- URL sumber: https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/4.5_month.csv

## Cara Jalankan di Lokal
# Jalur A (static):
Buka `index.html` langsung di browser (atau pakai Live Server di VS Code)

# Jalur B (local HTTP server):
npx serve .
# atau
python -m http.server 3000
# Buka http://localhost:3000

## Teknologi
- Chart.js v4.4.7 (visualisasi via CDN)
- HTML5 + CSS3 + JavaScript (ES6+)
- Vercel (deployment static)

## Anggota
- Nadhif Atha Zaki (2311102007)

## Lembar Deklarasi Penggunaan AI

> “Saya, **Nadhif Atha Zaki / 2311102007**, menyatakan bahwa saya **menggunakan** alat AI generatif dalam pengerjaan tugas ini. Seluruh interpretasi, insight, dan kesimpulan yang disampaikan merupakan hasil pemahaman saya sendiri.”

| No | Nama Tools AI | Bagian yang Dibantu | Bentuk Bantuan / Tujuan Prompt | Tingkat Ketergantungan | Bukti Screenshot |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | Google Gemini (Antigravity) | Pencarian Sumber Dataset | Mencari tautan dataset gempa bumi resmi USGS (`4.5_month.csv`) sesuai ketentuan proyek | Rendah | ![Screenshot Pencarian Dataset](screenshots/1.jpeg) |
| 2 | Google Gemini (Antigravity) | Kerangka Dashboard & Chart.js | Membantu menyusun kerangka awal `index.html`, `style.css`, serta konfigurasi filter dan 4 chart di `app.js` | Sedang | ![Screenshot Pembuatan Dashboard](screenshots/2.jpeg) |
| 3 | Google Gemini (Antigravity) | Dokumentasi `README.md` | Menyesuaikan struktur `README.md` dan format deklarasi sesuai template panduan tugas | Rendah | ![Screenshot Dokumentasi](screenshots/3.jpeg) |

> *Catatan: Simpan gambar tangkapan layar percakapan AI ke dalam folder `screenshots/` sesuai nama file pada kolom **Bukti Screenshot** (atau sesuaikan path-nya) agar gambar langsung tampil di GitHub.*

