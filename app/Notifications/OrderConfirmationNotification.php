<?php

namespace App\Notifications;

use App\Models\Order;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Notifications\Notification;

class OrderConfirmationNotification extends Notification implements ShouldQueue
{
    use Queueable;

    public function __construct(public Order $order)
    {
    }

    public function via(object $notifiable): array
    {
        return ['mail'];
    }

    public function toMail(object $notifiable): MailMessage
    {
        return (new MailMessage)
            ->subject('Order Confirmation - #' . $this->order->reference)
            ->greeting('Hello ' . ($this->order->shipping_details['name'] ?? 'Customer') . '!')
            ->line('Thank you for your order. We have received your order and will process it shortly.')
            ->line('**Order Number:** ' . $this->order->reference)
            ->line('**Order Total:** ₦' . number_format($this->order->total_amount, 2))
            ->line('**Payment Status:** ' . ucfirst($this->order->payment_status))
            ->action('View Order Details', route('orders.show', $this->order->reference))
            ->line('We will send you another email when your order ships.')
            ->line('Thank you for supporting sustainable health solutions!');
    }
}
