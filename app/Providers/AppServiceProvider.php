<?php

namespace App\Providers;

use Carbon\CarbonImmutable;
use Illuminate\Support\Facades\Date;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\ServiceProvider;
use Illuminate\Validation\Rules\Password;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        //
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        $this->configureDefaults();

        // Store session ID before login attempt (before session regeneration)
        \Illuminate\Support\Facades\Event::listen(
            \Illuminate\Auth\Events\Attempting::class,
            function ($event) {
                $sessionId = request()->session()->getId();
                // Store in session data (will be migrated to new session)
                request()->session()->put('_old_session_id', $sessionId);
                \Illuminate\Support\Facades\Log::info("Stored old session ID before login: {$sessionId}");
            }
        );

        // Transfer cart after successful login
        \Illuminate\Support\Facades\Event::listen(
            \Illuminate\Auth\Events\Login::class,
            \App\Listeners\TransferGuestCartToUser::class
        );

        // Transfer cart after successful registration
        \Illuminate\Support\Facades\Event::listen(
            \Illuminate\Auth\Events\Registered::class,
            \App\Listeners\TransferGuestCartToUser::class
        );
    }

    /**
     * Configure default behaviors for production-ready applications.
     */
    protected function configureDefaults(): void
    {
        Date::use(CarbonImmutable::class);

        DB::prohibitDestructiveCommands(
            app()->isProduction(),
        );

        Password::defaults(fn (): ?Password => app()->isProduction()
            ? Password::min(12)
                ->mixedCase()
                ->letters()
                ->numbers()
                ->symbols()
                ->uncompromised()
            : null,
        );
    }
}
