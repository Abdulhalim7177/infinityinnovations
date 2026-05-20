<?php

namespace App\Http\Controllers;

use App\Models\CartItem;
use App\Models\Order;
use App\Models\OrderItem;
use App\Models\PaymentMethod;
use App\Notifications\OrderConfirmationNotification;
use App\Services\PaymentService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;

class CheckoutController extends Controller
{
    /**
     * Display the checkout page.
     * 
     * Requirement 1: Guest Checkout Page Access
     * - Allows guest users to view checkout page without authentication
     * - Displays cart items associated with session ID for guests
     * - Redirects to cart if cart is empty
     */
    public function index(Request $request): Response|RedirectResponse
    {
        $sessionId = $request->session()->getId();
        $userId = Auth::id();

        // Requirement 6: Empty Cart Handling
        $cartItems = CartItem::with(['variant.product.images'])
            ->where(function ($query) use ($userId, $sessionId) {
                if ($userId) {
                    $query->where('user_id', $userId);
                } else {
                    $query->where('session_id', $sessionId);
                }
            })
            ->get();

        if ($cartItems->isEmpty()) {
            return redirect()->route('cart.index')->with('error', 'Your cart is empty.');
        }

        // Requirement 8: Authentication State Awareness
        $paymentMethods = PaymentMethod::active()->get();

        return Inertia::render('checkout/index', [
            'cartItems' => $cartItems,
            'user' => Auth::user(), // null for guests, user object for authenticated users
            'paymentMethods' => $paymentMethods,
        ]);
    }

    /**
     * Process order placement.
     * 
     * Requirement 2: Authentication Requirement for Order Placement
     * - Requires authentication before processing orders
     * - Stores intended redirect for post-login return
     * - Validates shipping details
     */
    public function store(Request $request, PaymentService $paymentService): RedirectResponse|\Symfony\Component\HttpFoundation\Response
    {
        // Requirement 2: Authentication Requirement for Order Placement
        if (!Auth::check()) {
            // Store the checkout URL for redirect after login
            $request->session()->put('url.intended', route('checkout.index'));
            
            return redirect()->route('login')->with('error', 'Please log in to complete your order.');
        }

        // Requirement 2: Validate shipping details
        $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|email|max:255',
            'phone' => 'required|string|max:20',
            'address' => 'required|string',
            'city' => 'required|string|max:100',
            'state' => 'required|string|max:100',
            'payment_method_id' => 'required|exists:payment_methods,id',
            'payment_proof' => 'nullable|string', // For manual payments
        ]);

        $sessionId = $request->session()->getId();
        $userId = Auth::id();

        // Requirement 10: Security and Authorization
        // Only retrieve cart items belonging to the authenticated user
        $cartItems = CartItem::with(['variant.product'])
            ->where('user_id', $userId)
            ->get();

        // Requirement 6: Empty Cart Handling
        if ($cartItems->isEmpty()) {
            return redirect()->route('cart.index')->with('error', 'Your cart is empty.');
        }

        $subtotal = $cartItems->reduce(function ($carry, $item) {
            return $carry + ($item->variant->price * $item->quantity);
        }, 0);

        // Standard shipping fee for now
        $shippingFee = 2000; 
        $totalAmount = $subtotal + $shippingFee;

        try {
            $paymentMethod = PaymentMethod::findOrFail($request->payment_method_id);

            $order = DB::transaction(function () use ($request, $userId, $cartItems, $subtotal, $shippingFee, $totalAmount, $paymentMethod) {
                $order = Order::create([
                    'user_id' => $userId,
                    'reference' => 'INF-' . strtoupper(Str::random(10)),
                    'status' => 'pending',
                    'subtotal' => $subtotal,
                    'shipping_fee' => $shippingFee,
                    'total_amount' => $totalAmount,
                    'shipping_details' => $request->only(['name', 'email', 'phone', 'address', 'city', 'state']),
                    'payment_method_id' => $paymentMethod->id,
                    'payment_provider' => $paymentMethod->name,
                    'payment_status' => $paymentMethod->isManual() ? 'pending' : 'pending',
                    'payment_proof' => $request->payment_proof,
                ]);

                foreach ($cartItems as $item) {
                    OrderItem::create([
                        'order_id' => $order->id,
                        'product_variant_id' => $item->product_variant_id,
                        'product_name' => $item->variant->product->name,
                        'variant_label' => $item->variant->label,
                        'sku' => $item->variant->sku,
                        'price' => $item->variant->price,
                        'quantity' => $item->quantity,
                    ]);

                    // Update stock
                    $item->variant->decrement('stock_quantity', $item->quantity);
                }

                // Clear Cart
                CartItem::whereIn('id', $cartItems->pluck('id')->toArray())->delete();

                return $order;
            });

            // Handle payment based on method type
            if ($paymentMethod->isGateway()) {
                // Initialize payment with the appropriate gateway
                $paymentData = [
                    'email' => $request->email,
                    'amount' => $totalAmount,
                    'reference' => $order->reference,
                    'callback_url' => route('payment.callback'),
                    'name' => $request->name,
                    'phone' => $request->phone,
                    'description' => 'Order Payment - ' . $order->reference,
                    'metadata' => [
                        'order_id' => $order->id,
                        'order_reference' => $order->reference,
                        'customer_name' => $request->name,
                    ],
                ];

                $paymentInit = $paymentService->initializePayment($paymentMethod, $paymentData);
                
                if ($paymentInit['success']) {
                    // Store payment reference
                    $order->update([
                        'payment_reference' => $paymentInit['reference'],
                    ]);

                    // Redirect to payment gateway page - Use Inertia::location for external redirects
                    return Inertia::location($paymentInit['authorization_url']);
                } else {
                    // Payment initialization failed - delete the order
                    $order->delete();
                    
                    return redirect()->route('checkout.index')
                        ->with('error', 'Failed to initialize payment: ' . ($paymentInit['message'] ?? 'Unknown error'));
                }
            } else {
                // Manual payment (Bank Transfer) - send confirmation email and redirect to success
                Auth::user()->notify(new OrderConfirmationNotification($order));

                // Notify Admins about manual payment order
                $superAdmins = \App\Models\AdminUser::where('role', 'super_admin')->get();
                \Illuminate\Support\Facades\Notification::send($superAdmins, new \App\Notifications\NewManualPaymentOrderNotification($order));

                return redirect()->route('checkout.success', ['order' => $order->reference]);
            }
        } catch (\Exception $e) {
            // Requirement 9: Error Handling
            \Illuminate\Support\Facades\Log::error('Order creation failed: ' . $e->getMessage());
            return redirect()->route('checkout.index')->with('error', 'Failed to process your order. Please try again.');
        }
    }

    /**
     * Display order success page.
     * 
     * Requirement 10: Security and Authorization
     * - Only authenticated users can view order success page
     * - Ensures order belongs to the authenticated user
     */
    public function success(string $reference): Response
    {
        // Requirement 10: Security - ensure order belongs to authenticated user
        $order = Order::with(['items', 'paymentMethod'])
            ->where('reference', $reference)
            ->where('user_id', Auth::id())
            ->firstOrFail();

        return Inertia::render('checkout/success', [
            'order' => $order,
        ]);
    }
}
