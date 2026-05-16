<?php

namespace Database\Seeders;

use App\Models\AdminUser;
use App\Models\BlogCategory;
use App\Models\BlogPost;
use App\Models\BlogTag;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class BlogSeeder extends Seeder
{
    public function run(): void
    {
        $admin = AdminUser::first();
        
        // Categories
        $categories = [
            ['name' => 'Health & Wellness', 'slug' => 'health-wellness'],
            ['name' => 'Sustainability', 'slug' => 'sustainability'],
            ['name' => 'Community Stories', 'slug' => 'community'],
            ['name' => 'Innovation', 'slug' => 'innovation'],
        ];

        foreach ($categories as $cat) {
            BlogCategory::create($cat);
        }

        $healthCat = BlogCategory::where('slug', 'health-wellness')->first();
        $ecoCat = BlogCategory::where('slug', 'sustainability')->first();

        // Tags
        $tags = ['Menstrual Health', 'Pain Management', 'Eco-Friendly', 'Africa', 'Innovation'];
        foreach ($tags as $tagName) {
            BlogTag::create(['name' => $tagName, 'slug' => Str::slug($tagName)]);
        }

        // Posts
        $posts = [
            [
                'title' => 'Understanding the Science of Pain Relief',
                'slug' => 'understanding-pain-relief-science',
                'excerpt' => 'How small handheld devices are changing the way we handle injections and cannulations.',
                'body' => "Pain is more than just a physical sensation; it's a neurological signal that can be managed and even blocked. At Infinity Innovations, we've focused our research on the 'Gate Control Theory' of pain management. This theory suggests that the spinal cord contains a neurological 'gate' that either blocks pain signals or allows them to continue to the brain.

By applying simultaneous cold and vibration to the skin, we can flood the sensory pathways with non-painful signals. This effectively 'closes the gate' to the sharper, slower signals of a needle prick. Our No Pain Pal device is built on this very foundation, providing a drug-free, instant solution for clinical procedures.

In this article, we explore how this technology works and why it's becoming a standard of care in pediatric clinics across the continent.",
                'status' => 'published',
                'published_at' => now(),
                'featured_image' => '/images/no-pain-pal/product-1.jpeg',
                'blog_category_id' => $healthCat->id,
            ],
            [
                'title' => 'The Environmental Impact of Disposable Menstrual Products',
                'slug' => 'environmental-impact-disposable-pads',
                'excerpt' => 'Why switching to reusable alternatives like upcycled banana fiber pads is critical for our planet.',
                'body' => "Every year, billions of disposable sanitary pads and tampons end up in landfills or, worse, in our oceans and drainage systems. Most commercial pads are up to 90% plastic, taking hundreds of years to decompose. In Africa, where waste management systems are often overwhelmed, this creates a significant environmental crisis.

At Infinity Innovations, we saw an opportunity to turn two problems into one solution. By upcycling agricultural waste—specifically banana fibers—and post-consumer plastic, we've created the Infinity Reusable Pad. These pads aren't just a response to period poverty; they are a direct challenge to the linear 'take-make-waste' model of the hygiene industry.

Each reusable pad replaces approximately 200 disposable ones over its lifespan. This means less plastic in our soil, less waste in our water, and a healthier planet for the next generation.",
                'status' => 'published',
                'published_at' => now()->subDays(2),
                'featured_image' => '/images/infinity-pads/product-3.jpeg',
                'blog_category_id' => $ecoCat->id,
            ],
        ];

        foreach ($posts as $postData) {
            $post = $admin->blogPosts()->create($postData);
            $post->tags()->attach(BlogTag::inRandomOrder()->take(2)->pluck('id'));
        }
    }
}
