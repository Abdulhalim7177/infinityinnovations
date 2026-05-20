<?php

namespace App\Services\PaymentGateway;

use GuzzleHttp\Client;
use GuzzleHttp\Exception\GuzzleException;
use Illuminate\Support\Facades\Log;

class PaystackGateway implements PaymentGatewayInterface
{
    protected Client $client;
    protected string $secretKey;
    protected string $publicKey;
    protected string $baseUrl = 'https://api.paystack.co';

    public function __construct()
    {
        $this->secretKey = config('services.paystack.secret_key');
        $this->publicKey = config('services.paystack.public_key');
        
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
            $response = $this->client->post('/transaction/initialize', [
                'json' => [
                    'email' => $data['email'],
                    'amount' => $data['amount'] * 100, // Convert to kobo
                    'reference' => $data['reference'],
                    'callback_url' => $data['callback_url'],
                    'metadata' => $data['metadata'] ?? [],
                    'currency' => $data['currency'] ?? 'NGN',
                ],
            ]);

            $result = json_decode($response->getBody()->getContents(), true);

            if ($result['status'] === true) {
                return [
                    'success' => true,
                    'authorization_url' => $result['data']['authorization_url'],
                    'access_code' => $result['data']['access_code'],
                    'reference' => $result['data']['reference'],
                ];
            }

            return [
                'success' => false,
                'message' => $result['message'] ?? 'Payment initialization failed',
            ];
        } catch (GuzzleException $e) {
            Log::error('Paystack initialization error: ' . $e->getMessage());
            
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
            $response = $this->client->get("/transaction/verify/{$reference}");
            $result = json_decode($response->getBody()->getContents(), true);

            if ($result['status'] === true && $result['data']['status'] === 'success') {
                return [
                    'success' => true,
                    'amount' => $result['data']['amount'] / 100, // Convert from kobo
                    'reference' => $result['data']['reference'],
                    'status' => $result['data']['status'],
                    'paid_at' => $result['data']['paid_at'],
                    'channel' => $result['data']['channel'],
                    'currency' => $result['data']['currency'],
                    'customer' => $result['data']['customer'],
                    'metadata' => $result['data']['metadata'] ?? [],
                ];
            }

            return [
                'success' => false,
                'message' => $result['message'] ?? 'Payment verification failed',
                'status' => $result['data']['status'] ?? 'failed',
            ];
        } catch (GuzzleException $e) {
            Log::error('Paystack verification error: ' . $e->getMessage());
            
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
            $response = $this->client->post('/refund', [
                'json' => [
                    'transaction' => $reference,
                    'amount' => $amount * 100, // Convert to kobo
                ],
            ]);

            $result = json_decode($response->getBody()->getContents(), true);

            if ($result['status'] === true) {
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
            Log::error('Paystack refund error: ' . $e->getMessage());
            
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
            // First, create a plan if it doesn't exist
            $planCode = $this->getOrCreatePlan($data);

            if (!$planCode) {
                return [
                    'success' => false,
                    'message' => 'Unable to create subscription plan',
                ];
            }

            // Initialize subscription
            $response = $this->client->post('/transaction/initialize', [
                'json' => [
                    'email' => $data['email'],
                    'amount' => $data['amount'] * 100,
                    'plan' => $planCode,
                    'callback_url' => $data['callback_url'],
                    'metadata' => $data['metadata'] ?? [],
                ],
            ]);

            $result = json_decode($response->getBody()->getContents(), true);

            if ($result['status'] === true) {
                return [
                    'success' => true,
                    'authorization_url' => $result['data']['authorization_url'],
                    'access_code' => $result['data']['access_code'],
                    'reference' => $result['data']['reference'],
                    'plan_code' => $planCode,
                ];
            }

            return [
                'success' => false,
                'message' => $result['message'] ?? 'Subscription creation failed',
            ];
        } catch (GuzzleException $e) {
            Log::error('Paystack subscription error: ' . $e->getMessage());
            
            return [
                'success' => false,
                'message' => 'Unable to create subscription. Please try again.',
            ];
        }
    }

    /**
     * Cancel a subscription
     */
    public function cancelSubscription(string $subscriptionCode): array
    {
        try {
            $response = $this->client->post('/subscription/disable', [
                'json' => [
                    'code' => $subscriptionCode,
                    'token' => $subscriptionCode,
                ],
            ]);

            $result = json_decode($response->getBody()->getContents(), true);

            if ($result['status'] === true) {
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
            Log::error('Paystack subscription cancellation error: ' . $e->getMessage());
            
            return [
                'success' => false,
                'message' => 'Unable to cancel subscription. Please try again.',
            ];
        }
    }

    /**
     * Get or create a subscription plan
     */
    protected function getOrCreatePlan(array $data): ?string
    {
        try {
            $planName = $data['plan_name'] ?? 'Subscription Plan';
            $amount = $data['amount'] * 100; // Convert to kobo
            $interval = $data['interval'] ?? 'monthly'; // monthly, quarterly, annually

            // Try to fetch existing plan
            $response = $this->client->get('/plan', [
                'query' => [
                    'amount' => $amount,
                    'interval' => $interval,
                ],
            ]);

            $result = json_decode($response->getBody()->getContents(), true);

            if ($result['status'] === true && !empty($result['data'])) {
                return $result['data'][0]['plan_code'];
            }

            // Create new plan
            $createResponse = $this->client->post('/plan', [
                'json' => [
                    'name' => $planName,
                    'amount' => $amount,
                    'interval' => $interval,
                    'currency' => 'NGN',
                ],
            ]);

            $createResult = json_decode($createResponse->getBody()->getContents(), true);

            if ($createResult['status'] === true) {
                return $createResult['data']['plan_code'];
            }

            return null;
        } catch (GuzzleException $e) {
            Log::error('Paystack plan creation error: ' . $e->getMessage());
            return null;
        }
    }

    /**
     * Get public key for frontend
     */
    public function getPublicKey(): string
    {
        return $this->publicKey;
    }
}
