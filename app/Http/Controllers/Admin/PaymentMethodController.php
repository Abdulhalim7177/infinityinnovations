<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\PaymentMethod;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class PaymentMethodController extends Controller
{
    public function index(): Response
    {
        $paymentMethods = PaymentMethod::orderBy('sort_order')->get();

        return Inertia::render('admin/payment-methods/index', [
            'paymentMethods' => $paymentMethods,
        ]);
    }

    public function update(Request $request, PaymentMethod $paymentMethod)
    {
        $validated = $request->validate([
            'is_active' => 'boolean',
            'credentials' => 'array',
            'instructions' => 'nullable|string',
            'sort_order' => 'integer',
        ]);

        $paymentMethod->update($validated);

        return back()->with('success', 'Payment method updated successfully.');
    }

    public function toggleStatus(PaymentMethod $paymentMethod)
    {
        $paymentMethod->update([
            'is_active' => !$paymentMethod->is_active,
        ]);

        return back()->with('success', 'Payment method status updated.');
    }
}
