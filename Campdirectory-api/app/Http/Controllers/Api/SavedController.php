<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Saved;

class SavedController extends Controller
{
    public function index(Request $request)
    {
        $savedCamps = Saved::with('camp')
            ->where('user_id', $request->user()->id)
            ->get();

        return response()->json([
            'success' => true,
            'message' => 'Daftar wishlist camp',
            'data' => $savedCamps
        ], 200);
    }
    
    public function toggle(Request $request)
    {
        $request->validate([
            'camp_id' => 'required|exists:camps,id',
        ]);

        $userId = $request->user()->id;
        $campId = $request->camp_id;

        // Cek apakah sudah pernah diserbu/disimpan sebelumnya
        $existing = Saved::where('user_id', $userId)
            ->where('camp_id', $campId)
            ->first();

        if ($existing) {
            // Jika sudah ada, hapus (batalkan simpan)
            $existing->delete();

            return response()->json([
                'success' => true,
                'message' => 'Camp dihapus dari wishlist',
                'is_saved' => false
            ], 200);
        } else {
            // Jika belum ada, tambahkan ke saved
            $saved = Saved::create([
                'user_id' => $userId,
                'camp_id' => $campId,
            ]);

            return response()->json([
                'success' => true,
                'message' => 'Camp berhasil disimpan ke wishlist',
                'is_saved' => true,
                'data' => $saved
            ], 201);
        }
    }
}
