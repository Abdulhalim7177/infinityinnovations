<?php

namespace App\Notifications;

use App\Models\Order;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Notifications\Notification;

class NewManualPaymentOrderNotification extends Notification implements ShouldQueue
{
    use Queueable;

    public function __construct(public Order $order)
    {
    }

    public function via(object $notifiable): array
    {
        return ['mail', 'database'];
    }

    public function toMail(object $notifiable): MailMessage
    {
        return (new MailMessage)
            ->subject('New Manual Payment Order - #' . $this->order->reference)
            ->greeting('Hello Admin!')
            ->line('A new order has been placed with manual bank transfer payment.')
            ->line('**Order Number:** ' . $this->order->reference)
            ->line('**Customer:** ' . ($this->order->shipping_details['name'] ?? 'N/A'))
            ->line('**Email:** ' . ($this->order->shipping_details['email'] ?? 'N/A'))
            ->line('**Phone:** ' . ($this->order->shipping_details['phone'] ?? 'N/A'))
            ->line('**Order Total:** ₦' . number_format($this->order->total_amount, 2))
            ->line('**Payment Method:** ' . $this->order->payment_provider)
            ->line('**Payment Status:** Pending (Awaiting Confirmation)')
            ->line('')
            ->line('Please verify the payment and update the order status accordingly.')
            ->action('View Order in Admin Panel', url('/admin/orders/' . $this->order->id))
            ->line('Thank you!');
    }

    public function toArray(object $notifiable): array
    {
        return [
            'type' => 'new_manual_payment_order',
            'order_id' => $this->order->id,
            'reference' => $this->order->reference,
            'amount' => $this->order->total_amount,
            'customer_name' => $this->order->shipping_details['name'] ?? 'Guest',
            'payment_method' => $this->order->payment_provider,
            'message' => 'New manual payment order received: ' . $this->order->reference,
        ];
    }
}
