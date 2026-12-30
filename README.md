# CampDirectory

Aplikasi web direktori, ulasan, wishlist, dan reservasi tempat camping berbasis full-stack dengan arsitektur terpisah antara frontend (**React + TypeScript + Vite**) dan backend (**Laravel Sanctum REST API**).

## Fitur Utama
* **Eksplorasi & Detail Camp:** Daftar tempat camping, galeri foto, fasilitas dasar & tambahan, pilihan akomodasi, dan filter/pencarian.
* **Autentikasi & Profil:** Registrasi, login berbasis Bearer Token (Sanctum), serta halaman profil untuk melihat riwayat reservasi dan ulasan.
* **Wishlist (Saved Camps):** Simpan dan hapus tempat camping favorit dari halaman detail maupun halaman Saved.
* **Ulasan & Rating:** Pengguna yang sudah login dapat mengirim ulasan (`rating` & `comment`) dengan validasi dari backend.
* **Reservasi (Booking):** Form pemesanan dengan validasi tanggal, jumlah tamu, kalkulasi total harga, dan pembuatan kode booking otomatis.

## Tech Stack
* **Frontend:** React, TypeScript, Vite, React Router DOM, Axios, Tailwind CSS
* **Backend:** Laravel (PHP), Laravel Sanctum, MySQL / PostgreSQL

## Struktur Proyek
```text
CampDirectory/
├── Campdirectorys-app/    # Frontend React + TypeScript + Vite
│   └── README.md          # Panduan setup & struktur frontend
├── Campdirectory-api/     # Backend Laravel REST API
│   └── README.md          # Panduan setup, endpoint & validasi backend
└── README.md              # Dokumentasi utama proyek
```

## Quick Start (Lokal)

### 1. Jalankan Backend (Laravel)
```bash
cd Campdirectory-api
composer install
cp .env.example .env
php artisan key:generate
# Atur koneksi database di file .env
php artisan migrate --seed
php artisan serve
```
API berjalan di `http://localhost:8000/api`.

### 2. Jalankan Frontend (React)
Buka terminal baru dari folder root:
```bash
cd Campdirectorys-app
npm install
npm run dev
```
Pastikan `baseURL` di `Campdirectorys-app/src/service/api.ts` mengarah ke `http://localhost:8000/api`.

## Dokumentasi Lengkap
* [Frontend README](./Campdirectorys-app/README.md)
* [Backend README](./Campdirectory-api/README.md)