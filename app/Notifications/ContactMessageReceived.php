<?php

namespace App\Notifications;

use App\Models\ContactMessage;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Notifications\Notification;

class ContactMessageReceived extends Notification implements ShouldQueue
{
    use Queueable;

    public function __construct(
        public ContactMessage $contactMessage
    ) {}

    public function via(object $notifiable): array
    {
        return ['mail'];
    }

    public function toMail(object $notifiable): MailMessage
    {
        return (new MailMessage)
            ->subject('We Received Your Message - A.S. Rajah Infinity Innovations')
            ->greeting('Hello ' . $this->contactMessage->name . '!')
            ->line('Thank you for contacting A.S. Rajah Infinity Innovations.')
            ->line('We have received your message regarding: **' . $this->contactMessage->subject_label . '**')
            ->line('Our team will review your message and get back to you within 24-48 hours.')
            ->line('**Your Message:**')
            ->line($this->contactMessage->message)
            ->line('If you have any urgent concerns, please call us at +234 809 446 0001 or email info@infinityinnovations.com.ng')
            ->salutation('Best regards, The Infinity Innovations Team');
    }
}
