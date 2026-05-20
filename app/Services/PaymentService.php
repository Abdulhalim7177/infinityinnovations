<?php

namespace App\Services;

use App\Models\PaymentMethod;
use App\Services\PaymentGateway\PaymentGatewayInterface;
use App\Services\PaymentGateway\PaystackGateway;
use App\Services\PaymentGateway\FlutterwaveGateway;
use Illuminate\Support\Facades\Log;

class PaymentService
{
    /**
     * Get the active payment gateway instance
     */
    public function getGateway(PaymentMethod $paymentMethod): ?PaymentGatewayInterface
    {
        if (!$paymentMethod->isGateway()) {
            return null;
        }

        return match ($paymentMethod->type) {
            'gateway' => $this->getGatewayByName($paymentMethod->name),
            default => null,
        };
    }

    /**
     * Get gateway by name
     */
    protected function getGatewayByName(string $name): ?PaymentGatewayInterface
    {
        return match (strtolower($name)) {
            'paystack' => new PaystackGateway(),
            'flutterwave' => new FlutterwaveGateway(),
            default => null,
        };
    }

    /**
     * Initialize a payment
     */
    public function initializePayment(PaymentMethod $paymentMethod, array $data): array
    {
        $gateway = $this->getGateway($paymentMethod);

        if (!$gateway) {
            return [
                'success' => false,
                'message' => 'Invalid payment gateway',
            ];
        }

        try {
            return $gateway->initializePayment($data);
        } catch (\Exception $e) {
            Log::error('Payment initialization error: ' . $e->getMessage(), [
                'gateway' => $paymentMethod->name,
                'data' => $data,
            ]);

            return [
                'success' => false,
                'message' => 'Payment initialization failed. Please try again.',
            ];
        }
    }

    /**
     * Verify a payment
     */
    public function verifyPayment(PaymentMethod $paymentMethod, string $reference): array
    {
        $gateway = $this->getGateway($paymentMethod);

        if (!$gateway) {
            return [
                'success' => false,
                'message' => 'Invalid payment gateway',
            ];
        }

        try {
            return $gateway->verifyPayment($reference);
        } catch (\Exception $e) {
            Log::error('Payment verification error: ' . $e->getMessage(), [
                'gateway' => $paymentMethod->name,
                'reference' => $reference,
            ]);

            return [
                'success' => false,
                'message' => 'Payment verification failed. Please contact support.',
            ];
        }
    }

    /**
     * Process a refund
     */
    public function refundPayment(PaymentMethod $paymentMethod, string $reference, float $amount): array
    {
        $gateway = $this->getGateway($paymentMethod);

        if (!$gateway) {
            return [
                'success' => false,
                'message' => 'Invalid payment gateway',
            ];
        }

        try {
            return $gateway->refundPayment($reference, $amount);
        } catch (\Exception $e) {
            Log::error('Refund error: ' . $e->getMessage(), [
                'gateway' => $paymentMethod->name,
                'reference' => $reference,
                'amount' => $amount,
            ]);

            return [
                'success' => false,
                'message' => 'Refund processing failed. Please try again.',
            ];
        }
    }

    /**
     * Create a subscription
     */
    public function createSubscription(PaymentMethod $paymentMethod, array $data): array
    {
        $gateway = $this->getGateway($paymentMethod);

        if (!$gateway) {
            return [
                'success' => false,
                'message' => 'Invalid payment gateway',
            ];
        }

        try {
            return $gateway->createSubscription($data);
        } catch (\Exception $e) {
            Log::error('Subscription creation error: ' . $e->getMessage(), [
                'gateway' => $paymentMethod->name,
                'data' => $data,
            ]);

            return [
                'success' => false,
                'message' => 'Subscription creation failed. Please try again.',
            ];
        }
    }

    /**
     * Cancel a subscription
     */
    public function cancelSubscription(PaymentMethod $paymentMethod, string $subscriptionCode): array
    {
        $gateway = $this->getGateway($paymentMethod);

        if (!$gateway) {
            return [
                'success' => false,
                'message' => 'Invalid payment gateway',
            ];
        }

        try {
            return $gateway->cancelSubscription($subscriptionCode);
        } catch (\Exception $e) {
            Log::error('Subscription cancellation error: ' . $e->getMessage(), [
                'gateway' => $paymentMethod->name,
                'subscription_code' => $subscriptionCode,
            ]);

            return [
                'success' => false,
                'message' => 'Subscription cancellation failed. Please try again.',
            ];
        }
    }

    /**
     * Get public key for frontend
     */
    public function getPublicKey(PaymentMethod $paymentMethod): ?string
    {
        if (!$paymentMethod->isGateway()) {
            return null;
        }

        $gateway = $this->getGateway($paymentMethod);

        if (!$gateway) {
            return null;
        }

        return $gateway->getPublicKey();
    }
}
