<?php

use App\Http\Controllers\StorefrontController;
use Illuminate\Support\Facades\Route;
use Laravel\Fortify\Features;

// Admin Routes (Move to top or near top to ensure priority)
require __DIR__.'/backoffice.php';

Route::get('/', [StorefrontController::class, 'welcome'])->name('home');
Route::get('/nopainpal', [StorefrontController::class, 'noPainPal'])->name('products.no-pain-pal');
Route::get('/infinitypads', [StorefrontController::class, 'infinityPad'])->name('products.infinity-pads');
Route::get('/shop', [StorefrontController::class, 'shop'])->name('shop');

// Resources / Blog
Route::get('/resources', [StorefrontController::class, 'resources'])->name('resources.index');
Route::get('/resources/{slug}', [StorefrontController::class, 'resource'])->name('resources.show');
Route::post('/resources/{slug}/comment', [StorefrontController::class, 'storeComment'])->name('resources.comment');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::inertia('dashboard', 'dashboard')->name('dashboard');
});

require __DIR__.'/settings.php';
