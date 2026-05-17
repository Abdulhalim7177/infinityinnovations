<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Config;
use Symfony\Component\HttpFoundation\Response;

class IsolateAdminSession
{
    /**
     * Handle an incoming request.
     *
     * @param  \Closure(\Illuminate\Http\Request): (\Symfony\Component\HttpFoundation\Response)  $next
     */
    public function handle(Request $request, Closure $next): Response
    {
        if ($request->is('admin*')) {
            // Use a separate cookie name for the admin area
            Config::set('session.cookie', config('app.name').'_admin_session');
            
            // Set a shorter lifetime for admin sessions (e.g., 30 minutes)
            Config::set('session.lifetime', 30);
        }

        return $next($request);
    }
}
