<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Order;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class OrderController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('admin/orders/index', [
            'orders' => Order::with('user')->latest()->get(),
        ]);
    }

    public function show(Order $order): Response
    {
        // Optional: Notify user that an admin is reviewing their order
        if ($order->user) {
            $order->user->notify(new \App\Notifications\OrderStatusUpdatedNotification($order));
        }

        return Inertia::render('admin/orders/show', [
            'order' => $order->load(['user', 'items']),
        ]);
    }

    public function update(Request $request, Order $order): RedirectResponse
    {
        $validated = $request->validate([
            'status' => 'required|in:pending,processing,shipped,delivered,cancelled',
            'payment_status' => 'required|in:pending,paid,failed',
        ]);

        $oldStatus = $order->status;
        $order->update($validated);

        // Notify User if status changed
        if ($oldStatus !== $order->status && $order->user) {
            $order->user->notify(new \App\Notifications\OrderStatusUpdatedNotification($order));
        }

        return back()->with('success', 'Order updated successfully.');
    }

    public function destroy(Order $order): RedirectResponse
    {
        $order->delete();

        return redirect()->route('admin.orders.index')
            ->with('success', 'Order deleted successfully.');
    }
}
