<?php

namespace App\Notifications;

use App\Models\Order;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Notifications\Notification;

class OrderStatusUpdatedNotification extends Notification implements ShouldQueue
{
    use Queueable;

    public function __construct(public Order $order, public string $oldStatus)
    {
    }

    public function via(object $notifiable): array
    {
        return ['mail'];
    }

    public function toMail(object $notifiable): MailMessage
    {
        $message = (new MailMessage)
            ->subject('Order Status Update - #' . $this->order->reference)
            ->greeting('Hello ' . ($this->order->shipping_details['name'] ?? 'Customer') . '!')
            ->line('Your order status has been updated.');

        if ($this->order->status === 'shipped') {
            $message->line('🎉 Great news! Your order has been shipped.')
                ->line('**Tracking Number:** ' . ($this->order->tracking_number ?? 'Will be provided soon'))
                ->line('**Courier:** ' . ($this->order->courier ?? 'Standard Delivery'));
        } elseif ($this->order->status === 'delivered') {
            $message->line('✅ Your order has been delivered!')
                ->line('We hope you love your products. Please consider leaving a review.');
        } elseif ($this->order->status === 'cancelled') {
            $message->line('Your order has been cancelled.')
                ->line('If you have any questions, please contact our support team.');
        } else {
            $message->line('**New Status:** ' . ucfirst($this->order->status));
        }

        $message->action('View Order Details', route('orders.show', $this->order->reference))
            ->line('Thank you for your business!');

        return $message;
    }
}
