<?php

namespace Database\Seeders;

use App\Models\Product;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class ProductSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // 1. No Pain Pal
        $noPainPal = Product::create([
            'name' => 'No Pain Pal',
            'slug' => 'no-pain-pal',
            'short_description' => 'A small, handheld medical device that takes away the pain of injections and cannulation.',
            'full_description' => "No Pain Pal is a handheld medical device designed to eliminate the pain associated with injections and cannulations. Using the 'Gate Control' theory of pain management, it provides three simultaneous sensations—cold, vibration, and light pressure—applied to the skin just before the needle is inserted. This floods the pain receptors and distracts the brain, making the needle prick barely noticeable. It is ideal for children, adults with needle phobia, and medical professionals looking to provide a calmer clinical experience.",
            'type' => 'no_pain_pal',
            'category' => 'Medical Device',
            'is_active' => true,
            'impact_metric_label' => 'Patients Helped',
            'impact_metric_value_per_unit' => 1,
        ]);

        $noPainPal->variants()->createMany([
            ['label' => 'Device Only', 'sku' => 'NPP-DEV', 'price' => 25000, 'stock_quantity' => 100, 'low_stock_threshold' => 10],
            ['label' => 'Device + Carrying Pouch', 'sku' => 'NPP-POUCH', 'price' => 30000, 'stock_quantity' => 50, 'low_stock_threshold' => 5],
            ['label' => 'Clinic Pack (5 units)', 'sku' => 'NPP-CLINIC', 'price' => 110000, 'stock_quantity' => 20, 'low_stock_threshold' => 2],
            ['label' => 'Hospital Bundle (20 units)', 'sku' => 'NPP-HOSP', 'price' => 400000, 'stock_quantity' => 10, 'low_stock_threshold' => 1],
        ]);

        $noPainPal->images()->createMany([
            ['url' => '/images/no-pain-pal/hero.png', 'alt_text' => 'No Pain Pal Hero', 'sort_order' => 1],
            ['url' => '/images/no-pain-pal/product-1.jpeg', 'alt_text' => 'No Pain Pal in use', 'sort_order' => 2],
            ['url' => '/images/no-pain-pal/product-2.jpeg', 'alt_text' => 'No Pain Pal Gallery', 'sort_order' => 3],
        ]);

        $noPainPal->faqs()->createMany([
            ['question' => 'Is it safe for children?', 'answer' => 'Yes, No Pain Pal is completely drug-free and safe for children of all ages.', 'sort_order' => 1],
            ['question' => 'How long does it take to work?', 'answer' => 'It works instantly. Unlike numbing creams which take 30-60 minutes, you can use No Pain Pal immediately.', 'sort_order' => 2],
            ['question' => 'Can it be reused?', 'answer' => 'Yes, the device is reusable for thousands of procedures. Just clean it according to the instructions provided.', 'sort_order' => 3],
        ]);

        // 2. Infinity Reusable Pad
        $infinityPad = Product::create([
            'name' => 'Infinity Reusable Menstrual Pad',
            'slug' => 'infinity-pad',
            'short_description' => 'A high-quality, washable, reusable menstrual pad made from upcycled banana fibers and plastic waste.',
            'full_description' => 'The Infinity Reusable Menstrual Pad is a sustainable health solution designed to address menstrual poverty while promoting environmental conservation. Made from a combination of upcycled banana fibers, plastic waste, and fabric scraps, these pads are highly absorbent, breathable, and designed to last for up to 2 years with proper care. By switching to Infinity Pads, you eliminate the recurring cost of disposable pads and significantly reduce sanitary waste in landfills.',
            'type' => 'infinity_pad',
            'category' => 'Menstrual Health',
            'is_active' => true,
            'impact_metric_label' => 'Plastic Waste Diverted (kg)',
            'impact_metric_value_per_unit' => 2,
        ]);

        $infinityPad->variants()->createMany([
            ['label' => 'Single Pad (Regular)', 'sku' => 'IP-REG-1', 'price' => 1500, 'stock_quantity' => 500, 'low_stock_threshold' => 50],
            ['label' => 'Single Pad (Heavy Flow)', 'sku' => 'IP-HVY-1', 'price' => 1800, 'stock_quantity' => 300, 'low_stock_threshold' => 30],
            ['label' => 'Single Pad (Teen)', 'sku' => 'IP-TEEN-1', 'price' => 1200, 'stock_quantity' => 200, 'low_stock_threshold' => 20],
            ['label' => 'Starter Kit (3 pads)', 'sku' => 'IP-KIT-3', 'price' => 4000, 'stock_quantity' => 100, 'low_stock_threshold' => 10],
            ['label' => 'Full Cycle Kit (7 pads)', 'sku' => 'IP-KIT-7', 'price' => 9000, 'stock_quantity' => 50, 'low_stock_threshold' => 5],
        ]);

        $infinityPad->images()->createMany([
            ['url' => '/images/infinity-pads/hero.jpeg', 'alt_text' => 'Infinity Pads Hero', 'sort_order' => 1],
            ['url' => '/images/infinity-pads/product-1.jpeg', 'alt_text' => 'Infinity Pad Texture', 'sort_order' => 2],
            ['url' => '/images/infinity-pads/product-2.jpeg', 'alt_text' => 'Infinity Pad Set', 'sort_order' => 3],
            ['url' => '/images/infinity-pads/product-3.jpeg', 'alt_text' => 'Infinity Pad Packaging', 'sort_order' => 4],
        ]);

        $infinityPad->faqs()->createMany([
            ['question' => 'How do I wash the pads?', 'answer' => 'Rinse in cold water until the water runs clear, then hand wash or machine wash with mild soap. Air dry in the sun for natural sanitization.', 'sort_order' => 1],
            ['question' => 'How long do they last?', 'answer' => 'With proper care, Infinity Pads can last for up to 2 years, saving you money and protecting the environment.', 'sort_order' => 2],
            ['question' => 'Are they comfortable?', 'answer' => 'Yes, they are made from soft fabric scraps and breathable banana fibers, making them much more comfortable and less irritating than plastic disposable pads.', 'sort_order' => 3],
        ]);
    }
}
