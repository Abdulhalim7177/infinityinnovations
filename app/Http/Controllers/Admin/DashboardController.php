<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\BlogPost;
use App\Models\Order;
use App\Models\Product;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function __invoke(): Response
    {
        $stats = [
            [
                'name' => 'Total Revenue',
                'value' => '₦' . number_format(Order::where('payment_status', 'paid')->sum('total_amount'), 2),
                'icon' => 'TrendingUp',
                'change' => '+0%', // You can implement logic for this later
                'changeType' => 'positive',
            ],
            [
                'name' => 'Total Orders',
                'value' => (string) Order::count(),
                'icon' => 'ShoppingCart',
                'change' => '+0%',
                'changeType' => 'positive',
            ],
            [
                'name' => 'Total Products',
                'value' => (string) Product::count(),
                'icon' => 'Package',
                'change' => '0',
                'changeType' => 'neutral',
            ],
            [
                'name' => 'Blog Posts',
                'value' => (string) BlogPost::count(),
                'icon' => 'FileText',
                'change' => '0',
                'changeType' => 'neutral',
            ],
            [
                'name' => 'Total Customers',
                'value' => (string) \App\Models\User::count(),
                'icon' => 'Users',
                'change' => '+0%',
                'changeType' => 'positive',
            ],
        ];

        $recentSales = Order::with('user')
            ->where('payment_status', 'paid')
            ->latest()
            ->take(5)
            ->get();

        // Generate data for the last 6 months
        $overviewData = [];
        for ($i = 5; $i >= 0; $i--) {
            $month = now()->subMonths($i);
            $revenue = Order::where('payment_status', 'paid')
                ->whereMonth('created_at', $month->month)
                ->whereYear('created_at', $month->year)
                ->sum('total_amount');

            $overviewData[] = [
                'name' => $month->format('M'),
                'total' => (float) $revenue,
            ];
        }

        return Inertia::render('admin/dashboard', [
            'stats' => $stats,
            'recentSales' => $recentSales,
            'overviewData' => $overviewData,
        ]);
    }
}
