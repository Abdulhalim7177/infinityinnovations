<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\StoreProductRequest;
use App\Http\Requests\Admin\UpdateProductRequest;
use App\Models\Product;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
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
        $types = Product::distinct()->pluck('type')->toArray();

        return Inertia::render('admin/products/create', [
            'types' => $types,
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(StoreProductRequest $request): RedirectResponse
    {
        try {
            DB::beginTransaction();
            
            $product = Product::create($request->validated());

            if ($request->has('variants')) {
                foreach ($request->input('variants') as $variant) {
                    $product->variants()->create($variant);
                }
            }

            if ($request->has('images')) {
                foreach ($request->input('images') as $imageData) {
                    if (isset($imageData['file'])) {
                        $path = $imageData['file']->store('products', 'public');
                        $imageData['url'] = '/storage/' . $path;
                    }
                    
                    if (!empty($imageData['url'])) {
                        $product->images()->create([
                            'url' => $imageData['url'],
                            'alt_text' => $imageData['alt_text'] ?? null,
                            'sort_order' => $imageData['sort_order'] ?? 0,
                        ]);
                    }
                }
            }

            if ($request->has('faqs')) {
                foreach ($request->input('faqs') as $faq) {
                    if (!empty($faq['question']) && !empty($faq['answer'])) {
                        $product->faqs()->create($faq);
                    }
                }
            }

            DB::commit();

            return redirect()->route('admin.products.index')
                ->with('success', 'Product created successfully.');
        } catch (\Exception $e) {
            DB::rollBack();
            return back()->withErrors(['error' => 'Failed to create product: ' . $e->getMessage()])->withInput();
        }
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
        $types = Product::distinct()->pluck('type')->toArray();

        return Inertia::render('admin/products/edit', [
            'product' => $product,
            'types' => $types,
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(UpdateProductRequest $request, Product $product): RedirectResponse
    {
        try {
            DB::beginTransaction();
            
            $product->update($request->validated());

            // Handle variants
            if ($request->has('variants')) {
                $variantIds = collect($request->input('variants'))->pluck('id')->filter()->toArray();
                $product->variants()->whereNotIn('id', $variantIds)->delete();

                foreach ($request->input('variants') as $variantData) {
                    if (isset($variantData['id'])) {
                        $product->variants()->where('id', $variantData['id'])->update(collect($variantData)->except('id')->toArray());
                    } else {
                        $product->variants()->create($variantData);
                    }
                }
            }

            // Handle images
            if ($request->has('images')) {
                $imageIds = collect($request->input('images'))->pluck('id')->filter()->toArray();
                $imagesToDelete = $product->images()->whereNotIn('id', $imageIds)->get();
                
                foreach ($imagesToDelete as $image) {
                    if (str_starts_with($image->url, '/storage/')) {
                        Storage::disk('public')->delete(str_replace('/storage/', '', $image->url));
                    }
                    $image->delete();
                }

                foreach ($request->input('images') as $imageData) {
                    if (isset($imageData['file'])) {
                        $path = $imageData['file']->store('products', 'public');
                        $imageData['url'] = '/storage/' . $path;
                    }

                    if (isset($imageData['id'])) {
                        $product->images()->where('id', $imageData['id'])->update(collect($imageData)->except(['id', 'file', 'preview'])->toArray());
                    } elseif (!empty($imageData['url'])) {
                        $product->images()->create([
                            'url' => $imageData['url'],
                            'alt_text' => $imageData['alt_text'] ?? null,
                            'sort_order' => $imageData['sort_order'] ?? 0,
                        ]);
                    }
                }
            }

            // Handle FAQs
            if ($request->has('faqs')) {
                $faqIds = collect($request->input('faqs'))->pluck('id')->filter()->toArray();
                $product->faqs()->whereNotIn('id', $faqIds)->delete();

                foreach ($request->input('faqs') as $faqData) {
                    if (isset($faqData['id'])) {
                        $product->faqs()->where('id', $faqData['id'])->update(collect($faqData)->except('id')->toArray());
                    } elseif (!empty($faqData['question'])) {
                        $product->faqs()->create($faqData);
                    }
                }
            }

            DB::commit();

            return redirect()->route('admin.products.index')
                ->with('success', 'Product updated successfully.');
        } catch (\Exception $e) {
            DB::rollBack();
            return back()->withErrors(['error' => 'Failed to update product: ' . $e->getMessage()])->withInput();
        }
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Product $product): RedirectResponse
    {
        foreach ($product->images as $image) {
            if (str_starts_with($image->url, '/storage/')) {
                Storage::disk('public')->delete(str_replace('/storage/', '', $image->url));
            }
        }

        $product->delete();

        return redirect()->route('admin.products.index')
            ->with('success', 'Product deleted successfully.');
    }
}
