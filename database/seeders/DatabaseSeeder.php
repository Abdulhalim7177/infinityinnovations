<?php

namespace Database\Seeders;

use App\Models\User;
// use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // User::factory(10)->create();

        User::factory()->create([
            'name' => 'Test User',
            'email' => 'test@example.com',
        ]);

        \App\Models\AdminUser::create([
            'name' => 'Infinity Innovations',
            'email' => 'info@infinityinnovations.com.ng',
            'password' => \Illuminate\Support\Facades\Hash::make('admin123'),
            'role' => 'super_admin',
        ]);

        $this->call([
            ProductSeeder::class,
            TeamMemberSeeder::class,
            BlogSeeder::class,
            PaymentMethodSeeder::class,
            SocialImpactCounterSeeder::class,
        ]);
    }
}
