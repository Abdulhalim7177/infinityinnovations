<?php

namespace App\Listeners;

use App\Models\CartItem;
use Illuminate\Auth\Events\Login;
use Illuminate\Auth\Events\Registered;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Queue\InteractsWithQueue;

class TransferGuestCartToUser
{
    /**
     * Create the event listener.
     */
    public function __construct()
    {
        //
    }

    /**
     * Handle the event.
     * 
     * Requirement 4: Cart Preservation During Authentication
     * - Transfers cart items from session to authenticated user
     * - Merges quantities for duplicate items
     * - Removes session_id from transferred items
     * - Works for both Login and Registered events
     */
    public function handle(Login|Registered $event): void
    {
        try {
            $user = $event->user;
            
            // Get the old session ID that was stored before regeneration
            $oldSessionId = request()->session()->get('_old_session_id');
            
            // Requirement 5: Session Persistence
            if (!$oldSessionId) {
                \Illuminate\Support\Facades\Log::warning('No old session ID available for cart transfer');
                return;
            }

            \Illuminate\Support\Facades\Log::info("Attempting cart transfer for old session: {$oldSessionId}, user: {$user->id}");

            // Requirement 4: Transfer cart items from old session to user
            $guestItems = CartItem::where('session_id', $oldSessionId)
                ->whereNull('user_id')
                ->get();

            if ($guestItems->isEmpty()) {
                \Illuminate\Support\Facades\Log::info("No guest cart items found for session: {$oldSessionId}");
                // Clean up the stored session ID
                request()->session()->forget('_old_session_id');
                return;
            }

            \Illuminate\Support\Facades\Log::info("Found {$guestItems->count()} guest cart items to transfer");

            foreach ($guestItems as $guestItem) {
                // Requirement 4: Check if user already has this product variant
                $userItem = CartItem::where('user_id', $user->id)
                    ->where('product_variant_id', $guestItem->product_variant_id)
                    ->first();

                if ($userItem) {
                    // Requirement 4: Increment quantity for existing items
                    $userItem->increment('quantity', $guestItem->quantity);
                    // Requirement 4: Delete duplicate guest cart item after merging
                    $guestItem->delete();
                    \Illuminate\Support\Facades\Log::info("Merged cart item {$guestItem->id} into existing user item {$userItem->id}");
                } else {
                    // Requirement 4: Associate guest cart item with user and remove session_id
                    $guestItem->update([
                        'user_id' => $user->id,
                        'session_id' => null
                    ]);
                    \Illuminate\Support\Facades\Log::info("Transferred cart item {$guestItem->id} to user {$user->id}");
                }
            }

            \Illuminate\Support\Facades\Log::info("Successfully transferred {$guestItems->count()} cart items for user {$user->id}");
            
            // Clean up the stored session ID
            request()->session()->forget('_old_session_id');
        } catch (\Exception $e) {
            // Requirement 9: Error Handling - log error without blocking authentication
            \Illuminate\Support\Facades\Log::error('Cart transfer failed: ' . $e->getMessage(), [
                'exception' => $e,
                'trace' => $e->getTraceAsString()
            ]);
        }
    }
}
