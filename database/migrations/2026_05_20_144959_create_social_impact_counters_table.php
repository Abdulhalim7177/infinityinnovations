<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('social_impact_counters', function (Blueprint $table) {
            $table->id();
            $table->string('label'); // e.g., "Pads Produced", "Plastic Diverted"
            $table->bigInteger('value'); // The counter value
            $table->string('icon')->nullable(); // Icon name (lucide icon)
            $table->string('suffix')->nullable(); // e.g., "kg", "girls", "communities"
            $table->integer('sort_order')->default(0);
            $table->boolean('is_visible')->default(true);
            $table->timestamps();

            $table->index('sort_order');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('social_impact_counters');
    }
};
