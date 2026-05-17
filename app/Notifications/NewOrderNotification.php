<?php

namespace App\Notifications;

use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Notifications\Notification;

class NewOrderNotification extends Notification
{
    use Queueable;

    /**
     * Create a new notification instance.
     */
    protected $order;

    public function __construct($order)
    {
        $this->order = $order;
    }

    public function via($notifiable): array
    {
        return ['database'];
    }

    public function toArray($notifiable): array
    {
        return [
            'type' => 'new_order',
            'order_id' => $this->order->id,
            'reference' => $this->order->reference,
            'amount' => $this->order->total_amount,
            'customer_name' => $this->order->shipping_details['name'] ?? 'Guest',
            'message' => 'New order received: ' . $this->order->reference,
        ];
    }}
