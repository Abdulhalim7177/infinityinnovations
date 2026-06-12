<x-mail::message>
# Welcome to Infinity Innovations!

Hello {{ $subscriber->name ? $subscriber->name : 'there' }},

Thank you for subscribing to the A.S. Rajah Infinity Innovations newsletter! We are thrilled to have you in our community.

You will now receive updates about:
- **New product launches and innovations**
- **Health tips and menstrual hygiene education**
- **Sustainability initiatives and impact stories**
- **Exclusive offers and promotions**

We promise to only send you valuable content and never spam your inbox.

<x-mail::button :url="url('/')" color="primary">
Visit Our Website
</x-mail::button>

If you wish to unsubscribe at any time, click the link below:  
<a href="{{ $unsubscribeUrl }}" style="font-size: 12px; color: #718096;">Unsubscribe</a>

Best regards,<br>
The Infinity Innovations Team
</x-mail::message>
