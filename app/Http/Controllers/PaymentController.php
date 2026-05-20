<?php

namespace App\Http\Controllers;

use App\Models\Order;
use App\Services\PaystackService;
use App\Services\FlutterwaveService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;

class PaymentController extends Controller
{
    /**
     * Handle Paystack payment callback
     */
    public function paystackCallback(Request $request, PaystackService $paystack)
    {
        $reference = $request->query('reference');

        if (!$reference) {
            return redirect()->route('cart.index')->with('error', 'Payment reference not found.');
        }

        // Verify the payment
        $verification = $paystack->verifyPayment($reference);

        if (!$verification['success']) {
            Log::error('Paystack payment verification failed', [
                'reference' => $reference,
                'error' => $verification['message'] ?? 'Unknown error',
            ]);

            return redirect()->route('cart.index')->with('error', 'Payment verification failed. Please contact support.');
        }

        // Find the order
        $order = Order::where('reference', $reference)->first();

        if (!$order) {
            Log::error('Order not found for payment', ['reference' => $reference]);
            return redirect()->route('cart.index')->with('error', 'Order not found.');
        }

        // Update order payment status
        DB::transaction(function () use ($order, $verification) {
            $order->update([
                'payment_status' => 'paid',
                'payment_reference' => $verification['data']['reference'],
                'payment_details' => $verification['data'],
                'status' => 'processing', // Move order to processing
            ]);
        });

        Log::info('Paystack payment successful', [
            'order_id' => $order->id,
            'reference' => $reference,
            'amount' => $verification['data']['amount'],
        ]);

        return redirect()->route('checkout.success', ['order' => $order->reference])
            ->with('success', 'Payment successful! Your order is being processed.');
    }

    /**
     * Handle Flutterwave payment callback
     */
    public function flutterwaveCallback(Request $request, FlutterwaveService $flutterwave)
    {
        $status = $request->query('status');
        $transactionId = $request->query('transaction_id');
        $txRef = $request->query('tx_ref');

        if ($status !== 'successful' || !$transactionId) {
            return redirect()->route('cart.index')->with('error', 'Payment was not successful.');
        }

        // Verify the payment
        $verification = $flutterwave->verifyPayment($transactionId);

        if (!$verification['success']) {
            Log::error('Flutterwave payment verification failed', [
                'transaction_id' => $transactionId,
                'tx_ref' => $txRef,
                'error' => $verification['message'] ?? 'Unknown error',
            ]);

            return redirect()->route('cart.index')->with('error', 'Payment verification failed. Please contact support.');
        }

        // Find the order
        $order = Order::where('reference', $verification['data']['reference'])->first();

        if (!$order) {
            Log::error('Order not found for payment', ['reference' => $verification['data']['reference']]);
            return redirect()->route('cart.index')->with('error', 'Order not found.');
        }

        // Update order payment status
        DB::transaction(function () use ($order, $verification, $transactionId) {
            $order->update([
                'payment_status' => 'paid',
                'payment_reference' => $transactionId,
                'payment_details' => $verification['data'],
                'status' => 'processing', // Move order to processing
            ]);
        });

        Log::info('Flutterwave payment successful', [
            'order_id' => $order->id,
            'transaction_id' => $transactionId,
            'amount' => $verification['data']['amount'],
        ]);

        return redirect()->route('checkout.success', ['order' => $order->reference])
            ->with('success', 'Payment successful! Your order is being processed.');
    }

    /**
     * Handle Paystack webhook
     */
    public function paystackWebhook(Request $request, PaystackService $paystack)
    {
        // Verify webhook signature
        $signature = $request->header('x-paystack-signature');
        $body = $request->getContent();
        
        // Use the same secret key used for initialization
        $paymentMethod = \App\Models\PaymentMethod::where('name', 'Paystack')->first();
        $secretKey = $paymentMethod ? $paymentMethod->getSecretKey() : config('services.paystack.secret_key');
        
        $expectedSignature = hash_hmac('sha512', $body, $secretKey);

        if ($signature !== $expectedSignature) {
            Log::warning('Invalid Paystack webhook signature');
            return response()->json(['error' => 'Invalid signature'], 401);
        }

        $event = $request->input('event');
        $data = $request->input('data');

        // Handle charge.success event
        if ($event === 'charge.success') {
            $reference = $data['reference'];
            $order = Order::where('reference', $reference)->first();

            if ($order && $order->payment_status !== 'paid') {
                DB::transaction(function () use ($order, $data) {
                    $order->update([
                        'payment_status' => 'paid',
                        'payment_reference' => $data['reference'],
                        'payment_details' => $data,
                        'status' => 'processing',
                    ]);
                });

                Log::info('Paystack webhook: Payment confirmed', ['order_id' => $order->id]);
            }
        }

        return response()->json(['status' => 'success']);
    }

    /**
     * Handle Flutterwave webhook
     */
    public function flutterwaveWebhook(Request $request, FlutterwaveService $flutterwave)
    {
        // Verify webhook signature
        $signature = $request->header('verif-hash');
        
        $paymentMethod = \App\Models\PaymentMethod::where('name', 'Flutterwave')->first();
        $secretHash = $paymentMethod->credentials['secret_hash'] ?? config('services.flutterwave.secret_hash');
        
        if ($signature !== $secretHash) {
            Log::warning('Invalid Flutterwave webhook signature');
            return response()->json(['error' => 'Invalid signature'], 401);
        }

        $event = $request->input('event');
        $data = $request->input('data');

        // Handle charge.completed event
        if ($event === 'charge.completed' && $data['status'] === 'successful') {
            $reference = $data['tx_ref'];
            $order = Order::where('reference', $reference)->first();

            if ($order && $order->payment_status !== 'paid') {
                DB::transaction(function () use ($order, $data) {
                    $order->update([
                        'payment_status' => 'paid',
                        'payment_reference' => $data['id'],
                        'payment_details' => $data,
                        'status' => 'processing',
                    ]);
                });

                Log::info('Flutterwave webhook: Payment confirmed', ['order_id' => $order->id]);
            }
        }

        return response()->json(['status' => 'success']);
    }
}
