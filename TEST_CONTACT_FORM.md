# Contact Form Email Fix - Testing Guide

## Issues Found and Fixed

### 1. Mail Driver Configuration
**Problem:** The mail driver was set to 'log' instead of 'smtp', so emails were being logged to files instead of being sent.

**Fixed:**
- Changed `config/mail.php` default mailer from 'log' to 'smtp'
- Verified `.env` has correct SMTP settings

### 2. Failed Queue Jobs
**Problem:** Multiple notification jobs failed in the queue due to mail configuration issues.

**Fixed:**
- Flushed all failed queue jobs
- Cleared configuration and cache

### 3. SMTP Authentication
**Warning:** The current SMTP password in `.env` might be incorrect. The error logs show "550" errors which typically indicate authentication or permission issues.

## How to Test the Contact Form

### Option 1: Test via Browser
1. Visit your contact page: `http://infinityinnovations.test/contact`
2. Fill out the form with:
   - Name: Test User
   - Email: your-email@example.com
   - Subject: General Enquiry
   - Message: This is a test message
3. Submit the form
4. Check if you receive the auto-reply email

### Option 2: Test via Artisan Command
Run this command to test email sending:

```bash
php artisan tinker
```

Then in tinker:
```php
use App\Models\ContactMessage;
use App\Notifications\ContactMessageReceived;
use Illuminate\Support\Facades\Notification;

$message = ContactMessage::create([
    'name' => 'Test User',
    'email' => 'your-email@example.com',
    'phone' => '+234 800 000 0000',
    'subject' => 'general_enquiry',
    'message' => 'This is a test message from tinker'
]);

Notification::route('mail', $message->email)
    ->notify(new ContactMessageReceived($message));

echo "Test email sent!";
```

### Option 3: Process Queue Jobs
If emails are queued, you need to run the queue worker:

```bash
php artisan queue:work --once
```

## Verify SMTP Credentials

Your current SMTP settings in `.env`:
```
MAIL_HOST=mail.infinityinnovations.com.ng
MAIL_PORT=587
MAIL_USERNAME=info@infinityinnovations.com.ng
MAIL_PASSWORD=infinityinnovations.com.ng
MAIL_ENCRYPTION=tls
```

**Important:** Please verify these credentials with your email hosting provider:
1. The password might not be correct (it's currently set to the domain name)
2. Confirm the SMTP host is correct
3. Verify port 587 with TLS is the correct configuration

## Common SMTP Providers Settings

### cPanel/WHM Email
- Host: mail.yourdomain.com
- Port: 587 (TLS) or 465 (SSL)
- Username: your-email@yourdomain.com
- Password: Your email password

### Gmail (for testing)
- Host: smtp.gmail.com
- Port: 587
- Username: your-gmail@gmail.com
- Password: App-specific password (not your regular password)

## Check Queue Status

To see if there are any pending jobs:
```bash
php artisan queue:work --once
```

To see failed jobs:
```bash
php artisan queue:failed
```

## Troubleshooting

### If emails still don't send:

1. **Check Laravel logs:**
   ```
   storage/logs/laravel.log
   ```

2. **Test SMTP connection manually:**
   ```bash
   telnet mail.infinityinnovations.com.ng 587
   ```

3. **Verify email credentials** with your hosting provider

4. **Check if port 587 is open** on your server

5. **Try using port 465 with SSL** instead of 587 with TLS:
   ```
   MAIL_PORT=465
   MAIL_ENCRYPTION=ssl
   ```

## Next Steps

1. ✅ Mail configuration updated
2. ✅ Failed queue jobs cleared
3. ⚠️ **ACTION REQUIRED:** Verify SMTP credentials with your email provider
4. 🧪 Test the contact form
5. 🔄 Run queue worker if needed: `php artisan queue:work`

## Running Queue Worker in Background

For production, you should set up a queue worker to run continuously:

```bash
# Windows (using Task Scheduler or a service)
php artisan queue:work --sleep=3 --tries=3

# Or use Laravel Horizon for better queue management
```
