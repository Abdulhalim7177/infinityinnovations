<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Order;
use App\Models\ProductVariant;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class ReportController extends Controller
{
    public function index(): Response
    {
        // Sales Summary (Last 30 Days)
        $last30DaysRevenue = Order::where('payment_status', 'paid')
            ->where('created_at', '>=', now()->subDays(30))
            ->sum('total_amount');

        $last30DaysOrders = Order::where('created_at', '>=', now()->subDays(30))->count();

        // Best Selling Variants
        $bestSellers = \App\Models\OrderItem::select('product_name', 'variant_label', \DB::raw('SUM(quantity) as total_sold'))
            ->groupBy('product_name', 'variant_label')
            ->orderByDesc('total_sold')
            ->take(5)
            ->get();

        // Inventory Status (Low Stock)
        $lowStockItems = ProductVariant::with('product')
            ->whereColumn('stock_quantity', '<=', 'low_stock_threshold')
            ->get();

        // Revenue by Product Type
        $revenueByType = Order::join('order_items', 'orders.id', '=', 'order_items.order_id')
            ->join('product_variants', 'order_items.product_variant_id', '=', 'product_variants.id')
            ->join('products', 'product_variants.product_id', '=', 'products.id')
            ->where('orders.payment_status', 'paid')
            ->select('products.type', \DB::raw('SUM(order_items.price * order_items.quantity) as total_revenue'))
            ->groupBy('products.type')
            ->get();

        return Inertia::render('admin/reports/index', [
            'salesSummary' => [
                'revenue' => (float) $last30DaysRevenue,
                'orders' => $last30DaysOrders,
            ],
            'bestSellers' => $bestSellers,
            'lowStockItems' => $lowStockItems,
            'revenueByType' => $revenueByType,
        ]);
    }
}
