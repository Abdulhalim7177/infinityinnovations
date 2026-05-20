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
            ->greeting('Hello' . ($this->subscriber->name ? ' ' . $this->subscriber->name : '') . '!')
            ->line('Thank you for subscribing to the A.S. Rajah Infinity Innovations newsletter!')
            ->line('You will now receive updates about:')
            ->line('• New product launches and innovations')
            ->line('• Health tips and menstrual hygiene education')
            ->line('• Sustainability initiatives and impact stories')
            ->line('• Exclusive offers and promotions')
            ->line('We promise to only send you valuable content and never spam your inbox.')
            ->action('Visit Our Website', url('/'))
            ->line('If you wish to unsubscribe at any time, click the link below:')
            ->line('[Unsubscribe](' . $unsubscribeUrl . ')')
            ->salutation('Best regards, The Infinity Innovations Team');
    }
}
