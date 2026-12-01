# BantuIn Landing Page

Landing page statis BantuIn yang dibuat menggunakan HTML, CSS, dan JavaScript.

## Struktur proyek

```text
bantuin-landing-page/
├── assets/
│   └── logo.svg
├── css/
│   └── style.css
├── js/
│   └── main.js
├── index.html
├── README.md
└── .gitignore
```

## Menjalankan secara lokal

Buka `index.html` di browser. Untuk pengujian yang lebih konsisten, jalankan folder ini menggunakan server lokal sederhana.

## Formulir pendaftaran minat

Saat ini `FORM_ENDPOINT` di `js/main.js` masih kosong. Formulir dapat memeriksa kelengkapan data dan menampilkan pesan mode pratinjau, tetapi belum menyimpan/mengirim data. Agar lead benar-benar terkumpul, hubungkan endpoint dari layanan formulir atau Google Apps Script pada variabel `FORM_ENDPOINT`.

## Deploy ke Vercel

Impor repository GitHub di Vercel dengan Framework Preset `Other`. Proyek ini merupakan situs statis dan tidak memerlukan build command. Pastikan `index.html` berada di root repository.
