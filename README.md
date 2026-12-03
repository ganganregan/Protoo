# Regan (Gan) — Cosmic Portfolio

Portfolio responsif bertema cosmic, dibuat dengan React, Vite, Tailwind CSS, Framer Motion, React Three Fiber, Three.js, dan Rapier.

## Menjalankan

1. Buka folder project di terminal.
2. Jalankan `npm install`.
3. Jalankan `npm run dev`, lalu buka alamat lokal yang ditampilkan Vite.

`npm run build` menyiapkan versi produksi di `dist/`.

## Mengganti konten

- Edit `src/data/portfolioConfig.js` untuk nama, deskripsi, pendidikan, pengalaman, proyek, sertifikat, pencapaian, stack, email, tautan Spotify, dan akun sosial.
- Ganti ilustrasi profil `public/profile-placeholder.svg` dengan fotomu, lalu ubah `profile.avatar` di `src/data/portfolioConfig.js`.
- Preview proyek tersimpan di `public/previews/`.

## Interaksi

- Kartu ID 3D memakai rigid-body Rapier dan bisa ditarik dengan mouse atau sentuhan.
- Tombol speaker di navbar menyalakan atau mematikan nada ambient sintetis lokal. Audio tidak dikirim ke layanan lain.
- Playlist Spotify memakai iframe resmi; masukkan tautan playlist pribadi ke `profile.spotifyUrl` agar embed muncul.
- Guestbook menyimpan maksimal 24 pesan di `localStorage` browser saat ini. Foto dipotong dan diperkecil sebelum disimpan; pesan tidak dikirim ke server.
- Form kontak membuka aplikasi email. Tambahkan alamat tujuan di `profile.email` agar form dapat dipakai.
- Link Instagram, TikTok, GitHub, dan playlist Spotify dibiarkan kosong sampai alamat aslinya ditambahkan.
