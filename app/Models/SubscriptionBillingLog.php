<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class SubscriptionBillingLog extends Model
{
    use HasFactory;

    protected $fillable = [
        'subscription_id',
        'order_id',
        'amount',
        'status',
        'payment_reference',
        'error_message',
        'retry_count',
        'attempted_at',
        'completed_at',
        'next_retry_at',
    ];

    protected $casts = [
        'amount' => 'decimal:2',
        'attempted_at' => 'datetime',
        'completed_at' => 'datetime',
        'next_retry_at' => 'datetime',
    ];

    public function subscription(): BelongsTo
    {
        return $this->belongsTo(Subscription::class);
    }

    public function order(): BelongsTo
    {
        return $this->belongsTo(Order::class);
    }

    public function scopeSuccess($query)
    {
        return $query->where('status', 'success');
    }

    public function scopeFailed($query)
    {
        return $query->where('status', 'failed');
    }

    public function scopePending($query)
    {
        return $query->where('status', 'pending');
    }
}
