<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\NewsletterSubscriber;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class NewsletterSubscriberController extends Controller
{
    /**
     * Display a listing of the subscribers.
     */
    public function index(Request $request): Response
    {
        $subscribers = NewsletterSubscriber::query()
            ->when($request->search, function ($query, $search) {
                $query->where('email', 'like', "%{$search}%")
                      ->orWhere('name', 'like', "%{$search}%");
            })
            ->orderBy('created_at', 'desc')
            ->paginate(20)
            ->withQueryString();

        return Inertia::render('admin/newsletter/index', [
            'subscribers' => $subscribers,
            'filters' => $request->only('search'),
        ]);
    }

    /**
     * Remove the specified subscriber from storage.
     */
    public function destroy(NewsletterSubscriber $subscriber)
    {
        $subscriber->delete();
        
        return redirect()->back()->with('success', 'Subscriber deleted successfully.');
    }
}
