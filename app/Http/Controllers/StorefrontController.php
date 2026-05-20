<?php

namespace App\Http\Controllers;

use App\Models\Product;
use Illuminate\Http\Request;
use App\Models\BlogPost;
use App\Models\BlogCategory;
use Inertia\Inertia;
use Inertia\Response;

class StorefrontController extends Controller
{
    public function welcome(): Response
    {
        $products = Product::with(['variants', 'images'])->where('is_active', true)->get();
        $latestPosts = BlogPost::with(['category', 'author'])
            ->where('status', 'published')
            ->latest()
            ->take(3)
            ->get();
        
        $socialImpactCounters = \App\Models\SocialImpactCounter::visible()->get();

        return Inertia::render('welcome', [
            'products' => $products,
            'latestPosts' => $latestPosts,
            'socialImpactCounters' => $socialImpactCounters,
        ]);
    }

    public function resources(): Response
    {
        $posts = BlogPost::with(['category', 'author'])
            ->where('status', 'published')
            ->latest()
            ->paginate(9);

        return Inertia::render('resources/index', [
            'posts' => $posts,
            'categories' => BlogCategory::all(),
        ]);
    }

    public function resource(string $slug): Response
    {
        $post = BlogPost::with(['category', 'author', 'tags', 'comments' => function($query) {
                $query->with('user')->latest();
            }])
            ->where('slug', $slug)
            ->where('status', 'published')
            ->firstOrFail();

        $post->increment('view_count');

        $relatedPosts = BlogPost::where('blog_category_id', $post->blog_category_id)
            ->where('id', '!=', $post->id)
            ->where('status', 'published')
            ->take(3)
            ->get();

        return Inertia::render('resources/show', [
            'post' => $post,
            'relatedPosts' => $relatedPosts,
        ]);
    }

    public function storeComment(Request $request, string $slug): \Illuminate\Http\RedirectResponse
    {
        $post = BlogPost::where('slug', $slug)->firstOrFail();

        if (!$post->comments_enabled) {
            return back()->withErrors(['body' => 'Comments are disabled for this post.']);
        }

        $rules = [
            'body' => 'required|string|max:1000',
        ];

        if (!auth()->check()) {
            $rules['guest_name'] = 'required|string|max:255';
            $rules['guest_email'] = 'required|email|max:255';
        }

        $validated = $request->validate($rules);

        $commentData = [
            'body' => $validated['body'],
            'status' => 'pending', // Requires moderation
        ];

        if (auth()->check()) {
            $commentData['user_id'] = auth()->id();
        } else {
            $commentData['guest_name'] = $validated['guest_name'];
            $commentData['guest_email'] = $validated['guest_email'];
        }

        $post->comments()->create($commentData);

        return back()->with('success', 'Your comment has been submitted and is awaiting moderation.');
    }

    public function deleteComment(string $slug, int $commentId): \Illuminate\Http\RedirectResponse
    {
        // Only admin users can delete comments
        if (!auth()->guard('admin')->check()) {
            abort(403, 'Unauthorized');
        }

        $post = BlogPost::where('slug', $slug)->firstOrFail();
        $comment = $post->comments()->findOrFail($commentId);
        
        $comment->delete();

        return back()->with('success', 'Comment deleted successfully.');
    }

    public function noPainPal(): Response
    {
        $product = Product::with(['variants', 'images', 'faqs'])
            ->where('slug', 'no-pain-pal')
            ->firstOrFail();

        // Load approved reviews with user info
        $reviews = \App\Models\ProductReview::with('user')
            ->where('product_id', $product->id)
            ->where('status', 'approved')
            ->latest()
            ->get();

        // Calculate average rating
        $averageRating = $reviews->avg('rating');
        $totalReviews = $reviews->count();

        return Inertia::render('products/no-pain-pal', [
            'product' => $product,
            'reviews' => $reviews,
            'averageRating' => round($averageRating ?: 0, 1),
            'totalReviews' => $totalReviews,
        ]);
    }

    public function infinityPad(): Response
    {
        $product = Product::with(['variants', 'images', 'faqs'])
            ->where('slug', 'infinity-pad')
            ->firstOrFail();

        // Load approved reviews with user info
        $reviews = \App\Models\ProductReview::with('user')
            ->where('product_id', $product->id)
            ->where('status', 'approved')
            ->latest()
            ->get();

        // Calculate average rating
        $averageRating = $reviews->avg('rating');
        $totalReviews = $reviews->count();

        return Inertia::render('products/infinity-pads', [
            'product' => $product,
            'reviews' => $reviews,
            'averageRating' => round($averageRating ?: 0, 1),
            'totalReviews' => $totalReviews,
        ]);
    }

    public function product(string $slug): Response
    {
        $product = Product::with(['variants', 'images', 'faqs'])
            ->where('slug', $slug)
            ->where('is_active', true)
            ->firstOrFail();

        // Load approved reviews with user info
        $reviews = \App\Models\ProductReview::with('user')
            ->where('product_id', $product->id)
            ->where('status', 'approved')
            ->latest()
            ->get();

        // Calculate average rating
        $averageRating = $reviews->avg('rating');
        $totalReviews = $reviews->count();

        // Redirect to specific routes for flagship products if desired, 
        // or just render their specialized views here.
        $view = 'products/show';
        
        if ($product->type === 'no_pain_pal') {
            $view = 'products/no-pain-pal';
        } elseif ($product->type === 'infinity_pad') {
            $view = 'products/infinity-pads';
        }

        return Inertia::render($view, [
            'product' => $product,
            'reviews' => $reviews,
            'averageRating' => round($averageRating ?: 0, 1),
            'totalReviews' => $totalReviews,
        ]);
    }

    public function shop(Request $request): Response
    {
        $products = Product::with(['variants', 'images'])->where('is_active', true)->get();

        // Get cart items for floating checkout
        $sessionId = $request->session()->getId();
        $userId = auth()->id();

        $cartItems = \App\Models\CartItem::with(['variant.product'])
            ->where(function ($query) use ($userId, $sessionId) {
                if ($userId) {
                    $query->where('user_id', $userId);
                } else {
                    $query->where('session_id', $sessionId);
                }
            })
            ->get();

        return Inertia::render('shop/index', [
            'products' => $products,
            'cartItems' => $cartItems,
        ]);
    }
}
