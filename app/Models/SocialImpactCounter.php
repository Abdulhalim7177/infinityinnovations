<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class SocialImpactCounter extends Model
{
    use HasFactory;

    protected $fillable = [
        'label',
        'value',
        'icon',
        'suffix',
        'sort_order',
        'is_visible',
    ];

    protected $casts = [
        'value' => 'integer',
        'is_visible' => 'boolean',
    ];

    public function scopeVisible($query)
    {
        return $query->where('is_visible', true)->orderBy('sort_order');
    }

    public function getFormattedValueAttribute(): string
    {
        if ($this->value >= 1000000) {
            return number_format($this->value / 1000000, 1) . 'M';
        } elseif ($this->value >= 1000) {
            return number_format($this->value / 1000, 1) . 'K';
        }

        return number_format($this->value);
    }
}
