<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class CampPhoto extends Model
{
    protected $fillable = [
        'camp_id',
        'image_url',
        'sort_order',
    ];

    public function camp()
    {
        return $this->belongsTo(Camp::class);
    }
}
