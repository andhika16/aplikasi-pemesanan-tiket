<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class TravelSchedule extends Model
{
    use HasFactory;

    protected $fillable = [
        'tujuan',
        'tanggal_berangkat',
        'jam_berangkat',
        'kuota',
        'harga',
    ];

    public function orders()
    {
        return $this->hasMany(Order::class);
    }
}
