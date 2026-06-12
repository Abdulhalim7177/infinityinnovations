<?php

use App\Http\Controllers\Admin\AuthController;
use App\Http\Controllers\Admin\BlogCategoryController;
use App\Http\Controllers\Admin\BlogCommentController;
use App\Http\Controllers\Admin\BlogPostController;
use App\Http\Controllers\Admin\CustomerController;
use App\Http\Controllers\Admin\OrderController;
use App\Http\Controllers\Admin\PaymentMethodController;
use App\Http\Controllers\Admin\ProductController;
use App\Http\Controllers\Admin\ProductReviewController;
use App\Http\Controllers\Admin\SettingController;
use App\Http\Controllers\Admin\SystemController;
use App\Http\Controllers\Admin\NewsletterSubscriberController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::group(['prefix' => 'admin', 'as' => 'admin.'], function () {
    Route::middleware('guest:admin')->group(function () {
        Route::get('/login', [AuthController::class, 'showLogin'])->name('login');
        Route::post('/login', [AuthController::class, 'login'])->name('login.post');
        
        // Password Reset Routes
        Route::get('/forgot-password', [\App\Http\Controllers\Admin\ForgotPasswordController::class, 'showLinkRequestForm'])->name('password.request');
        Route::post('/forgot-password', [\App\Http\Controllers\Admin\ForgotPasswordController::class, 'sendResetLinkEmail'])->name('password.email');
        Route::get('/reset-password/{token}', [\App\Http\Controllers\Admin\ResetPasswordController::class, 'showResetForm'])->name('password.reset');
        Route::post('/reset-password', [\App\Http\Controllers\Admin\ResetPasswordController::class, 'reset'])->name('password.update');
    });

    Route::middleware(['auth:admin'])->group(function () {
        Route::post('/logout', [AuthController::class, 'logout'])->name('logout');

        Route::patch('/notifications/{id}/read', [\App\Http\Controllers\NotificationController::class, 'markAsRead'])->name('notifications.read');
        Route::post('/notifications/read-all', [\App\Http\Controllers\NotificationController::class, 'markAllAsRead'])->name('notifications.read-all');

        Route::get('/dashboard', \App\Http\Controllers\Admin\DashboardController::class)->name('dashboard');

        Route::resource('products', ProductController::class);
        Route::resource('orders', OrderController::class)->only(['index', 'show', 'update', 'destroy']);
        Route::resource('customers', CustomerController::class)->only(['index', 'show', 'destroy']);
        Route::get('/reports', [\App\Http\Controllers\Admin\ReportController::class, 'index'])->name('reports.index');

        // Reviews Management
        Route::prefix('reviews')->group(function () {
            Route::get('/', [ProductReviewController::class, 'index'])->name('reviews.index');
            Route::patch('{review}/approve', [ProductReviewController::class, 'approve'])->name('reviews.approve');
            Route::patch('{review}/reject', [ProductReviewController::class, 'reject'])->name('reviews.reject');
            Route::delete('{review}', [ProductReviewController::class, 'destroy'])->name('reviews.destroy');
        });

        // Settings
        Route::get('/settings', [SettingController::class, 'index'])->name('settings.index');
        Route::post('/settings', [SettingController::class, 'update'])->name('settings.update');

        // Payment Methods
        Route::get('/payment-methods', [PaymentMethodController::class, 'index'])->name('paymentMethods.index');
        Route::patch('/payment-methods/{paymentMethod}', [PaymentMethodController::class, 'update'])->name('paymentMethods.update');
        Route::post('/payment-methods/{paymentMethod}/toggle', [PaymentMethodController::class, 'toggleStatus'])->name('paymentMethods.toggle');

        // System Commands
        Route::post('/system/command', [SystemController::class, 'runCommand'])->name('system.command');

        // Newsletter Subscribers
        Route::resource('newsletter-subscribers', NewsletterSubscriberController::class)->only(['index', 'destroy']);

        // Blog Management
        Route::prefix('blog')->group(function () {
            Route::resource('categories', BlogCategoryController::class)->names('blog-categories');
            Route::resource('posts', BlogPostController::class)->names('blog-posts');
            
            Route::get('comments', [BlogCommentController::class, 'index'])->name('blog-comments.index');
            Route::patch('comments/{blog_comment}/approve', [BlogCommentController::class, 'approve'])->name('blog-comments.approve');
            Route::patch('comments/{blog_comment}/reject', [BlogCommentController::class, 'reject'])->name('blog-comments.reject');
            Route::delete('comments/{blog_comment}', [BlogCommentController::class, 'destroy'])->name('blog-comments.destroy');
        });
    });
});
// Also add a non-prefixed route just in case
Route::middleware('guest:admin')->get('/admin-login', [AuthController::class, 'showLogin'])->name('admin.login.direct');
