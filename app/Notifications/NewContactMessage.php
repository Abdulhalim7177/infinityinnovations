<?php

namespace App\Notifications;

use App\Models\ContactMessage;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Notifications\Notification;

class NewContactMessage extends Notification implements ShouldQueue
{
    use Queueable;

    public function __construct(
        public ContactMessage $contactMessage
    ) {}

    public function via(object $notifiable): array
    {
        return ['mail', 'database'];
    }

    public function toMail(object $notifiable): MailMessage
    {
        return (new MailMessage)
            ->subject('New Contact Message: ' . $this->contactMessage->subject_label)
            ->greeting('New Contact Message Received')
            ->line('**From:** ' . $this->contactMessage->name)
            ->line('**Email:** ' . $this->contactMessage->email)
            ->line('**Phone:** ' . ($this->contactMessage->phone ?? 'Not provided'))
            ->line('**Subject:** ' . $this->contactMessage->subject_label)
            ->line('**Message:**')
            ->line($this->contactMessage->message)
            ->action('View in Admin', url('/admin/contact-messages/' . $this->contactMessage->id))
            ->line('Please respond to this message within 24-48 hours.');
    }

    public function toArray(object $notifiable): array
    {
        return [
            'contact_message_id' => $this->contactMessage->id,
            'name' => $this->contactMessage->name,
            'email' => $this->contactMessage->email,
            'subject' => $this->contactMessage->subject_label,
            'message' => substr($this->contactMessage->message, 0, 100) . '...',
        ];
    }
}
