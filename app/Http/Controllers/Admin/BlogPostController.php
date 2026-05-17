<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\StoreBlogPostRequest;
use App\Http\Requests\Admin\UpdateBlogPostRequest;
use App\Models\BlogCategory;
use App\Models\BlogPost;
use App\Models\BlogTag;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;

class BlogPostController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('admin/blog/posts/index', [
            'posts' => BlogPost::with(['category', 'author'])->latest()->get(),
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('admin/blog/posts/create', [
            'categories' => BlogCategory::all(),
            'tags' => BlogTag::all(),
        ]);
    }

    public function store(StoreBlogPostRequest $request): RedirectResponse
    {
        DB::transaction(function () use ($request) {
            $post = Auth::guard('admin')->user()->blogPosts()->create($request->validated());

            if ($request->has('tags')) {
                $tagIds = [];
                foreach ($request->input('tags') as $tagName) {
                    $tag = BlogTag::firstOrCreate(
                        ['slug' => Str::slug($tagName)],
                        ['name' => $tagName]
                    );
                    $tagIds[] = $tag->id;
                }
                $post->tags()->sync($tagIds);
            }

            // Notify all registered users if published
            if ($post->status === 'published') {
                $users = \App\Models\User::all();
                \Illuminate\Support\Facades\Notification::send($users, new \App\Notifications\NewBlogPostNotification($post));
            }
        });

        return redirect()->route('admin.blog-posts.index')
            ->with('success', 'Post created successfully.');
    }

    public function edit(BlogPost $blogPost): Response
    {
        return Inertia::render('admin/blog/posts/edit', [
            'post' => $blogPost->load(['category', 'tags']),
            'categories' => BlogCategory::all(),
            'tags' => BlogTag::all(),
        ]);
    }

    public function update(UpdateBlogPostRequest $request, BlogPost $blogPost): RedirectResponse
    {
        DB::transaction(function () use ($request, $blogPost) {
            $blogPost->update($request->validated());

            if ($request->has('tags')) {
                $tagIds = [];
                foreach ($request->input('tags') as $tagName) {
                    $tag = BlogTag::firstOrCreate(
                        ['slug' => Str::slug($tagName)],
                        ['name' => $tagName]
                    );
                    $tagIds[] = $tag->id;
                }
                $blogPost->tags()->sync($tagIds);
            }
        });

        return redirect()->route('admin.blog-posts.index')
            ->with('success', 'Post updated successfully.');
    }

    public function destroy(BlogPost $blogPost): RedirectResponse
    {
        $blogPost->delete();

        return redirect()->route('admin.blog-posts.index')
            ->with('success', 'Post deleted successfully.');
    }
}
