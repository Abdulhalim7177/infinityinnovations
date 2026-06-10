<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\TeamMember;

class TeamMemberSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        TeamMember::truncate();

        TeamMember::create([
            'name' => 'Amina Suleiman Rajah',
            'role_title' => 'Founder/CEO',
            'bio' => 'Amina is a nurse, midwife, nurse educator and health innovator. Her healthcare background ensures that the company\'s products respond to real women\'s health and hygiene needs.',
            'sort_order' => 1
        ]);

        TeamMember::create([
            'name' => 'Aisha Umar',
            'role_title' => 'Co-Founder and Marketing Director',
            'bio' => 'Aisha holds an MBA and supports business strategy, marketing and market development.',
            'sort_order' => 2
        ]);

        TeamMember::create([
            'name' => 'Bahijja Muhammad',
            'role_title' => 'Computer Scientist',
            'bio' => 'Bahijja supports digital operations and technology-enabled business processes.',
            'sort_order' => 3
        ]);

        TeamMember::create([
            'name' => 'Binta Abdulkadir',
            'role_title' => 'Product Development Officer',
            'bio' => 'Binta is a textile designer and fabric engineer who supports product design, material selection and quality improvement.',
            'sort_order' => 4
        ]);

        TeamMember::create([
            'name' => 'Umar Suleiman',
            'role_title' => 'Chief Operations Officer',
            'bio' => 'Umar oversees operational systems, production coordination and scale-up readiness.',
            'sort_order' => 5
        ]);
    }
}
