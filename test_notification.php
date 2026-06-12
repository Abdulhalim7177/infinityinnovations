<?php

require __DIR__.'/vendor/autoload.php';

$app = require_once __DIR__.'/bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

try {
    $sub = \App\Models\NewsletterSubscriber::first();
    if (!$sub) {
        $sub = \App\Models\NewsletterSubscriber::create(['email' => 'test@example.com']);
    }
    \Illuminate\Support\Facades\Notification::route('mail', 'abdulhalim7177@gmail.com')
        ->notify(new \App\Notifications\NewsletterSubscribed($sub));
    echo "SUCCESS\n"; 
} catch (\Exception $e) { 
    echo "ERROR: " . $e->getMessage() . "\n"; 
}
