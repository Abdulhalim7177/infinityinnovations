<?php

namespace App\Http\Controllers;

use App\Models\Order;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function index(): Response
    {
        $user = Auth::user();
        
        $orders = Order::with('items')
            ->where('user_id', $user->id)
            ->latest()
            ->get();

        $stats = [
            'total_orders' => $orders->count(),
            'pending_orders' => $orders->where('status', 'pending')->count(),
            'total_spent' => $orders->where('payment_status', 'paid')->sum('total_amount'),
        ];

        return Inertia::render('dashboard', [
            'orders' => $orders,
            'stats' => $stats,
        ]);
    }
}
