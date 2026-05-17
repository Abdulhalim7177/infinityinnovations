<?php

namespace App\Http\Controllers;

use App\Models\CartItem;
use App\Models\Order;
use App\Models\OrderItem;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;

class CheckoutController extends Controller
{
    public function index(Request $request): Response|RedirectResponse
    {
        $sessionId = $request->session()->getId();
        $userId = Auth::id();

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
            return redirect()->route('cart.index');
        }

        return Inertia::render('checkout/index', [
            'cartItems' => $cartItems,
            'user' => Auth::user(),
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|email|max:255',
            'phone' => 'required|string|max:20',
            'address' => 'required|string',
            'city' => 'required|string|max:100',
            'state' => 'required|string|max:100',
        ]);

        $sessionId = $request->session()->getId();
        $userId = Auth::id();

        $cartItems = CartItem::with(['variant.product'])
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

        $subtotal = $cartItems->reduce(function ($carry, $item) {
            return $carry + ($item->variant->price * $item->quantity);
        }, 0);

        // Standard shipping fee for now
        $shippingFee = 2000; 
        $totalAmount = $subtotal + $shippingFee;

        $order = DB::transaction(function () use ($request, $userId, $cartItems, $subtotal, $shippingFee, $totalAmount) {
            $order = Order::create([
                'user_id' => $userId,
                'reference' => 'INF-' . strtoupper(Str::random(10)),
                'status' => 'pending',
                'subtotal' => $subtotal,
                'shipping_fee' => $shippingFee,
                'total_amount' => $totalAmount,
                'shipping_details' => $request->only(['name', 'email', 'phone', 'address', 'city', 'state']),
                'payment_provider' => 'paystack',
                'payment_status' => 'pending',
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

                // Update stock (optional but recommended)
                $item->variant->decrement('stock_quantity', $item->quantity);
            }

            // Clear Cart
            CartItem::whereIn('id', $cartItems->pluck('id')->toArray())->delete();

            // Notify Admins
            $superAdmins = \App\Models\AdminUser::where('role', 'super_admin')->get();
            \Illuminate\Support\Facades\Notification::send($superAdmins, new \App\Notifications\NewOrderNotification($order));

            return $order;
        });

        // Here we would normally initiate Paystack and redirect to their payment page
        // For now, we'll redirect to a "Success" or "Review" page
        return redirect()->route('checkout.success', ['order' => $order->reference]);
    }

    public function success(string $reference): Response
    {
        $order = Order::with('items')->where('reference', $reference)->firstOrFail();

        return Inertia::render('checkout/success', [
            'order' => $order,
        ]);
    }
}
