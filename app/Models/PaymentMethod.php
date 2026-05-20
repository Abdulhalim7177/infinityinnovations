<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Casts\Attribute;
use Illuminate\Contracts\Encryption\DecryptException;

class PaymentMethod extends Model
{
    protected $fillable = [
        'name',
        'type',
        'is_active',
        'credentials',
        'instructions',
        'sort_order',
    ];

    protected $casts = [
        'is_active' => 'boolean',
    ];

    /**
     * Get or set the payment method credentials.
     */
    protected function credentials(): Attribute
    {
        return Attribute::make(
            get: function ($value) {
                if (!$value) {
                    return [];
                }

                try {
                    $decrypted = decrypt($value);
                    return is_string($decrypted) ? json_decode($decrypted, true) : $decrypted;
                } catch (DecryptException $e) {
                    return [];
                }
            },
            set: fn ($value) => encrypt(is_array($value) ? json_encode($value) : $value),
        );
    }

    public function orders(): HasMany
    {
        return $this->hasMany(Order::class);
    }

    public function scopeActive($query)
    {
        return $query->where('is_active', true)->orderBy('sort_order');
    }

    public function isGateway(): bool
    {
        return $this->type === 'gateway';
    }

    public function isManual(): bool
    {
        return $this->type === 'manual';
    }

    /**
     * Get the public key for this payment method
     */
    public function getPublicKey(): ?string
    {
        if ($this->type !== 'gateway' || !$this->credentials) {
            return null;
        }

        return $this->credentials['public_key'] ?? null;
    }

    /**
     * Get the secret key for this payment method
     */
    public function getSecretKey(): ?string
    {
        if ($this->type !== 'gateway' || !$this->credentials) {
            return null;
        }

        return $this->credentials['secret_key'] ?? null;
    }

    /**
     * Check if this payment method is properly configured
     */
    public function isConfigured(): bool
    {
        if ($this->type === 'manual') {
            return !empty($this->credentials['account_number']);
        }

        if ($this->type === 'gateway') {
            return !empty($this->credentials['public_key']) && !empty($this->credentials['secret_key']);
        }

        return false;
    }
}
