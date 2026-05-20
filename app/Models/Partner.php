<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Partner extends Model
{
    use HasFactory;

    protected $fillable = [
        'name',
        'logo',
        'website_url',
        'description',
        'type',
        'sort_order',
        'is_visible',
    ];

    protected $casts = [
        'is_visible' => 'boolean',
    ];

    public function scopeVisible($query)
    {
        return $query->where('is_visible', true)->orderBy('sort_order');
    }

    public function scopePartners($query)
    {
        return $query->where('type', 'partner');
    }

    public function scopeCertifications($query)
    {
        return $query->where('type', 'certification');
    }

    public function scopeSponsors($query)
    {
        return $query->where('type', 'sponsor');
    }
}
