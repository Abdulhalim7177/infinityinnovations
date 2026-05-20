<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class ContactMessage extends Model
{
    use HasFactory;

    protected $fillable = [
        'name',
        'email',
        'phone',
        'subject',
        'message',
        'status',
        'admin_reply',
        'replied_by',
        'replied_at',
    ];

    protected $casts = [
        'replied_at' => 'datetime',
    ];

    public function repliedBy(): BelongsTo
    {
        return $this->belongsTo(AdminUser::class, 'replied_by');
    }

    public function scopeUnread($query)
    {
        return $query->where('status', 'unread');
    }

    public function scopeRead($query)
    {
        return $query->where('status', 'read');
    }

    public function scopeReplied($query)
    {
        return $query->where('status', 'replied');
    }

    public function markAsRead(): bool
    {
        if ($this->status === 'unread') {
            return $this->update(['status' => 'read']);
        }

        return false;
    }

    public function getSubjectLabelAttribute(): string
    {
        return match ($this->subject) {
            'general_enquiry' => 'General Enquiry',
            'order_support' => 'Order Support',
            'partnership' => 'Partnership',
            'press' => 'Press',
            'wholesale' => 'Wholesale',
            'other' => 'Other',
            default => 'Unknown',
        };
    }
}
