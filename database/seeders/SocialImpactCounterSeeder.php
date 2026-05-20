<?php

namespace Database\Seeders;

use App\Models\SocialImpactCounter;
use Illuminate\Database\Seeder;

class SocialImpactCounterSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $counters = [
            [
                'label' => 'Pads Produced',
                'value' => 50000,
                'icon' => 'package',
                'suffix' => 'pads',
                'sort_order' => 1,
                'is_visible' => true,
            ],
            [
                'label' => 'Plastic Diverted',
                'value' => 25000,
                'icon' => 'recycle',
                'suffix' => 'kg',
                'sort_order' => 2,
                'is_visible' => true,
            ],
            [
                'label' => 'Girls Supported',
                'value' => 10000,
                'icon' => 'users',
                'suffix' => 'girls',
                'sort_order' => 3,
                'is_visible' => true,
            ],
            [
                'label' => 'Communities Reached',
                'value' => 150,
                'icon' => 'map-pin',
                'suffix' => 'communities',
                'sort_order' => 4,
                'is_visible' => true,
            ],
        ];

        foreach ($counters as $counter) {
            SocialImpactCounter::updateOrCreate(
                ['label' => $counter['label']],
                $counter
            );
        }
    }
}
