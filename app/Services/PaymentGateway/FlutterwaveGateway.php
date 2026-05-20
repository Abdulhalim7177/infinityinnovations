<?php

namespace App\Services\PaymentGateway;

use GuzzleHttp\Client;
use GuzzleHttp\Exception\GuzzleException;
use Illuminate\Support\Facades\Log;

class FlutterwaveGateway implements PaymentGatewayInterface
{
    protected Client $client;
    protected string $secretKey;
    protected string $publicKey;
    protected string $encryptionKey;
    protected string $baseUrl = 'https://api.flutterwave.com/v3';

    public function __construct()
    {
        $this->secretKey = config('services.flutterwave.secret_key');
        $this->publicKey = config('services.flutterwave.public_key');
        $this->encryptionKey = config('services.flutterwave.encryption_key');
        
        $this->client = new Client([
            'base_uri' => $this->baseUrl,
            'headers' => [
                'Authorization' => 'Bearer ' . $this->secretKey,
                'Content-Type' => 'application/json',
                'Accept' => 'application/json',
            ],
        ]);
    }

    /**
     * Initialize a payment transaction
     */
    public function initializePayment(array $data): array
    {
        try {
            $response = $this->client->post('/payments', [
                'json' => [
                    'tx_ref' => $data['reference'],
                    'amount' => $data['amount'],
                    'currency' => $data['currency'] ?? 'NGN',
                    'redirect_url' => $data['callback_url'],
                    'customer' => [
                        'email' => $data['email'],
                        'name' => $data['name'] ?? '',
                        'phonenumber' => $data['phone'] ?? '',
                    ],
                    'customizations' => [
                        'title' => 'A.S. Rajah Infinity Innovations',
                        'description' => $data['description'] ?? 'Order Payment',
                        'logo' => config('app.url') . '/images/logo.png',
                    ],
                    'meta' => $data['metadata'] ?? [],
                ],
            ]);

            $result = json_decode($response->getBody()->getContents(), true);

            if ($result['status'] === 'success') {
                return [
                    'success' => true,
                    'authorization_url' => $result['data']['link'],
                    'access_code' => $result['data']['link'],
                    'reference' => $data['reference'],
                ];
            }

            return [
                'success' => false,
                'message' => $result['message'] ?? 'Payment initialization failed',
            ];
        } catch (GuzzleException $e) {
            Log::error('Flutterwave initialization error: ' . $e->getMessage());
            
            return [
                'success' => false,
                'message' => 'Unable to initialize payment. Please try again.',
            ];
        }
    }

    /**
     * Verify a payment transaction
     */
    public function verifyPayment(string $reference): array
    {
        try {
            // Flutterwave uses transaction_id for verification, but we'll search by tx_ref
            $response = $this->client->get('/transactions', [
                'query' => [
                    'tx_ref' => $reference,
                ],
            ]);

            $result = json_decode($response->getBody()->getContents(), true);

            if ($result['status'] === 'success' && !empty($result['data'])) {
                $transaction = $result['data'][0];

                if ($transaction['status'] === 'successful') {
                    return [
                        'success' => true,
                        'amount' => $transaction['amount'],
                        'reference' => $transaction['tx_ref'],
                        'status' => $transaction['status'],
                        'paid_at' => $transaction['created_at'],
                        'channel' => $transaction['payment_type'] ?? 'card',
                        'currency' => $transaction['currency'],
                        'customer' => $transaction['customer'] ?? [],
                        'metadata' => $transaction['meta'] ?? [],
                        'transaction_id' => $transaction['id'],
                    ];
                }

                return [
                    'success' => false,
                    'message' => 'Payment not successful',
                    'status' => $transaction['status'],
                ];
            }

            return [
                'success' => false,
                'message' => $result['message'] ?? 'Payment verification failed',
            ];
        } catch (GuzzleException $e) {
            Log::error('Flutterwave verification error: ' . $e->getMessage());
            
            return [
                'success' => false,
                'message' => 'Unable to verify payment. Please contact support.',
            ];
        }
    }

    /**
     * Process a refund
     */
    public function refundPayment(string $reference, float $amount): array
    {
        try {
            // First, get the transaction ID
            $verifyResponse = $this->client->get('/transactions', [
                'query' => [
                    'tx_ref' => $reference,
                ],
            ]);

            $verifyResult = json_decode($verifyResponse->getBody()->getContents(), true);

            if ($verifyResult['status'] !== 'success' || empty($verifyResult['data'])) {
                return [
                    'success' => false,
                    'message' => 'Transaction not found',
                ];
            }

            $transactionId = $verifyResult['data'][0]['id'];

            // Process refund
            $response = $this->client->post("/transactions/{$transactionId}/refund", [
                'json' => [
                    'amount' => $amount,
                ],
            ]);

            $result = json_decode($response->getBody()->getContents(), true);

            if ($result['status'] === 'success') {
                return [
                    'success' => true,
                    'message' => 'Refund processed successfully',
                    'refund_id' => $result['data']['id'] ?? null,
                ];
            }

            return [
                'success' => false,
                'message' => $result['message'] ?? 'Refund failed',
            ];
        } catch (GuzzleException $e) {
            Log::error('Flutterwave refund error: ' . $e->getMessage());
            
            return [
                'success' => false,
                'message' => 'Unable to process refund. Please try again.',
            ];
        }
    }

