# Belajar SKD CPNS

Aplikasi web untuk belajar Seleksi Kompetensi Dasar (SKD) CPNS: latihan per topik, simulasi tryout CAT dengan timer, pembahasan tiap soal, cek passing grade, statistik kelemahan, dan rangkuman materi TWK.

**Buka aplikasi:** https://andiarifin171-prog.github.io/belajar-cpns/

## Fitur

- **Latihan per topik** — pilih TWK, TIU, atau TKP, lalu subtopik dan jumlah soal. Jawaban langsung dinilai dan pembahasan muncul.
- **Simulasi tryout CAT** — 110 soal (TWK 30, TIU 35, TKP 45), timer 100 menit, tombol ragu-ragu, panel nomor soal. Soal yang belum pernah keluar didahulukan.
- **Cek passing grade** — mengacu pada KepmenPANRB No. 674 Tahun 2026 (formasi umum): TWK 65, TIU 80, TKP 166.
- **Statistik** — grafik skor tryout dan persentase benar per subtopik.
- **Materi TWK** — rangkuman Pancasila, UUD 1945, sejarah, NKRI, bela negara, dan lainnya.
- **Soal TIU numerik otomatis** — angka acak, tidak pernah habis.
- **Profil di perangkat** — satu HP/laptop bisa dipakai bergantian, riwayat tiap orang terpisah.
- **Kode cadangan** — pindahkan progres ke perangkat lain (Statistik → Cadangkan & pulihkan).

## Cara instal

| Perangkat | Langkah |
|---|---|
| Android | Buka link di Chrome → menu ⋮ → **Tambahkan ke layar utama** / **Instal aplikasi** |
| iPhone / iPad | Buka link di Safari → tombol Bagikan → **Tambah ke Layar Utama** |
| Laptop | Buka link di Chrome atau Edge → klik ikon instal di bilah alamat |

Aplikasi ini **online**: perlu internet saat dibuka, dan selalu menampilkan versi terbaru. Riwayat dan statistik tersimpan di perangkat masing-masing (tidak ada login).

## Isi repositori

| File | Fungsi |
|---|---|
| `index.html` | Seluruh tampilan dan logika aplikasi |
| `soal.json` | Bank soal |
| `manifest.webmanifest`, `icons/` | Nama dan ikon saat diinstal |
| `sw.js`, `offline.html` | Menampilkan pesan "Tidak ada koneksi" saat offline |

## Format soal (`soal.json`)

Satu soal TWK/TIU — jawaban benar **selalu di posisi pertama** (`o[0]`); urutan pilihan diacak otomatis saat tampil:

```json
{"id":"TWK001","b":"TWK","s":"Pancasila","q":"Teks soal ...","o":["Jawaban benar","Salah 1","Salah 2","Salah 3","Salah 4"],"p":"Pembahasan."}
```

Satu soal TKP — pilihan diurutkan dari **skor 5 ke skor 1**:

```json
{"id":"TKP001","b":"TKP","s":"Pelayanan Publik","q":"Situasi ...","o":["Skor 5","Skor 4","Skor 3","Skor 2","Skor 1"],"p":"Pembahasan."}
```

Subtopik (`s`) yang dikenali:

- **TWK:** Pancasila, UUD 1945, Sejarah, NKRI, Bhinneka Tunggal Ika, Nasionalisme, Bela Negara, Bahasa Negara, Integritas, Isu Kekinian
- **TIU:** Sinonim, Antonim, Analogi, Silogisme, Analitis, Deret Angka, Berhitung, Perbandingan Kuantitatif, Soal Cerita, Figural & Pola
- **TKP:** Pelayanan Publik, Jejaring Kerja, Sosial Budaya, Teknologi Informasi, Profesionalisme, Anti-Radikalisme

Teks soal boleh memakai `<b>` dan `<br>`; tag lain ditampilkan sebagai teks biasa.

## Cara update

1. Ubah `soal.json` (tambah soal baru dengan `id` unik) atau `index.html`.
2. Naikkan `APPVER` di `index.html` bila ada perubahan aplikasi.
3. Commit ke branch `main`. GitHub Pages memperbarui situs dalam 1–2 menit; pengguna mendapat versi baru saat membuka aplikasi.

## Catatan

Soal disusun secara orisinal mengikuti pola dan kisi-kisi SKD CPNS 2020–2026, bukan soal resmi BKN. Aturan ujian dapat berubah setiap tahun; selalu cek pengumuman resmi BKN dan KemenPANRB.

## Versi

- **1.4.0** — seluruh soal TIU (150) ditulis ulang ke tingkat sulit (deret bertingkat, silogisme multi-premis, analitis multisyarat, soal cerita beberapa langkah); semua jawaban hitungan dan analitis diverifikasi program; generator numerik mode sulit.
- **1.3.0** — seluruh soal TWK (143) ditulis ulang ke tingkat HOTS: soal kasus dan analisis pasal, pengecoh lebih mirip, panjang jawaban seimbang.
- **1.2.0** — seluruh soal TKP (197) ditulis ulang ke tingkat sulit: pilihan jawaban lebih seimbang panjangnya dan selisih skor 4–5 lebih tipis.
- **1.1.0** — profil di perangkat, kode cadangan, dukungan instal (manifest, ikon), pesan offline.
- **1.0.0** — rilis awal: 508 soal, latihan, tryout CAT, hasil, statistik, materi TWK.
