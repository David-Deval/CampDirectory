# CampDirectory — Frontend

Aplikasi web direktori, ulasan, wishlist, dan reservasi tempat camping yang dibangun dengan React, TypeScript, dan Vite, terhubung ke REST API Laravel (Sanctum).

## Tech Stack
- **Framework & Build:** React, TypeScript, Vite
- **Routing:** React Router DOM
- **HTTP Client:** Axios (`src/service/api.ts`)
- **Styling:** Tailwind CSS

## Prasyarat & Setup Lokal
1. Masuk ke folder frontend:
   ```bash
   cd Campdirectorys-app
   ```
2. Install dependensi:
   ```bash
   npm install
   ```
3. Pastikan `baseURL` di `src/service/api.ts` sesuai dengan alamat server Laravel (default lokal: `http://localhost:8000/api`).
4. Jalankan server pengembangan:
   ```bash
   npm run dev
   ```

## Scripts
- `npm run dev` — menjalankan server pengembangan Vite
- `npx tsc --noEmit` — pengecekan tipe TypeScript tanpa menghasilkan output build
- `npm run build` — menjalankan typecheck (`tsc -b`) dan build produksi (`vite build`)

## Struktur Folder Utama
```text
src/
├── components/        # Komponen UI (BookingModal, HeroCarousel, ReviewSection, CampGallery, CampAccommodation, dll.)
├── data/              # Definisi tipe & struktur data camp (campData.ts)
├── pages/             # Halaman utama (Home, Explore, CampDetail, Saved, Profile, AuthPage)
└── service/           # Integrasi API & adapter (api.ts, bookingService.ts, campService.ts, campAdapter.ts, savedService.ts)
```

## Catatan Integrasi & Kontrak Payload
- **Autentikasi:** Token disimpan di `localStorage` dengan key `acc_token` dan otomatis disisipkan melalui interceptor Axios (`Authorization: Bearer <token>`). Respon `401` akan menghapus token/user lokal dan mengarahkan ulang ke halaman awal/login.
- **Camps & Adapter:** `campService.ts` mengambil data dari `/camps` dan `/camps/{id}`, lalu dinormalisasi melalui `campAdapter.ts` (`mapApiCampToPlace`) agar sesuai dengan tipe `CampPlace` (termasuk foto/galeri, fasilitas dasar & tambahan, akomodasi, serta ulasan).
- **Saved Camps:** `savedService.ts` menggunakan `GET /saved-camps` dan `POST /saved-camps/toggle` (`{ camp_id }`) dengan dukungan pembaruan UI yang responsif.
- **Reviews:** Ulasan dikirim ke `POST /reviews` dengan payload `{ camp_id, rating, comment }`. State loading (`submitting`) dan pesan error (`errorMessage`) dari `CampDetail` diteruskan ke `ReviewSection`.
- **Bookings:** `bookingService.ts` mengirim `POST /bookings` dengan mapping payload yang selaras dengan validasi Laravel:
  - `camp_id`
  - `accommodation_id` (opsional)
  - `check_in_date`
  - `check_out_date`
  - `number_of_guests`
  - `total_price`
  
  `BookingModal` sudah dilengkapi guard untuk `camp_id` kosong serta pembacaan detail error validasi `422` dari backend.

## Konvensi & Housekeeping
- Pastikan konsistensi kapitalisasi nama file dan import (contoh: `campService.ts` / `../service/campService`) untuk menghindari error `TS1261` pada sistem file yang *case-sensitive*.
- Bersihkan file sementara atau percobaan (`*_2.tsx`, `*_3.tsx`, file `.txt` catatan) sebelum melakukan commit/push akhir.