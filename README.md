# Portofolio — Wahyu Cahyaningrum Kusumawati

Situs portofolio satu halaman: **Full-Stack WebGIS Developer · Geodetic Engineer (UGM)**.
Dwibahasa (ID/EN), murni HTML + CSS + JavaScript, tanpa framework, tanpa build, tanpa CDN.
Aman untuk CSP ketat di `vercel.json`.

## Struktur halaman

1. **Hero**: nama, peran, tagline, tombol "Lihat WebGIS" + "Unduh CV", 4 angka utama
2. **WebGIS**: 9 kartu bergambar; detail (fitur, arsitektur, stack) ada di modal
3. **Peta**: 20 peta, masing-masing tampil sebagai thumbnail, dengan filter per kategori
4. **Data Analyst**: 12 dashboard + 6 dokumen tata kelola data, masing-masing tampil sebagai thumbnail
5. **Pengalaman**: satu baris per peran, "Rincian" bisa dibuka
6. **Tentang**: intro singkat, skill, pendidikan, sertifikasi
7. **Kontak**

Klik thumbnail peta/dashboard untuk membuka tampilan besar; geser dengan tombol panah,
keyboard (← →), atau swipe di HP.

## Mengedit isi — semua di `assets/js/data.js`

- `short` = 1 kalimat (±15 kata), tampil di kartu. `summary`/`features` hanya tampil di modal.
  Jaga aturan ini supaya halaman tidak kembali penuh tulisan.
- **WebGIS baru** → tambah objek di `webgis`. Isi `links: [{ type: "live", url: "..." }]`
  supaya tombol **Live demo** muncul.
- **Screenshot WebGIS** → simpan sebagai WebP di `assets/img/screenshots/`
  (`ainaro.webp`, `dppt.webp`, `caraulun.webp`, `sibangjo.webp`), lebar ±1600 px,
  plus versi kecil (lebar ±720 px) dengan nama sama di `assets/img/thumbs/screenshots/`.
  Selama belum ada, kartu menampilkan sampul grafis otomatis.
- **CV** → `profile.cv.en` / `profile.cv.id`. File disimpan di `assets/cv/`.
- **Peta baru** → tambah satu baris di `maps` (pilih `cat` dari `mapCategories`).
- **Dashboard baru** → tambah satu baris di `dashboards` (pilih `cat` dari `dashCategories`).
  Isi `tableau` dengan URL Tableau Public bila ada, tombolnya otomatis muncul.
- **Kategori baru** → tambah di `mapCategories` / `dashCategories`; chip filter muncul otomatis.
- **Angka hero** → `stats`.

## Gambar

Semua gambar sudah dikonversi ke WebP ukuran web (peta maks. 2400 px, dashboard 1800 px),
dengan thumbnail di `assets/img/thumbs/`. Jangan unggah PNG resolusi cetak (puluhan MB)
langsung ke situs; simpan file aslinya di tempat lain.

Contoh konversi gambar baru (Python + Pillow):

```python
from PIL import Image
im = Image.open("peta.png").convert("RGB")
im.thumbnail((2400, 2400)); im.save("assets/img/maps/peta.webp", quality=82)
im.thumbnail((720, 720));   im.save("assets/img/thumbs/maps/peta.webp", quality=78)
```

## Uji lokal & deploy

`python3 -m http.server 8080` → buka `http://localhost:8080`.
Deploy: push ke GitHub, Vercel akan redeploy otomatis (Framework: Other, tanpa build command).

## Kerahasiaan

Data DPPT Bojonegoro bersifat rahasia: tidak ada link publik, dan screenshot wajib di-blur
(nama pemilik, NIB, koordinat presisi) sebelum diunggah.
