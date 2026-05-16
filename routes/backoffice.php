<?php

use App\Http\Controllers\Admin\AuthController;
use App\Http\Controllers\Admin\BlogCategoryController;
use App\Http\Controllers\Admin\BlogCommentController;
use App\Http\Controllers\Admin\BlogPostController;
use App\Http\Controllers\Admin\ProductController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::group(['prefix' => 'admin', 'as' => 'admin.'], function () {
    Route::middleware('guest:admin')->group(function () {
        Route::get('/login', [AuthController::class, 'showLogin'])->name('login');
        Route::post('/login', [AuthController::class, 'login'])->name('login.post');
    });

    Route::middleware(['auth:admin'])->group(function () {
        Route::post('/logout', [AuthController::class, 'logout'])->name('logout');

        Route::get('/dashboard', function () {
            return Inertia::render('admin/dashboard');
        })->name('dashboard');

        Route::resource('products', ProductController::class);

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
Route::get('/admin-login', [AuthController::class, 'showLogin'])->name('admin.login.direct');
