<?php

namespace App\Services\PaymentGateway;

interface PaymentGatewayInterface
{
    /**
     * Initialize a payment transaction
     *
     * @param array $data Payment data (amount, email, reference, callback_url)
     * @return array Response with authorization_url and access_code
     */
    public function initializePayment(array $data): array;

    /**
     * Verify a payment transaction
     *
     * @param string $reference Transaction reference
     * @return array Payment verification response
     */
    public function verifyPayment(string $reference): array;

    /**
     * Process a refund
     *
     * @param string $reference Transaction reference
     * @param float $amount Amount to refund
     * @return array Refund response
     */
    public function refundPayment(string $reference, float $amount): array;

    /**
     * Initialize a subscription
     *
     * @param array $data Subscription data
     * @return array Subscription response
     */
    public function createSubscription(array $data): array;

    /**
     * Cancel a subscription
     *
     * @param string $subscriptionCode Subscription code/token
     * @return array Cancellation response
     */
    public function cancelSubscription(string $subscriptionCode): array;
}
