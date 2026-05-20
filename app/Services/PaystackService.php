<?php

namespace App\Services;

use App\Models\Order;
use Yabacon\Paystack;
use Illuminate\Support\Facades\Log;

class PaystackService
{
    protected $paystack;
    protected $secretKey;
    protected $publicKey;

    public function __construct()
    {
        // Try to get credentials from database first, then fall back to config
        $paymentMethod = \App\Models\PaymentMethod::where('name', 'Paystack')->first();
        
        if ($paymentMethod && $paymentMethod->isConfigured()) {
            $this->secretKey = $paymentMethod->getSecretKey();
            $this->publicKey = $paymentMethod->getPublicKey();
        } else {
            $this->secretKey = config('services.paystack.secret_key');
            $this->publicKey = config('services.paystack.public_key');
        }
        
        if ($this->secretKey) {
            $this->paystack = new Paystack($this->secretKey);
        }
    }

    /**
     * Initialize a payment transaction
     */
    public function initializePayment(Order $order): array
    {
        try {
            $tranx = $this->paystack->transaction->initialize([
                'amount' => $order->total_amount * 100, // Convert to kobo
                'email' => $order->shipping_details['email'],
                'reference' => $order->reference,
                'callback_url' => route('payment.callback.paystack'),
                'metadata' => [
                    'order_id' => $order->id,
                    'order_reference' => $order->reference,
                    'customer_name' => $order->shipping_details['name'],
                    'customer_phone' => $order->shipping_details['phone'],
                ],
            ]);

            if ($tranx->status) {
                return [
                    'success' => true,
                    'authorization_url' => $tranx->data->authorization_url,
                    'access_code' => $tranx->data->access_code,
                    'reference' => $tranx->data->reference,
                ];
            }

            return [
                'success' => false,
                'message' => 'Failed to initialize payment',
            ];
        } catch (\Exception $e) {
            Log::error('Paystack initialization error: ' . $e->getMessage());
            
            return [
                'success' => false,
                'message' => $e->getMessage(),
            ];
        }
    }

    /**
     * Verify a payment transaction
     */
    public function verifyPayment(string $reference): array
    {
        try {
            $tranx = $this->paystack->transaction->verify([
                'reference' => $reference,
            ]);

            if ($tranx->status && $tranx->data->status === 'success') {
                return [
                    'success' => true,
                    'data' => [
                        'reference' => $tranx->data->reference,
                        'amount' => $tranx->data->amount / 100, // Convert from kobo
                        'status' => $tranx->data->status,
                        'paid_at' => $tranx->data->paid_at,
                        'channel' => $tranx->data->channel,
                        'customer' => [
                            'email' => $tranx->data->customer->email,
                        ],
                        'metadata' => $tranx->data->metadata,
                    ],
                ];
            }

            return [
                'success' => false,
                'message' => 'Payment verification failed',
            ];
        } catch (\Exception $e) {
            Log::error('Paystack verification error: ' . $e->getMessage());
            
            return [
                'success' => false,
                'message' => $e->getMessage(),
            ];
        }
    }

    /**
     * Get public key for frontend
     */
    public function getPublicKey(): ?string
    {
        return $this->publicKey;
    }

    /**
     * Check if Paystack is configured
     */
    public function isConfigured(): bool
    {
        return !empty($this->secretKey) && !empty($this->publicKey);
    }
}
