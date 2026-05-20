<?php

namespace App\Http\Controllers;

use App\Models\NewsletterSubscriber;
use App\Notifications\NewsletterSubscribed;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Notification;

class NewsletterController extends Controller
{
    /**
     * Subscribe to newsletter
     */
    public function subscribe(Request $request): JsonResponse|RedirectResponse
    {
        $validated = $request->validate([
            'email' => 'required|email|max:255',
            'name' => 'nullable|string|max:255',
        ]);

        // Check if already subscribed
        $existing = NewsletterSubscriber::where('email', $validated['email'])->first();

        if ($existing) {
            if ($existing->is_active) {
                if ($request->expectsJson()) {
                    return response()->json([
                        'message' => 'You are already subscribed to our newsletter.',
                    ], 200);
                }
                return redirect()->back()->with('info', 'You are already subscribed to our newsletter.');
            } else {
                // Resubscribe
                $existing->resubscribe();
                
                if ($request->expectsJson()) {
                    return response()->json([
                        'message' => 'Welcome back! You have been resubscribed to our newsletter.',
                    ], 200);
                }
                return redirect()->back()->with('success', 'Welcome back! You have been resubscribed to our newsletter.');
            }
        }

        // Create new subscriber
        $subscriber = NewsletterSubscriber::create($validated);

        // Send welcome email
        try {
            Notification::route('mail', $subscriber->email)
                ->notify(new NewsletterSubscribed($subscriber));
        } catch (\Exception $e) {
            \Log::error('Failed to send newsletter welcome email: ' . $e->getMessage());
        }

        if ($request->expectsJson()) {
            return response()->json([
                'message' => 'Thank you for subscribing! Check your email for confirmation.',
            ], 201);
        }

        return redirect()->back()->with('success', 'Thank you for subscribing! Check your email for confirmation.');
    }

    /**
     * Unsubscribe from newsletter
     */
    public function unsubscribe(string $token): RedirectResponse
    {
        $subscriber = NewsletterSubscriber::where('unsubscribe_token', $token)->firstOrFail();

        $subscriber->unsubscribe();

        return redirect()->route('home')->with('success', 'You have been unsubscribed from our newsletter.');
    }
}
