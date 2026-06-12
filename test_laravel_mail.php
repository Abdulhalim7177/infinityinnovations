<?php

require __DIR__.'/vendor/autoload.php';

$app = require_once __DIR__.'/bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

try {
    \Illuminate\Support\Facades\Mail::raw('Testing Laravel Mail facade', function($m) { 
        $m->to('abdulhalim7177@gmail.com')->subject('Laravel Mail Test'); 
    }); 
    echo "SUCCESS\n"; 
} catch (\Exception $e) { 
    echo "ERROR: " . $e->getMessage() . "\n"; 
}
