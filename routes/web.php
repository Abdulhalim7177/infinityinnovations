<?php

use App\Http\Controllers\CartController;
use App\Http\Controllers\CheckoutController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\NotificationController;
use App\Http\Controllers\MyOrderController;
use App\Http\Controllers\StorefrontController;
use Illuminate\Support\Facades\Route;
use Laravel\Fortify\Features;

// Admin Routes (Move to top or near top to ensure priority)
require __DIR__.'/backoffice.php';

Route::get('/sitemap.xml', [\App\Http\Controllers\SitemapController::class, 'index'])->name('sitemap');

Route::get('/', [StorefrontController::class, 'welcome'])->name('home');
Route::get('/shop', [StorefrontController::class, 'shop'])->name('shop');
Route::get('/products/{slug}', [StorefrontController::class, 'product'])->name('products.show');
Route::get('/about', [\App\Http\Controllers\AboutController::class, 'index'])->name('about');
Route::get('/contact', [\App\Http\Controllers\ContactController::class, 'index'])->name('contact');
Route::post('/contact', [\App\Http\Controllers\ContactController::class, 'store'])->name('contact.store');

// Newsletter
Route::post('/newsletter/subscribe', [\App\Http\Controllers\NewsletterController::class, 'subscribe'])->name('newsletter.subscribe');
Route::get('/newsletter/unsubscribe/{token}', [\App\Http\Controllers\NewsletterController::class, 'unsubscribe'])->name('newsletter.unsubscribe');

// Legacy specific routes redirection
Route::get('/nopainpal', fn() => redirect()->route('products.show', 'no-pain-pal'))->name('products.no-pain-pal');
Route::get('/infinitypads', fn() => redirect()->route('products.show', 'infinity-pad'))->name('products.infinity-pads');

// Resources / Blog
Route::get('/resources', [StorefrontController::class, 'resources'])->name('resources.index');
Route::get('/resources/{slug}', [StorefrontController::class, 'resource'])->name('resources.show');
Route::post('/resources/{slug}/comment', [StorefrontController::class, 'storeComment'])->name('resources.comment');
Route::delete('/resources/{slug}/comment/{comment}', [StorefrontController::class, 'deleteComment'])->name('resources.comment.delete');

// Product Reviews
Route::post('/products/{slug}/reviews', [\App\Http\Controllers\ProductController::class, 'storeReview'])->name('products.reviews.store');

// Cart
Route::get('/cart', [CartController::class, 'index'])->name('cart.index');
Route::post('/cart', [CartController::class, 'store'])->name('cart.store');
Route::patch('/cart/{cart_item}', [CartController::class, 'update'])->name('cart.update');
Route::delete('/cart/{cart_item}', [CartController::class, 'destroy'])->name('cart.destroy');

// Checkout (Guest can view, auth required for order placement)
Route::get('/checkout', [CheckoutController::class, 'index'])->name('checkout.index');
Route::post('/checkout', [CheckoutController::class, 'store'])->name('checkout.store');
Route::middleware(['auth'])->group(function () {
    Route::get('/checkout/success/{order}', [CheckoutController::class, 'success'])->name('checkout.success');
});

// Payment Callbacks
Route::get('/payment/callback', [\App\Http\Controllers\PaymentCallbackController::class, 'callback'])->name('payment.callback');

// Payment Webhooks (no CSRF protection needed)
Route::post('/payment/webhook', [\App\Http\Controllers\PaymentCallbackController::class, 'webhook'])->withoutMiddleware([\App\Http\Middleware\VerifyCsrfToken::class])->name('payment.webhook');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::patch('/notifications/{id}/read', [NotificationController::class, 'markAsRead'])->name('notifications.read');
    Route::post('/notifications/read-all', [NotificationController::class, 'markAllAsRead'])->name('notifications.read-all');
    Route::get('dashboard', [DashboardController::class, 'index'])->name('dashboard');
    
    // User Orders
    Route::get('/orders', [MyOrderController::class, 'index'])->name('orders.index');
    Route::get('/orders/{order}', [MyOrderController::class, 'show'])->name('orders.show');
});

require __DIR__.'/settings.php';
