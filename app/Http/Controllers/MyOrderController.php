<?php

namespace App\Http\Controllers;

use App\Models\Order;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;
use Inertia\Response;

class MyOrderController extends Controller
{
    public function index(): Response
    {
        $orders = Order::where('user_id', Auth::id())
            ->latest()
            ->paginate(10);

        return Inertia::render('orders/index', [
            'orders' => $orders,
        ]);
    }

    public function show(Order $order): Response
    {
        // Security check
        if ($order->user_id !== Auth::id()) {
            abort(403);
        }

        return Inertia::render('orders/show', [
            'order' => $order->load('items'),
        ]);
    }
}
