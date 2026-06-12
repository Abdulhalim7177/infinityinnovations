<x-mail::message>
# We Received Your Message

Hello {{ $contactMessage->name }},

Thank you for contacting A.S. Rajah Infinity Innovations.

We have received your message regarding: **{{ $contactMessage->subject_label }}**

Our team will review your message and get back to you within 24-48 hours.

**Your Message:**
<x-mail::panel>
{{ $contactMessage->message }}
</x-mail::panel>

If you have any urgent concerns, please call us at +234 809 446 0001 or email info@infinityinnovations.com.ng

<x-mail::button :url="url('/')" color="primary">
Back to Our Website
</x-mail::button>

Best regards,<br>
The Infinity Innovations Team
</x-mail::message>
