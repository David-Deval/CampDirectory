<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class UserSeeder extends Seeder
{
    public function run(): void
    {
        $accounts = [
            [
                'name' => 'Test User',
                'username' => 'testuser',
                'email' => 'test@example.com',
                'email_verified_at' => now(),
                'password' => Hash::make('password123'),
                'avatar' => null,
                'phone' => '081234567890',
                'badge' => '🏕️ Pro Camper',
            ],
            [
                'name' => 'Admin Camp',
                'username' => 'admincamp',
                'email' => 'admin@campdirectory.local',
                'email_verified_at' => now(),
                'password' => Hash::make('admin123'),
                'avatar' => null,
                'phone' => '081298765432',
                'badge' => '⛰️ Mountain Climber',
            ],
        ];

        foreach ($accounts as $account) {
            User::updateOrCreate(
                ['email' => $account['email']],
                $account
            );
        }
    }
}