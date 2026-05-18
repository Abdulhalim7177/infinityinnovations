<?php

namespace App\Http\Controllers;

use App\Models\Product;
use App\Models\ProductReview;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class ProductController extends Controller
{
    public function show(string $slug): Response
    {
        $product = Product::with(['variants', 'images', 'faqs'])
            ->where('slug', $slug)
            ->where('is_active', true)
            ->firstOrFail();

        // Load approved reviews with user info
        $reviews = ProductReview::with('user')
            ->where('product_id', $product->id)
            ->where('status', 'approved')
            ->latest()
            ->get();

        // Calculate average rating
        $averageRating = $reviews->avg('rating');
        $totalReviews = $reviews->count();

        // Map to specific views if needed, or use a generic one
        $view = 'products/show';
        
        if ($product->type === 'no_pain_pal') {
            $view = 'products/no-pain-pal';
        } elseif ($product->type === 'infinity_pad') {
            $view = 'products/infinity-pads';
        }

        return Inertia::render($view, [
            'product' => $product,
            'reviews' => $reviews,
            'averageRating' => round($averageRating, 1),
            'totalReviews' => $totalReviews,
        ]);
    }

    public function storeReview(Request $request, string $slug)
    {
        $product = Product::where('slug', $slug)->firstOrFail();

        $rules = [
            'rating' => 'required|integer|min:1|max:5',
            'title' => 'required|string|max:255',
            'comment' => 'required|string|max:1000',
        ];

        if (!auth()->check()) {
            $rules['guest_name'] = 'required|string|max:255';
            $rules['guest_email'] = 'required|email|max:255';
        }

        $validated = $request->validate($rules);

        $reviewData = [
            'product_id' => $product->id,
            'rating' => $validated['rating'],
            'title' => $validated['title'],
            'comment' => $validated['comment'],
            'status' => 'pending',
            'verified_purchase' => false,
        ];

        if (auth()->check()) {
            $reviewData['user_id'] = auth()->id();
            
            // Check if user has purchased this product
            $hasPurchased = auth()->user()->orders()
                ->whereHas('items', function ($query) use ($product) {
                    $query->where('product_id', $product->id);
                })
                ->where('status', 'completed')
                ->exists();
            
            $reviewData['verified_purchase'] = $hasPurchased;
        } else {
            $reviewData['guest_name'] = $validated['guest_name'];
            $reviewData['guest_email'] = $validated['guest_email'];
        }

        ProductReview::create($reviewData);

        return back()->with('success', 'Thank you for your review! It will be published after moderation.');
    }
}
