<?php

namespace Database\Seeders;

use App\Models\Camp;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class CampSeeder extends Seeder
{
    public function run(): void
    {
        $camps = [
            [
                'name' => 'Gunung Bromo',
                'slug' => 'gunung-bromo',
                'category' => 'Gunung',
                'location' => 'Bantul, Yogyakarta',
                'latitude' => -7.9425,
                'longitude' => 112.9530,
                'price_per_night' => 159000,
                'description' => 'Plawangan Senaru adalah tempat terbaik untuk menikmati kemegahan kaldera dan panorama alam dari ketinggian. Menyajikan pemandangan sunset spektakuler.',
                'facilities' => [
                    'basic' => ['Kamar mandi', 'Sumber listrik', 'Sinyal Handphone', 'Mushola'],
                    'extra' => ['Cafetaria', 'Akses Sungai', 'Api Unggun'],
                ],
                'image_url' => '/camp-mountain1.png',
                'rating_avg' => 5.00,
                'photos' => ['/camp-mountain1.png'],
                'accommodations' => [
                    ['name' => 'Sewa Tenda di Lokasi', 'note' => '( Bayar harga sewa tenda dan lahanya )'],
                    ['name' => 'Bawa Tenda Sendiri', 'note' => '( Bayar sewa lahan )'],
                    ['name' => 'Campervan Area', 'note' => '( Bisa parkir mobil di samping tenda )'],
                ],
            ],
            [
                'name' => 'Hutan Bambu',
                'slug' => 'hutan-bambu',
                'category' => 'Hutan',
                'location' => 'Boyolali, Jawa Tengah',
                'latitude' => -7.7000,
                'longitude' => 110.6500,
                'price_per_night' => 250000,
                'description' => 'Suasana asri di tengah rimbunnya hutan bambu yang sejuk, sangat cocok untuk kamu yang mencari ketenangan dan udara segar jauh dari perkotaan.',
                'facilities' => [
                    'basic' => ['Kamar mandi', 'Sumber listrik', 'Mushola'],
                    'extra' => ['Api Unggun', 'Area Outbound'],
                ],
                'image_url' => '/camp-forest1.jpg',
                'rating_avg' => 5.00,
                'photos' => ['/camp-forest1.jpg'],
                'accommodations' => [
                    ['name' => 'Sewa Tenda di Lokasi', 'note' => '( Termasuk matras )'],
                    ['name' => 'Bawa Tenda Sendiri', 'note' => '( Sewa lahan saja )'],
                ],
            ],
            [
                'name' => 'Pantai Suo',
                'slug' => 'pantai-suo',
                'category' => 'Pantai',
                'location' => 'Kebumen, Jawa Tengah',
                'latitude' => -7.6500,
                'longitude' => 109.9000,
                'price_per_night' => 230000,
                'description' => 'Mendengar deburan ombak langsung dari depan tenda. Spot terbaik untuk menikmati angin laut malam dan sunrise di pagi hari.',
                'facilities' => [
                    'basic' => ['Kamar mandi', 'Sumber listrik', 'Mushola'],
                    'extra' => ['Cafetaria', 'Sewa Alat Pancing'],
                ],
                'image_url' => '/camp-beach1.jpg',
                'rating_avg' => 5.00,
                'photos' => ['/camp-beach1.jpg'],
                'accommodations' => [
                    ['name' => 'Sewa Tenda Pantai', 'note' => '( Tenda khusus angin laut )'],
                    ['name' => 'Bawa Tenda Sendiri', 'note' => '( Bayar sewa lahan pasir )'],
                ],
            ],
            [
                'name' => 'Gunung Rinjani',
                'slug' => 'gunung-rinjani',
                'category' => 'Gunung',
                'location' => 'Lombok, Nusa Tenggara Barat',
                'latitude' => -8.4083,
                'longitude' => 116.3250,
                'price_per_night' => 220000,
                'description' => 'Pendakian menantang dengan panorama kelas dunia. Merasakan lautan awan langsung dari pos perkemahan utama.',
                'facilities' => [
                    'basic' => ['Sumber air bersih', 'Pos P3K', 'Mushola'],
                    'extra' => ['Guide Lokal', 'Porter Service', 'Api Unggun'],
                ],
                'image_url' => '/camp-mountain1.png',
                'rating_avg' => 5.00,
                'photos' => ['/camp-mountain1.png'],
                'accommodations' => [
                    ['name' => 'Paket Tenda Pendakian', 'note' => '( Lengkap dengan sleeping bag )'],
                    ['name' => 'Tenda Mandiri', 'note' => '( Registrasi jalur pendakian )'],
                ],
            ],
            [
                'name' => 'Hutan Cuyi',
                'slug' => 'hutan-cuyi',
                'category' => 'Hutan',
                'location' => 'Kediri, Jawa Timur',
                'latitude' => -8.1500,
                'longitude' => 112.0000,
                'price_per_night' => 209000,
                'description' => 'Kawasan konservasi alam dengan flora yang beragam dan aliran sungai jernih yang mengalir di sisi area camp.',
                'facilities' => [
                    'basic' => ['Kamar mandi', 'Sumber listrik'],
                    'extra' => ['Akses Sungai', 'Api Unggun'],
                ],
                'image_url' => '/camp-forest1.jpg',
                'rating_avg' => 5.00,
                'photos' => ['/camp-forest1.jpg'],
                'accommodations' => [
                    ['name' => 'Sewa Tenda di Lokasi', 'note' => '( Termasuk lampu tenda )'],
                    ['name' => 'Bawa Tenda Sendiri', 'note' => '( Area tepi sungai )'],
                ],
            ],
            [
                'name' => 'Pantai Pekan',
                'slug' => 'pantai-pekan',
                'category' => 'Pantai',
                'location' => 'Pekanbaru, Riau',
                'latitude' => 0.5250,
                'longitude' => 101.4333,
                'price_per_night' => 119000,
                'description' => 'Destinasi wisata tepi air dengan pasir yang luas dan fasilitas pendukung yang nyaman untuk liburan keluarga.',
                'facilities' => [
                    'basic' => ['Kamar mandi', 'Sumber listrik', 'Mushola', 'Sinyal Handphone'],
                    'extra' => ['Cafetaria', 'Sewa Ban & Pelampung'],
                ],
                'image_url' => '/camp-beach1.jpg',
                'rating_avg' => 5.00,
                'photos' => ['/camp-beach1.jpg'],
                'accommodations' => [
                    ['name' => 'Sewa Tenda di Lokasi', 'note' => '( Termasuk tikar pantai )'],
                    ['name' => 'Bawa Tenda Sendiri', 'note' => '( Area khusus )'],
                ],
            ],
        ];

        foreach ($camps as $item) {
            $photos = $item['photos'] ?? [];
            $accommodations = $item['accommodations'] ?? [];
            unset($item['photos'], $item['accommodations']);

            $camp = Camp::updateOrCreate(
                ['slug' => $item['slug'] ?? Str::slug($item['name'])],
                $item
            );

            // Reset & re-seed relasi agar tetap idempoten saat db:seed dijalankan ulang
            $camp->photos()->delete();
            foreach ($photos as $index => $url) {
                $camp->photos()->create([
                    'image_url' => $url,
                    'sort_order' => $index,
                ]);
            }

            $camp->accommodations()->delete();
            foreach ($accommodations as $acc) {
                $camp->accommodations()->create([
                    'name' => $acc['name'],
                    'note' => $acc['note'] ?? null,
                ]);
            }
        }
    }
}