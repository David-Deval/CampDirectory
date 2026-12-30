<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Review;

class ReviewController extends Controller
{
    public function store(Request $request)
    {
        $request->validate([
            'camp_id' => 'required|exists:camps,id',
            'rating' => 'required|integer|min:1|max:5',
            'comment' => 'required|string',
        ]);

        // Cek apakah user sudah pernah mengulas camp ini sebelumnya (opsional, agar 1 user 1 ulasan per camp)
        $existingReview = Review::where('user_id', $request->user()->id)
            ->where('camp_id', $request->camp_id)
            ->first();

        if ($existingReview) {
            return response()->json([
                'success' => false,
                'message' => 'Anda sudah pernah memberikan ulasan untuk camp ini.',
            ], 422);
        }

        $review = Review::create([
            'user_id' => $request->user()->id,
            'camp_id' => $request->camp_id,
            'rating' => $request->rating,
            'comment' => $request->comment,
        ]);

        // Muat relasi user agar data yang dikembalikan lengkap
        $review->load('user');

        return response()->json([
            'success' => true,
            'message' => 'Ulasan berhasil ditambahkan',
            'data' => $review
        ], 201);
    }

    public function destroy(Request $request, Review $review)
    {
        // Pastikan yang menghapus adalah pemilik ulasan tersebut
        if ($review->user_id !== $request->user()->id) {
            return response()->json([
                'success' => false,
                'message' => 'Unauthorized. Anda tidak berhak menghapus ulasan ini.',
            ], 403);
        }

        $review->delete();

        return response()->json([
            'success' => true,
            'message' => 'Ulasan berhasil dihapus',
        ], 200);
    }
    
    public function myReviews(Request $request)
    {
        $reviews = $request->user()
            ->reviews()
            ->with('camp:id,name,location')
            ->latest()
            ->get();

        return response()->json([
            'success' => true,
            'data' => $reviews,
        ], 200);
    }
}
