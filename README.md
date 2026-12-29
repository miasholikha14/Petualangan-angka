# Petualangan Angka Ceria — SDN Susukanrejo I

Website statis LKPD interaktif digital **Matematika Kelas 1 SD (Fase A)** untuk materi **Mengurutkan Bilangan (1 sampai 20)**.

Aplikasi ini berjalan **100% di browser** tanpa backend, tanpa database, tanpa login, dan tanpa API key — gratis dipublikasikan lewat **GitHub Pages**.

## Fitur Utama

1. **Beranda**: Identitas SDN Susukanrejo I, kolom nama siswa wajib diisi, tombol lanjut/mulai ulang.
2. **Petunjuk Belajar**: Panduan sederhana ramah anak kelas 1 SD.
3. **Ayo Belajar**: 4 materi interaktif bergambar benda konkret + papan angka 1–20 yang dapat diklik.
4. **Game 1 — Susun Angkanya!**: 5 level mengurutkan bilangan dari terkecil ke terbesar.
5. **Game 2 — Tantangan Angka**: 3 permainan (Urutkan dari Terbesar, Sebelum & Sesudah, Angka Hilang), masing-masing 5 soal.
6. **Latihan Soal**: 10 soal pilihan ganda bervariasi dengan ilustrasi, tanpa kunci jawaban sebelum selesai.
7. **Hasil Belajarku**: Nilai otomatis `(Benar / 10) × 100`, predikat, bintang, piala, dan pembahasan setelah selesai.

## Menjalankan & Build Secara Lokal

```bash
npm install
npm run dev      # Menjalankan mode pengembangan
npm run build    # Membangun website statis ke folder dist/
npm run preview  # Menguji hasil folder dist/
```

## Publikasi Gratis ke GitHub Pages

1. Unggah proyek ini ke repositori GitHub (branch `main`).
2. Buka **Settings → Pages** di repositori GitHub Anda.
3. Pada bagian **Build and deployment → Source**, pilih **GitHub Actions**.
4. Workflow `.github/workflows/deploy.yml` akan otomatis menjalankan `npm ci` dan `npm run build`, lalu menerbitkan isi folder `dist/` ke alamat `https://<username>.github.io/<nama-repo>/`.
