<?php

namespace App\Http\Controllers;

use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class NotificationController extends Controller
{
    public function markAsRead(Request $request, $id): RedirectResponse
    {
        $guard = $request->input('guard', 'web');
        $user = Auth::guard($guard)->user();

        if (!$user) abort(403);

        $notification = $user->unreadNotifications()->where('id', $id)->first();

        if ($notification) {
            $notification->markAsRead();
        }

        return back();
    }

    public function markAllAsRead(Request $request): RedirectResponse
    {
        $guard = $request->input('guard', 'web');
        $user = Auth::guard($guard)->user();

        if (!$user) abort(403);

        $user->unreadNotifications->markAsRead();

        return back();
    }
}
