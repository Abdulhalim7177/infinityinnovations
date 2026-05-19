<?php

namespace Database\Seeders;

use App\Models\PaymentMethod;
use Illuminate\Database\Seeder;

class PaymentMethodSeeder extends Seeder
{
    public function run(): void
    {
        $methods = [
            [
                'name' => 'Paystack',
                'type' => 'gateway',
                'is_active' => false,
                'credentials' => [
                    'public_key' => '',
                    'secret_key' => '',
                ],
                'instructions' => null,
                'sort_order' => 1,
            ],
            [
                'name' => 'Flutterwave',
                'type' => 'gateway',
                'is_active' => false,
                'credentials' => [
                    'public_key' => '',
                    'secret_key' => '',
                    'encryption_key' => '',
                ],
                'instructions' => null,
                'sort_order' => 2,
            ],
            [
                'name' => 'Bank Transfer',
                'type' => 'manual',
                'is_active' => true,
                'credentials' => [
                    'bank_name' => 'First Bank of Nigeria',
                    'account_number' => '1234567890',
                    'account_name' => 'A.S. Rajah Infinity Innovations',
                ],
                'instructions' => 'Please transfer the exact order amount to the account details above and upload your payment receipt. Your order will be processed once payment is confirmed.',
                'sort_order' => 3,
            ],
        ];

        foreach ($methods as $method) {
            PaymentMethod::updateOrCreate(
                ['name' => $method['name']],
                $method
            );
        }
    }
}
