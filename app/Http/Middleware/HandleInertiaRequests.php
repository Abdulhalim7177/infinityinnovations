<?php

namespace App\Http\Middleware;

use Illuminate\Http\Request;
use Inertia\Middleware;

class HandleInertiaRequests extends Middleware
{
    /**
     * The root template that's loaded on the first page visit.
     *
     * @see https://inertiajs.com/server-side-setup#root-template
     *
     * @var string
     */
    protected $rootView = 'app';

    /**
     * Determines the current asset version.
     *
     * @see https://inertiajs.com/asset-versioning
     */
    public function version(Request $request): ?string
    {
        return parent::version($request);
    }

    /**
     * Define the props that are shared by default.
     *
     * @see https://inertiajs.com/shared-data
     *
     * @return array<string, mixed>
     */
    public function share(Request $request): array
    {
        return [
            ...parent::share($request),
            'name' => config('app.name'),
            'auth' => [
                'user' => $request->user(),
                'admin' => $request->user('admin'),
                'notifications' => $this->getNotifications($request),
            ],
            'navigation' => [
                'products' => \App\Models\Product::where('is_active', true)->select('id', 'name', 'slug', 'type')->get(),
            ],
            'cart' => [
                'count' => $this->getCartCount($request),
                'items' => $this->getCartItems($request),
            ],
            'flash' => [
                'success' => $request->session()->get('success'),
                'error' => $request->session()->get('error'),
                'info' => $request->session()->get('info'),
                'warning' => $request->session()->get('warning'),
            ],
            'sidebarOpen' => ! $request->hasCookie('sidebar_state') || $request->cookie('sidebar_state') === 'true',
        ];
    }

    protected function getCartCount($request)
    {
        $sessionId = $request->session()->getId();
        $userId = \Illuminate\Support\Facades\Auth::id();

        return \App\Models\CartItem::where(function ($query) use ($userId, $sessionId) {
            if ($userId) {
                $query->where('user_id', $userId);
            } else {
                $query->where('session_id', $sessionId);
            }
        })->sum('quantity');
    }

    protected function getCartItems($request)
    {
        $sessionId = $request->session()->getId();
        $userId = \Illuminate\Support\Facades\Auth::id();

        return \App\Models\CartItem::with(['variant.product.images'])
            ->where(function ($query) use ($userId, $sessionId) {
                if ($userId) {
                    $query->where('user_id', $userId);
                } else {
                    $query->where('session_id', $sessionId);
                }
            })
            ->get();
    }

    protected function getNotifications($request)
    {
        $user = $request->user() ?: $request->user('admin');
        
        if (!$user) return [];

        return $user->unreadNotifications()->take(10)->get();
    }
}
