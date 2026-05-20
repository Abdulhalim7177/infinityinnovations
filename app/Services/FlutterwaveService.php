<?php

namespace App\Services;

use App\Models\Order;
use Flutterwave\Payments;
use Illuminate\Support\Facades\Log;

class FlutterwaveService
{
    protected $secretKey;
    protected $publicKey;
    protected $encryptionKey;

    public function __construct()
    {
        // Try to get credentials from database first, then fall back to config
        $paymentMethod = \App\Models\PaymentMethod::where('name', 'Flutterwave')->first();
        
        if ($paymentMethod && $paymentMethod->isConfigured()) {
            $this->secretKey = $paymentMethod->getSecretKey();
            $this->publicKey = $paymentMethod->getPublicKey();
            $this->encryptionKey = $paymentMethod->credentials['encryption_key'] ?? null;
        } else {
            $this->secretKey = config('services.flutterwave.secret_key');
            $this->publicKey = config('services.flutterwave.public_key');
            $this->encryptionKey = config('services.flutterwave.encryption_key');
        }
    }

    /**
     * Initialize a payment transaction
     */
    public function initializePayment(Order $order): array
    {
        try {
            $payload = [
                'tx_ref' => $order->reference,
                'amount' => $order->total_amount,
                'currency' => 'NGN',
                'redirect_url' => route('payment.callback.flutterwave'),
                'payment_options' => 'card,banktransfer,ussd',
                'customer' => [
                    'email' => $order->shipping_details['email'],
                    'name' => $order->shipping_details['name'],
                    'phonenumber' => $order->shipping_details['phone'],
                ],
                'customizations' => [
                    'title' => 'A.S. Rajah Infinity Innovations',
                    'description' => 'Order Payment - ' . $order->reference,
                    'logo' => asset('images/logo.png'),
                ],
                'meta' => [
                    'order_id' => $order->id,
                    'order_reference' => $order->reference,
                ],
            ];

            // Initialize payment using Flutterwave SDK
            $payment = Payments::create($payload, $this->secretKey);

            if ($payment && isset($payment['data']['link'])) {
                return [
                    'success' => true,
                    'authorization_url' => $payment['data']['link'],
                    'reference' => $order->reference,
                ];
            }

            return [
                'success' => false,
                'message' => 'Failed to initialize payment',
            ];
        } catch (\Exception $e) {
            Log::error('Flutterwave initialization error: ' . $e->getMessage());
            
            return [
                'success' => false,
                'message' => $e->getMessage(),
            ];
        }
    }

    /**
     * Verify a payment transaction
     */
    public function verifyPayment(int $transactionId): array
    {
        try {
            $url = "https://api.flutterwave.com/v3/transactions/{$transactionId}/verify";
            
            $ch = curl_init();
            curl_setopt($ch, CURLOPT_URL, $url);
            curl_setopt($ch, CURLOPT_RETURNTRANSFER, 1);
            curl_setopt($ch, CURLOPT_HTTPHEADER, [
                'Authorization: Bearer ' . $this->secretKey,
            ]);
            
            $response = curl_exec($ch);
            curl_close($ch);
            
            $result = json_decode($response, true);

            if ($result && $result['status'] === 'success' && $result['data']['status'] === 'successful') {
                return [
                    'success' => true,
                    'data' => [
                        'reference' => $result['data']['tx_ref'],
                        'amount' => $result['data']['amount'],
                        'status' => $result['data']['status'],
                        'paid_at' => $result['data']['created_at'],
                        'channel' => $result['data']['payment_type'],
                        'customer' => [
                            'email' => $result['data']['customer']['email'],
                        ],
                        'metadata' => $result['data']['meta'] ?? [],
                    ],
                ];
            }

            return [
                'success' => false,
                'message' => 'Payment verification failed',
            ];
        } catch (\Exception $e) {
            Log::error('Flutterwave verification error: ' . $e->getMessage());
            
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
     * Check if Flutterwave is configured
     */
    public function isConfigured(): bool
    {
        return !empty($this->secretKey) && !empty($this->publicKey);
    }
}
