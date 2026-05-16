<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\BlogComment;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class BlogCommentController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('admin/blog/comments/index', [
            'comments' => BlogComment::with(['post', 'user'])->latest()->get(),
        ]);
    }

    public function approve(BlogComment $blogComment): RedirectResponse
    {
        $blogComment->update(['status' => 'approved']);

        return back()->with('success', 'Comment approved.');
    }

    public function reject(BlogComment $blogComment): RedirectResponse
    {
        $blogComment->update(['status' => 'rejected']);

        return back()->with('success', 'Comment rejected.');
    }

    public function destroy(BlogComment $blogComment): RedirectResponse
    {
        $blogComment->delete();

        return back()->with('success', 'Comment deleted.');
    }
}
