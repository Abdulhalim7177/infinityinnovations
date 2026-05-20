<?php

namespace App\Http\Controllers;

use App\Models\Order;
use App\Models\PaymentMethod;
use App\Notifications\OrderConfirmationNotification;
use App\Services\PaymentService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Log;

class PaymentCallbackController extends Controller
{
    /**
     * Handle payment callback from payment gateways
     */
    public function callback(Request $request, PaymentService $paymentService): RedirectResponse
    {
        // Get reference from query parameters (both Paystack and Flutterwave use 'reference' or 'tx_ref')
        $reference = $request->query('reference') ?? $request->query('tx_ref') ?? $request->query('trxref');

        if (!$reference) {
            Log::error('Payment callback: No reference provided', [
                'query' => $request->query(),
            ]);

            return redirect()->route('cart.index')
                ->with('error', 'Invalid payment reference. Please try again.');
        }

        // Find the order by reference
        $order = Order::where('reference', $reference)->first();

        if (!$order) {
            Log::error('Payment callback: Order not found', [
                'reference' => $reference,
            ]);

            return redirect()->route('cart.index')
                ->with('error', 'Order not found. Please contact support.');
        }

        // Get the payment method
        $paymentMethod = PaymentMethod::find($order->payment_method_id);

        if (!$paymentMethod || !$paymentMethod->isGateway()) {
            Log::error('Payment callback: Invalid payment method', [
                'order_id' => $order->id,
                'payment_method_id' => $order->payment_method_id,
            ]);

            return redirect()->route('cart.index')
                ->with('error', 'Invalid payment method. Please contact support.');
        }

        // Verify the payment
        $verification = $paymentService->verifyPayment($paymentMethod, $reference);

        if ($verification['success']) {
            // Payment successful - update order
            $order->update([
                'payment_status' => 'paid',
                'payment_reference' => $verification['reference'],
                'status' => 'processing',
                'paid_at' => now(),
            ]);

            // Send order confirmation email
            if ($order->user) {
                $order->user->notify(new OrderConfirmationNotification($order));
            }

            // Notify admins
            $superAdmins = \App\Models\AdminUser::where('role', 'super_admin')->get();
            \Illuminate\Support\Facades\Notification::send($superAdmins, new \App\Notifications\NewOrderNotification($order));

            Log::info('Payment successful', [
                'order_id' => $order->id,
                'reference' => $reference,
                'amount' => $verification['amount'],
            ]);

            return redirect()->route('checkout.success', ['order' => $order->reference])
                ->with('success', 'Payment successful! Your order has been confirmed.');
        } else {
            // Payment failed - update order status
            $order->update([
                'payment_status' => 'failed',
                'status' => 'cancelled',
            ]);

            Log::warning('Payment failed', [
                'order_id' => $order->id,
                'reference' => $reference,
                'message' => $verification['message'] ?? 'Unknown error',
            ]);

            return redirect()->route('cart.index')
                ->with('error', 'Payment failed: ' . ($verification['message'] ?? 'Please try again or contact support.'));
        }
    }

    /**
     * Handle payment webhook from payment gateways
     * This is called by the payment gateway to notify us of payment status
     */
    public function webhook(Request $request, PaymentService $paymentService): \Illuminate\Http\JsonResponse
    {
        // Log the webhook payload
        Log::info('Payment webhook received', [
            'payload' => $request->all(),
            'headers' => $request->headers->all(),
        ]);

        // Verify webhook signature (implement based on gateway)
        $gateway = $request->header('X-Payment-Gateway'); // Custom header to identify gateway

        if ($gateway === 'paystack') {
            // Verify Paystack signature
            $signature = $request->header('X-Paystack-Signature');
            $computedSignature = hash_hmac('sha512', $request->getContent(), config('services.paystack.secret_key'));

            if ($signature !== $computedSignature) {
                Log::warning('Invalid Paystack webhook signature');
                return response()->json(['error' => 'Invalid signature'], 401);
            }

            $event = $request->input('event');
            $data = $request->input('data');

            if ($event === 'charge.success') {
                $reference = $data['reference'];
                $this->processWebhookPayment($reference, $paymentService);
            }
        } elseif ($gateway === 'flutterwave') {
            // Verify Flutterwave signature
            $signature = $request->header('verif-hash');
            $secretHash = config('services.flutterwave.secret_hash');

            if ($signature !== $secretHash) {
                Log::warning('Invalid Flutterwave webhook signature');
                return response()->json(['error' => 'Invalid signature'], 401);
            }

            $event = $request->input('event');
            $data = $request->input('data');

            if ($event === 'charge.completed') {
                $reference = $data['tx_ref'];
                $this->processWebhookPayment($reference, $paymentService);
            }
        }

        return response()->json(['status' => 'success']);
    }

    /**
     * Process payment from webhook
     */
    protected function processWebhookPayment(string $reference, PaymentService $paymentService): void
    {
        $order = Order::where('reference', $reference)->first();

        if (!$order) {
            Log::error('Webhook: Order not found', ['reference' => $reference]);
            return;
        }

        // Skip if already paid
        if ($order->payment_status === 'paid') {
            Log::info('Webhook: Order already paid', ['order_id' => $order->id]);
            return;
        }

        $paymentMethod = PaymentMethod::find($order->payment_method_id);

        if (!$paymentMethod) {
            Log::error('Webhook: Payment method not found', ['order_id' => $order->id]);
            return;
        }

        // Verify the payment
        $verification = $paymentService->verifyPayment($paymentMethod, $reference);

        if ($verification['success']) {
            $order->update([
                'payment_status' => 'paid',
                'payment_reference' => $verification['reference'],
                'status' => 'processing',
                'paid_at' => now(),
            ]);

            // Send notifications
            if ($order->user) {
                $order->user->notify(new OrderConfirmationNotification($order));
            }

            $superAdmins = \App\Models\AdminUser::where('role', 'super_admin')->get();
            \Illuminate\Support\Facades\Notification::send($superAdmins, new \App\Notifications\NewOrderNotification($order));

            Log::info('Webhook: Payment processed successfully', ['order_id' => $order->id]);
        }
    }
}
