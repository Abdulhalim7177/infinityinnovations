<?php

namespace App\Http\Controllers;

use App\Models\ContactMessage;
use App\Notifications\ContactMessageReceived;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Notification;
use Inertia\Inertia;
use Inertia\Response;

class ContactController extends Controller
{
    /**
     * Display the contact page
     */
    public function index(): Response
    {
        return Inertia::render('contact/index');
    }

    /**
     * Store a new contact message
     */
    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|email|max:255',
            'phone' => 'nullable|string|max:20',
            'subject' => 'required|in:general_enquiry,order_support,partnership,press,wholesale,other',
            'message' => 'required|string|max:5000',
        ]);

        $contactMessage = ContactMessage::create($validated);

        // Send auto-reply to customer
        try {
            Notification::route('mail', $contactMessage->email)
                ->notify(new ContactMessageReceived($contactMessage));
        } catch (\Exception $e) {
            \Log::error('Failed to send contact auto-reply: ' . $e->getMessage());
        }

        // Notify admins
        try {
            $admins = \App\Models\AdminUser::where('role', 'super_admin')
                ->orWhere('role', 'sales_manager')
                ->get();
            
            Notification::send($admins, new \App\Notifications\NewContactMessage($contactMessage));
        } catch (\Exception $e) {
            \Log::error('Failed to notify admins of contact message: ' . $e->getMessage());
        }

        return redirect()->back()->with('success', 'Thank you for contacting us! We will get back to you soon.');
    }
}
