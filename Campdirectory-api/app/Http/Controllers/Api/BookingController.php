<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Booking;
use Illuminate\Support\Str;

class BookingController extends Controller
{
    public function index(Request $request)
    {
        $bookings = Booking::with('camp')
            ->where('user_id', $request->user()->id)
            ->latest()
            ->get();

        return response()->json([
            'success' => true,
            'message' => 'Daftar riwayat booking camp',
            'data' => $bookings
        ], 200);
    }

    public function store(Request $request)
    {
        $request->validate([

            'camp_id' => 'required|exists:camps,id',
            'check_in_date' => 'required|date|after_or_equal:today',
            'check_out_date' => 'required|date|after:check_in_date',
            'number_of_guests' => 'required|integer|min:1',
            'total_price' => 'required|numeric|min:0',
        ]);

        $bookingCode = 'CAMP-' . date('Ymd') . '-' . strtoupper(Str::random(5));

        $booking = Booking::create([
            'booking_code' => $bookingCode,
            'user_id' => $request->user()->id,
            'camp_id' => $request->camp_id,
            'check_in_date' => $request->check_in_date,
            'check_out_date' => $request->check_out_date,
            'guests_count' => $request->number_of_guests,
            'total_price' => $request->total_price,
            'status' => 'pending',
        ]);

        $booking->load('camp');

        return response()->json([
            'success' => true,
            'message' => 'Booking berhasil dibuat',
            'data' => $booking
        ], 201);
    }

    public function show(Request $request, Booking $booking)
    {
        if ($booking->user_id !== $request->user()->id) {
            return response()->json([
                'success' => false,
                'message' => 'Unauthorized. Anda tidak memiliki akses ke booking ini.',
            ], 403);
        }

        $booking->load('camp');

        return response()->json([
            'success' => true,
            'message' => 'Detail booking',
            'data' => $booking
        ], 200);
    }
}
