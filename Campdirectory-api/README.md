# CampDirectory — Backend API

REST API untuk aplikasi direktori, ulasan, wishlist, dan reservasi tempat camping yang dibangun menggunakan Laravel dan autentikasi Laravel Sanctum.

## Tech Stack

* **Framework:** Laravel (PHP)
* **Autentikasi:** Laravel Sanctum (Bearer Token)
* **Database:** MySQL / PostgreSQL (sesuai konfigurasi `.env`)

## Prasyarat & Setup Lokal

1. Masuk ke folder backend:
   ```bash
   cd backend
   ```
2. Install dependensi Composer:
   ```bash
   composer install
   ```
3. Salin file environment dan generate application key:
   ```bash
   cp .env.example .env
   php artisan key:generate
   ```
4. Atur koneksi database pada file `.env` (`DB_CONNECTION`, `DB_HOST`, `DB_PORT`, `DB_DATABASE`, `DB_USERNAME`, `DB_PASSWORD`).
5. Jalankan migrasi (dan seeder jika tersedia):
   ```bash
   php artisan migrate --seed
   ```
6. Jalankan server lokal:
   ```bash
   php artisan serve
   ```
   API akan berjalan di `http://localhost:8000/api`.

## Struktur Folder Utama
```text
app/
├── Http/
│   └── Controllers/
│       └── Api/          # AuthController, CampController, BookingController, ReviewController, SavedCampController, ProfileController
└── Models/               # User, Camp, Booking, Review, SavedCamp, (CampPhoto, CampAccommodation jika ada)

database/
├── migrations/           # Skema tabel users, camps, bookings, reviews, saved_camps, dll.
└── seeders/              # Data awal tempat camping & akun demo

routes/
└── api.php               # Definisi semua endpoint REST API & middleware auth:sanctum
```

## Daftar Endpoint Utama

### Autentikasi & Profil
* `POST /api/register` — pendaftaran akun baru
* `POST /api/login` — login dan mendapatkan token Sanctum
* `POST /api/logout` — logout (membutuhkan Bearer Token)
* `GET /api/user` — mengambil data user yang sedang login

### Camps
* `GET /api/camps` — daftar semua tempat camping
* `GET /api/camps/{id}` — detail tempat camping (beserta foto/galeri, akomodasi, fasilitas, dan ulasan)

### Saved Camps (Wishlist) *(Protected)*
* `GET /api/saved-camps` — daftar camp yang disimpan oleh user
* `POST /api/saved-camps/toggle` — tambah/hapus camp dari wishlist (`{ camp_id }`)

### Reviews *(Protected)*
* `GET /api/my-reviews` — riwayat ulasan milik user yang sedang login
* `POST /api/reviews` — mengirim ulasan baru untuk sebuah camp
  * **Payload & Validasi:**
    * `camp_id` (`required|exists:camps,id`)
    * `rating` (`required|integer|min:1|max:5`)
    * `comment` (`required|string`)

### Bookings *(Protected)*
* `GET /api/bookings` — riwayat booking milik user (relasi `camp`)
* `GET /api/bookings/{booking}` — detail booking (hanya pemilik booking yang dapat mengakses)
* `POST /api/bookings` — membuat reservasi baru
  * **Payload & Validasi:**
    * `camp_id` (`required|exists:camps,id`)
    * `check_in_date` (`required|date|after_or_equal:today`)
    * `check_out_date` (`required|date|after:check_in_date`)
    * `number_of_guests` (`required|integer|min:1`)
    * `total_price` (`required|numeric|min:0`)
  * **Catatan Penyimpanan:** Nilai `number_of_guests` disimpan ke kolom `guests_count` di tabel `bookings`, dengan `booking_code` otomatis berformat `CAMP-YYYYMMDD-XXXXX` dan status awal `pending`.

## Konvensi & Catatan
* Semua endpoint yang dilindungi middleware `auth:sanctum` membutuhkan header `Authorization: Bearer <token>` dan `Accept: application/json`.
* Error validasi dikembalikan dengan status HTTP `422 Unprocessable Entity` beserta objek `errors` per field.