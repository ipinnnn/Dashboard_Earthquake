# Dashboard Aktivitas Gempa Bumi Global (M ≥ 4.5)

> Dashboard interaktif yang memvisualisasikan 499 kejadian gempa bumi global bermagnitudo ≥ 4.5 selama 30 hari terakhir (22 November – 22 Desember 2026) menggunakan data resmi dari USGS Earthquake Hazards Program.

Demo: https://dashboardearthquake.vercel.app

## Isi Dashboard
- Chart 1: Tren Frekuensi Harian (Line Chart) menampilkan perbandingan jumlah total kejadian gempa harian (M ≥ 4.5) dan gempa kuat (M ≥ 5.0) selama 30 hari terakhir.
- Chart 2: Top 10 Wilayah Aktivitas Gempa (Bar Chart) membandingkan 10 wilayah atau negara dengan frekuensi kejadian gempa terbanyak.
- Chart 3: Proporsi Kategori Kedalaman (Doughnut Chart) menampilkan persentase distribusi gempa Dangkal (< 70 km), Menengah (70–300 km), dan Dalam (> 300 km).
- Chart 4: Korelasi Kedalaman vs Magnitudo (Scatter Plot) memetakan hubungan kedalaman hiposenter (km) terhadap kekuatan magnitudo gempa (M).
- Fitur interaktif: Tooltip informatif saat hover, 3 dropdown filter dinamis (Wilayah, Magnitudo Minimum, Kategori Kedalaman), tombol Reset, toggle dataset melalui klik legend Chart.js, serta tabel 10 gempa terkuat yang ikut terfilter.
- Animasi: Animasi entrance Chart.js, count-up angka KPI saat halaman dimuat atau difilter, serta CSS fade-in bertahap (`@keyframes fadeInUp`).

## Sumber Data
- Nama dataset: USGS Earthquake Feed M4.5+ Earthquakes, Past 30 Days (`4.5_month.csv`, 499 baris data)
- URL sumber: https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/4.5_month.csv

## Cara Jalankan di Lokal
### Jalur A (static):
Buka `index.html` langsung di browser (atau pakai Live Server di VS Code)

### Jalur B (server):
npx serve .
### atau
python -m http.server 3000
### Buka http://localhost:3000

## Teknologi
- Chart.js v4.4.7 (visualisasi)
- HTML + CSS + JavaScript
- Vercel (deployment)

## Anggota
- Nadhif Atha Zaki (231102007)
- Raihan Ramadhan (2311102040)
- Nia Novela Ariandini (2311102057)
- Muhammad Hamzah Haifan Ma'aruf (2311102091)
- Shafa Adila Santoso (2311102158)

## Lembar Deklarasi Penggunaan AI

> “Kelompok kami, menyatakan bahwa saya **menggunakan** alat AI generatif dalam pengerjaan tugas ini. Seluruh interpretasi, insight, dan kesimpulan yang disampaikan merupakan hasil pemahaman saya sendiri.”

| No | Nama Tools AI | Bagian yang Dibantu | Bentuk Bantuan / Tujuan Prompt | Tingkat Ketergantungan |
| :--- | :--- | :--- | :--- | :--- |
| 1 | Google Gemini | Kerangka Dashboard & Chart.js | Membantu menyusun kerangka kode awal (`index.html`, `style.css`, `app.js`), penyesuaian tema, serta perbaikan diagram | Sedang |
| 2 | Google Gemini | Pembuatan Laporan & Dokumentasi | Membantu merapikan struktur laporan akhir proyek, menyesuaikan isi `README.md` dengan template, dan mengatasi kendala *push* ke GitHub serta *deployment* Vercel | Rendah |

### Screenshot Prompting
![Screenshot Prompting](Ss/1.png)
![Screenshot Prompting](Ss/2.png)
![Screenshot Prompting](Ss/3.png)