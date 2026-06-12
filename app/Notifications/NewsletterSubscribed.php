<?php

namespace App\Notifications;

use App\Models\NewsletterSubscriber;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Notifications\Notification;

class NewsletterSubscribed extends Notification implements ShouldQueue
{
    use Queueable;

    public function __construct(
        public NewsletterSubscriber $subscriber
    ) {}

    public function via(object $notifiable): array
    {
        return ['mail'];
    }

    public function toMail(object $notifiable): MailMessage
    {
        $unsubscribeUrl = route('newsletter.unsubscribe', $this->subscriber->unsubscribe_token);

        return (new MailMessage)
            ->subject('Welcome to Infinity Innovations Newsletter!')
            ->markdown('emails.newsletter_welcome', [
                'subscriber' => $this->subscriber,
                'unsubscribeUrl' => $unsubscribeUrl,
            ]);
    }
}
