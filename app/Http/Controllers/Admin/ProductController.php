<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\StoreProductRequest;
use App\Http\Requests\Admin\UpdateProductRequest;
use App\Models\Product;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Inertia\Response;

class ProductController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(): Response
    {
        $products = Product::with(['variants', 'images'])->latest()->get();

        return Inertia::render('admin/products/index', [
            'products' => $products,
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create(): Response
    {
        return Inertia::render('admin/products/create');
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(StoreProductRequest $request): RedirectResponse
    {
        DB::transaction(function () use ($request) {
            $product = Product::create($request->validated());

            if ($request->has('variants')) {
                $product->variants()->createMany($request->input('variants'));
            }

            if ($request->has('images')) {
                $product->images()->createMany($request->input('images'));
            }

            if ($request->has('faqs')) {
                $product->faqs()->createMany($request->input('faqs'));
            }
        });

        return redirect()->route('admin.products.index')
            ->with('success', 'Product created successfully.');
    }

    /**
     * Display the specified resource.
     */
    public function show(Product $product): Response
    {
        $product->load(['variants', 'images', 'faqs']);

        return Inertia::render('admin/products/show', [
            'product' => $product,
        ]);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Product $product): Response
    {
        $product->load(['variants', 'images', 'faqs']);

        return Inertia::render('admin/products/edit', [
            'product' => $product,
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(UpdateProductRequest $request, Product $product): RedirectResponse
    {
        DB::transaction(function () use ($request, $product) {
            $product->update($request->validated());

            // Handle variants
            if ($request->has('variants')) {
                $variantIds = collect($request->input('variants'))->pluck('id')->filter()->toArray();
                $product->variants()->whereNotIn('id', $variantIds)->delete();

                foreach ($request->input('variants') as $variantData) {
                    if (isset($variantData['id'])) {
                        $product->variants()->where('id', $variantData['id'])->update($variantData);
                    } else {
                        $product->variants()->create($variantData);
                    }
                }
            }

            // Handle images
            if ($request->has('images')) {
                $imageIds = collect($request->input('images'))->pluck('id')->filter()->toArray();
                $product->images()->whereNotIn('id', $imageIds)->delete();

                foreach ($request->input('images') as $imageData) {
                    if (isset($imageData['id'])) {
                        $product->images()->where('id', $imageData['id'])->update($imageData);
                    } else {
                        $product->images()->create($imageData);
                    }
                }
            }

            // Handle FAQs
            if ($request->has('faqs')) {
                $faqIds = collect($request->input('faqs'))->pluck('id')->filter()->toArray();
                $product->faqs()->whereNotIn('id', $faqIds)->delete();

                foreach ($request->input('faqs') as $faqData) {
                    if (isset($faqData['id'])) {
                        $product->faqs()->where('id', $faqData['id'])->update($faqData);
                    } else {
                        $product->faqs()->create($faqData);
                    }
                }
            }
        });

        return redirect()->route('admin.products.index')
            ->with('success', 'Product updated successfully.');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Product $product): RedirectResponse
    {
        $product->delete();

        return redirect()->route('admin.products.index')
            ->with('success', 'Product deleted successfully.');
    }
}
