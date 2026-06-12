<?php

try {
    \Illuminate\Support\Facades\Mail::raw('test', function($m) { 
        $m->to('abdulhalim7177@gmail.com')->subject('Tinker test'); 
    }); 
    echo "SUCCESS\n"; 
} catch (\Exception $e) { 
    echo "ERROR: " . $e->getMessage() . "\n"; 
}
