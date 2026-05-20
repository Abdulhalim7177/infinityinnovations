<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Artisan;
use Illuminate\Support\Facades\Log;

class SystemController extends Controller
{
    /**
     * Run an artisan command via the web interface
     */
    public function runCommand(Request $request)
    {
        $command = $request->input('command');
        
        $allowedCommands = [
            'migrate' => 'migrate --force',
            'storage-link' => 'storage:link',
            'config-clear' => 'config:clear',
            'cache-clear' => 'cache:clear',
            'route-clear' => 'route:clear',
            'view-clear' => 'view:clear',
        ];

        if (!isset($allowedCommands[$command])) {
            return back()->with('error', 'Unauthorized or unknown command.');
        }

        try {
            // Check for storage:link specifically for shared hosting
            if ($command === 'storage-link' && is_link(public_path('storage'))) {
                 return back()->with('success', 'Storage link already exists.');
            }

            Artisan::call($allowedCommands[$command]);
            $output = Artisan::output();
            
            Log::info("Admin ran system command: $command", ['output' => $output]);
            
            return back()->with('success', "Command '$command' executed successfully: " . $output);
        } catch (\Exception $e) {
            Log::error("Error running system command: $command", ['error' => $e->getMessage()]);
            return back()->with('error', 'Error: ' . $e->getMessage());
        }
    }
}
