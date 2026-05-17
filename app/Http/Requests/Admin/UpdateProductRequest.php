<?php

namespace App\Http\Requests\Admin;

use Illuminate\Foundation\Http\FormRequest;

class UpdateProductRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        $rules = [
            'name' => 'required|string|max:255',
            'slug' => 'required|string|max:255|unique:products,slug,' . $this->product->id,
            'short_description' => 'required|string|max:255',
            'full_description' => 'required|string',
            'type' => 'required|string|max:255',
            'category' => 'nullable|string|max:255',
            'is_active' => 'boolean',
            'impact_metric_label' => 'nullable|string|max:255',
            'impact_metric_value_per_unit' => 'nullable|integer',

            'variants' => 'required|array|min:1',
            'variants.*.id' => 'nullable|exists:product_variants,id',
            'variants.*.label' => 'required|string|max:255',
            'variants.*.price' => 'required|numeric|min:0',
            'variants.*.stock_quantity' => 'required|integer|min:0',
            'variants.*.low_stock_threshold' => 'required|integer|min:0',

            'images' => 'nullable|array',
            'images.*.id' => 'nullable|exists:product_images,id',
            'images.*.url' => 'required_without:images.*.file|nullable|string',
            'images.*.file' => 'required_without:images.*.url|nullable|image|max:10240',
            'images.*.alt_text' => 'nullable|string|max:255',
            'images.*.sort_order' => 'nullable|integer',

            'faqs' => 'nullable|array',
            'faqs.*.id' => 'nullable|exists:product_faqs,id',
            'faqs.*.question' => 'required|string|max:255',
            'faqs.*.answer' => 'required|string',
            'faqs.*.sort_order' => 'nullable|integer',
        ];

        // Add dynamic SKU uniqueness rules for each variant
        if ($this->has('variants')) {
            foreach ($this->input('variants') as $index => $variant) {
                $id = $variant['id'] ?? '';
                $rules["variants.{$index}.sku"] = "required|string|max:255|unique:product_variants,sku,{$id}";
            }
        }

        return $rules;
    }
}
