<?php

require __DIR__.'/vendor/autoload.php';

$app = require_once __DIR__.'/bootstrap/app.php';
$app->make('Illuminate\Contracts\Console\Kernel')->bootstrap();

echo "=== TESTING EMAIL FUNCTIONALITY ===\n\n";

// TEST: Send Newsletter Welcome Email
echo "TEST: Newsletter Welcome Email\n";
echo "--------------------------------\n";
try {
    $subscriber = App\Models\NewsletterSubscriber::where('email', 'test@example.com')->first();
    
    if ($subscriber) {
        echo "✓ Found subscriber: {$subscriber->email}\n";
        
        // Send notification
        Illuminate\Support\Facades\Notification::route('mail', $subscriber->email)
            ->notify(new App\Notifications\NewsletterSubscribed($subscriber));
        
        echo "✓ Newsletter welcome email queued successfully\n";
        echo "  Check your email at: {$subscriber->email}\n";
    } else {
        echo "✗ No subscriber found\n";
    }
} catch (\Exception $e) {
    echo "✗ Error: {$e->getMessage()}\n";
}
echo "\n";

// TEST: Send Contact Auto-Reply
echo "TEST: Contact Message Auto-Reply\n";
echo "--------------------------------\n";
try {
    $contact = App\Models\ContactMessage::first();
    
    if ($contact) {
        echo "✓ Found contact message: #{$contact->id}\n";
        
        // Send notification
        Illuminate\Support\Facades\Notification::route('mail', $contact->email)
            ->notify(new App\Notifications\ContactMessageReceived($contact));
        
        echo "✓ Contact auto-reply email queued successfully\n";
        echo "  Check your email at: {$contact->email}\n";
    } else {
        echo "✗ No contact message found\n";
    }
} catch (\Exception $e) {
    echo "✗ Error: {$e->getMessage()}\n";
}
echo "\n";

// TEST: Queue Status
echo "TEST: Queue Status\n";
echo "--------------------------------\n";
try {
    $queuedJobs = DB::table('jobs')->count();
    echo "✓ Queued jobs: {$queuedJobs}\n";
    
    if ($queuedJobs > 0) {
        echo "\nTo process the queue, run:\n";
        echo "  php artisan queue:work\n";
    }
} catch (\Exception $e) {
    echo "✗ Error: {$e->getMessage()}\n";
}
echo "\n";

echo "=== EMAIL TEST COMPLETED ===\n";
echo "\nNOTE: Emails are queued. Run 'php artisan queue:work' to process them.\n";
