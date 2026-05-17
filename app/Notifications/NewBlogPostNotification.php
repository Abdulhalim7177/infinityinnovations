<?php

namespace App\Notifications;

use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Notifications\Notification;

class NewBlogPostNotification extends Notification
{
    use Queueable;

    /**
     * Create a new notification instance.
     */
    protected $post;

    public function __construct($post)
    {
        $this->post = $post;
    }

    public function via($notifiable): array
    {
        return ['database'];
    }

    public function toArray($notifiable): array
    {
        return [
            'type' => 'new_blog_post',
            'post_id' => $this->post->id,
            'slug' => $this->post->slug,
            'title' => $this->post->title,
            'message' => 'New resource available: ' . $this->post->title,
        ];
    }}
