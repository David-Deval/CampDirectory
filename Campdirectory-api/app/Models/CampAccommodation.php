<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class CampAccommodation extends Model
{
    protected $fillable = [
        'camp_id',
        'name',
        'note',
    ];

    public function camp()
    {
        return $this->belongsTo(Camp::class);
    }
}
