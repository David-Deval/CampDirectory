<?php

namespace App\Http\Controllers;

use App\Models\Camp;
use Illuminate\Http\Request;

class CampController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $camps = Camp::with(['photos', 'accommodations'])->get();

        return response()->json([
            'success' => true,
            'message' => 'List data camps',
            'data' => $camps
        ], 200);
    }
    
    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'slug' => 'required|string|unique:camps,slug',
            'category' => 'required|string',
            'location' => 'required|string',
            'price_per_night' => 'required|integer',
            'description' => 'required|string',
        ]);

        $camp = Camp::create($validated);

        return response()->json([
            'success' => true,
            'message' => 'Camp berhasil ditambahkan',
            'data' => $camp
        ], 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(Camp $camp)
    {
        $camp->load(['reviews.user', 'saveds', 'photos', 'accommodations']);

        return response()->json([
            'success' => true,
            'message' => 'Detail camp',
            'data' => $camp
        ], 200);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Camp $camp)
    {
        $validated = $request->validate([
            'name' => 'sometimes|string|max:255',
            'slug' => 'sometimes|string|unique:camps,slug,' . $camp->id,
            'category' => 'sometimes|string',
            'location' => 'sometimes|string',
            'price_per_night' => 'sometimes|integer',
            'description' => 'sometimes|string',
        ]);

        $camp->update($validated);

        return response()->json([
            'success' => true,
            'message' => 'Camp berhasil diupdate',
            'data' => $camp
        ], 200);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Camp $camp)
    {
        $camp->delete();

        return response()->json([
            'success' => true,
            'message' => 'Camp berhasil dihapus',
        ], 200);
    }
}
