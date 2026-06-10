<?php

namespace App\Http\Controllers;

use App\Models\Product;
use App\Models\BlogPost;
use Illuminate\Http\Request;

class SitemapController extends Controller
{
    public function index()
    {
        $products = Product::where('status', 'active')->get();
        $posts = BlogPost::where('status', 'published')->get();

        return response()->view('sitemap', [
            'products' => $products,
            'posts' => $posts,
        ])->header('Content-Type', 'text/xml');
    }
}
