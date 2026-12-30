<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Camp extends Model
{
    protected $fillable = [
        'name',
        'slug',
        'category',
        'location',
        'latitude',
        'longitude',
        'price_per_night',
        'description',
        'facilities',
        'image_url',
        'rating_avg',
    ];

    protected $casts = [
        'facilities' => 'array',
    ];

    public function saveds()
    {
        return $this->hasMany(Saved::class);
    }

    public function reviews()
    {
        return $this->hasMany(Review::class);
    }

    public function bookings()
    {
        return $this->hasMany(Booking::class);
    }

    public function photos()
    {
        return $this->hasMany(CampPhoto::class)->orderBy('sort_order');
    }

    public function accommodations()
    {
        return $this->hasMany(CampAccommodation::class);
    }
}
