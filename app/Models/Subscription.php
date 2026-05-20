<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Subscription extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id',
        'product_variant_id',
        'payment_method_id',
        'subscription_code',
        'quantity',
        'price',
        'interval_months',
        'status',
        'next_billing_date',
        'last_billing_date',
        'billing_cycle_count',
        'notes',
        'paused_at',
        'cancelled_at',
    ];

    protected $casts = [
        'price' => 'decimal:2',
        'next_billing_date' => 'date',
        'last_billing_date' => 'date',
        'paused_at' => 'datetime',
        'cancelled_at' => 'datetime',
    ];

    /**
     * Get the user that owns the subscription
     */
    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    /**
     * Get the product variant
     */
    public function variant(): BelongsTo
    {
        return $this->belongsTo(ProductVariant::class, 'product_variant_id');
    }

    /**
     * Get the payment method
     */
    public function paymentMethod(): BelongsTo
    {
        return $this->belongsTo(PaymentMethod::class);
    }

    /**
     * Get billing logs
     */
    public function billingLogs(): HasMany
    {
        return $this->hasMany(SubscriptionBillingLog::class);
    }

    /**
     * Scope for active subscriptions
     */
    public function scopeActive($query)
    {
        return $query->where('status', 'active');
    }

    /**
     * Scope for due subscriptions
     */
    public function scopeDue($query)
    {
        return $query->where('status', 'active')
            ->whereDate('next_billing_date', '<=', now());
    }

    /**
     * Check if subscription is active
     */
    public function isActive(): bool
    {
        return $this->status === 'active';
    }

    /**
     * Check if subscription is paused
     */
    public function isPaused(): bool
    {
        return $this->status === 'paused';
    }

    /**
     * Check if subscription is cancelled
     */
    public function isCancelled(): bool
    {
        return $this->status === 'cancelled';
    }

    /**
     * Pause the subscription
     */
    public function pause(): bool
    {
        return $this->update([
            'status' => 'paused',
            'paused_at' => now(),
        ]);
    }

    /**
     * Resume the subscription
     */
    public function resume(): bool
    {
        return $this->update([
            'status' => 'active',
            'paused_at' => null,
        ]);
    }

    /**
     * Cancel the subscription
     */
    public function cancel(): bool
    {
        return $this->update([
            'status' => 'cancelled',
            'cancelled_at' => now(),
        ]);
    }

    /**
     * Get the total amount for this billing cycle
     */
    public function getTotalAmount(): float
    {
        return $this->price * $this->quantity;
    }

    /**
     * Get interval label
     */
    public function getIntervalLabel(): string
    {
        return match ($this->interval_months) {
            1 => 'Monthly',
            3 => 'Every 3 Months',
            6 => 'Every 6 Months',
            12 => 'Annually',
            default => "Every {$this->interval_months} Months",
        };
    }
}
