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
        Schema::create('subscriptions', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->onDelete('cascade');
            $table->foreignId('product_variant_id')->constrained()->onDelete('cascade');
            $table->foreignId('payment_method_id')->constrained()->onDelete('restrict');
            $table->string('subscription_code')->unique()->nullable(); // Gateway subscription ID
            $table->integer('quantity')->default(1);
            $table->decimal('price', 10, 2); // Price at time of subscription
            $table->integer('interval_months')->default(1); // 1, 3, 6, 12
            $table->enum('status', ['active', 'paused', 'cancelled', 'expired'])->default('active');
            $table->date('next_billing_date');
            $table->date('last_billing_date')->nullable();
            $table->integer('billing_cycle_count')->default(0); // How many times billed
            $table->text('notes')->nullable();
            $table->timestamp('paused_at')->nullable();
            $table->timestamp('cancelled_at')->nullable();
            $table->timestamps();

            $table->index(['user_id', 'status']);
            $table->index('next_billing_date');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('subscriptions');
    }
};
