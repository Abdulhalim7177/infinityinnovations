<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class CustomerController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(): Response
    {
        return Inertia::render('admin/customers/index', [
            'customers' => User::withCount('orders')->latest()->get(),
        ]);
    }

    /**
     * Display the specified resource.
     */
    public function show(User $customer): Response
    {
        return Inertia::render('admin/customers/show', [
            'customer' => $customer->load(['orders' => function($query) {
                $query->latest()->take(10);
            }]),
            'ordersCount' => $customer->orders()->count(),
            'totalSpent' => $customer->orders()->where('payment_status', 'paid')->sum('total_amount'),
        ]);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(User $customer): RedirectResponse
    {
        $customer->delete();

        return redirect()->route('admin.customers.index')
            ->with('success', 'Customer deleted successfully.');
    }
}
