<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class AbandonedCart extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id',
        'session_id',
        'email',
        'name',
        'phone',
        'cart_snapshot',
        'cart_total',
        'email_sent_at',
        'sms_sent_at',
        'recovered_at',
        'recovered_order_id',
    ];

    protected $casts = [
        'cart_snapshot' => 'array',
        'cart_total' => 'decimal:2',
        'email_sent_at' => 'datetime',
        'sms_sent_at' => 'datetime',
        'recovered_at' => 'datetime',
    ];

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    public function recoveredOrder(): BelongsTo
    {
        return $this->belongsTo(Order::class, 'recovered_order_id');
    }

    public function scopeNotRecovered($query)
    {
        return $query->whereNull('recovered_at');
    }

    public function scopeRecovered($query)
    {
        return $query->whereNotNull('recovered_at');
    }

    public function scopeEmailNotSent($query)
    {
        return $query->whereNull('email_sent_at');
    }

    public function scopeSmsNotSent($query)
    {
        return $query->whereNull('sms_sent_at');
    }

    public function isRecovered(): bool
    {
        return !is_null($this->recovered_at);
    }

    public function markAsRecovered(Order $order): bool
    {
        return $this->update([
            'recovered_at' => now(),
            'recovered_order_id' => $order->id,
        ]);
    }
}