    /**
     * Create a subscription
     */
    public function createSubscription(array $data): array
    {
        try {
            // First, create a payment plan
            $planId = $this->getOrCreatePlan($data);

            if (!$planId) {
                return [
                    'success' => false,
                    'message' => 'Unable to create subscription plan',
                ];
            }

            // Initialize payment with plan
            $response = $this->client->post('/payments', [
                'json' => [
                    'tx_ref' => $data['reference'],
                    'amount' => $data['amount'],
                    'currency' => 'NGN',
                    'redirect_url' => $data['callback_url'],
                    'payment_plan' => $planId,
                    'customer' => [
                        'email' => $data['email'],
                        'name' => $data['name'] ?? '',
                    ],
                    'customizations' => [
                        'title' => 'A.S. Rajah Infinity Innovations - Subscription',
                        'description' => $data['description'] ?? 'Subscription Payment',
                    ],
                    'meta' => array_merge($data['metadata'] ?? [], [
                        'plan_id' => $planId,
                    ]),
                ],
            ]);

            $result = json_decode($response->getBody()->getContents(), true);

            if ($result['status'] === 'success') {
                return [
                    'success' => true,
                    'authorization_url' => $result['data']['link'],
                    'access_code' => $result['data']['link'],
                    'reference' => $data['reference'],
                    'plan_id' => $planId,
                ];
            }

            return [
                'success' => false,
                'message' => $result['message'] ?? 'Subscription creation failed',
            ];
        } catch (GuzzleException $e) {
            Log::error('Flutterwave subscription error: ' . $e->getMessage());
            
            return [
                'success' => false,
                'message' => 'Unable to create subscription. Please try again.',
            ];
        }
    }

    /**
     * Cancel a subscription
     */
    public function cancelSubscription(string $subscriptionId): array
    {
        try {
            $response = $this->client->put("/subscriptions/{$subscriptionId}/cancel");

            $result = json_decode($response->getBody()->getContents(), true);

            if ($result['status'] === 'success') {
                return [
                    'success' => true,
                    'message' => 'Subscription cancelled successfully',
                ];
            }

            return [
                'success' => false,
                'message' => $result['message'] ?? 'Subscription cancellation failed',
            ];
        } catch (GuzzleException $e) {
            Log::error('Flutterwave subscription cancellation error: ' . $e->getMessage());
            
            return [
                'success' => false,
                'message' => 'Unable to cancel subscription. Please try again.',
            ];
        }
    }

    /**
     * Get or create a payment plan
     */
    protected function getOrCreatePlan(array $data): ?int
    {
        try {
            $planName = $data['plan_name'] ?? 'Subscription Plan';
            $amount = $data['amount'];
            $interval = $this->mapInterval($data['interval'] ?? 'monthly');

            // Try to fetch existing plans
            $response = $this->client->get('/payment-plans');
            $result = json_decode($response->getBody()->getContents(), true);

            if ($result['status'] === 'success' && !empty($result['data'])) {
                foreach ($result['data'] as $plan) {
                    if ($plan['amount'] == $amount && $plan['interval'] === $interval) {
                        return $plan['id'];
                    }
                }
            }

            // Create new plan
            $createResponse = $this->client->post('/payment-plans', [
                'json' => [
                    'amount' => $amount,
                    'name' => $planName,
                    'interval' => $interval,
                    'currency' => 'NGN',
                ],
            ]);

            $createResult = json_decode($createResponse->getBody()->getContents(), true);

            if ($createResult['status'] === 'success') {
                return $createResult['data']['id'];
            }

            return null;
        } catch (GuzzleException $e) {
            Log::error('Flutterwave plan creation error: ' . $e->getMessage());
            return null;
        }
    }

    /**
     * Map interval to Flutterwave format
     */
    protected function mapInterval(string $interval): string
    {
        $mapping = [
            'monthly' => 'monthly',
            'quarterly' => 'quarterly',
            'annually' => 'yearly',
            'yearly' => 'yearly',
        ];

        return $mapping[$interval] ?? 'monthly';
    }

    /**
     * Get public key for frontend
     */
    public function getPublicKey(): string
    {
        return $this->publicKey;
    }
}
