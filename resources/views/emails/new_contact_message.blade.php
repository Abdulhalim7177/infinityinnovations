<x-mail::message>
# New Contact Message Received

**From:** {{ $contactMessage->name }}  
**Email:** {{ $contactMessage->email }}  
**Phone:** {{ $contactMessage->phone ?? 'Not provided' }}  
**Subject:** {{ $contactMessage->subject_label }}  

**Message:**
<x-mail::panel>
{{ $contactMessage->message }}
</x-mail::panel>

<x-mail::button :url="url('/admin/contact-messages/' . $contactMessage->id)" color="success">
View in Admin
</x-mail::button>

Please respond to this message within 24-48 hours.

Thanks,<br>
{{ config('app.name') }}
</x-mail::message>
