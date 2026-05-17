<?php

namespace App\Http\Controllers;

use App\Models\Product;
use Inertia\Inertia;
use Inertia\Response;

class ProductController extends Controller
{
    public function show(string $slug): Response
    {
        $product = Product::with(['variants', 'images', 'faqs'])
            ->where('slug', $slug)
            ->where('is_active', true)
            ->firstOrFail();

        // Map to specific views if needed, or use a generic one
        $view = 'products/show';
        
        if ($product->type === 'no_pain_pal') {
            $view = 'products/no-pain-pal';
        } elseif ($product->type === 'infinity_pad') {
            $view = 'products/infinity-pads';
        }

        return Inertia::render($view, [
            'product' => $product,
        ]);
    }
}
