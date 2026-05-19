# Sprint 6: Payment Integration & Email Notifications
**Duration:** 1 Week (May 19-26, 2026)
**Goal:** Enable real payment processing and essential customer communications

---

## SPRINT OBJECTIVES

1. ✅ Integrate Paystack payment gateway
2. ✅ Integrate Flutterwave payment gateway  
3. ✅ Implement payment webhooks and verification
4. ✅ Set up email notification system
5. ✅ Create essential email templates
6. ✅ Test end-to-end order flow with real payments

---

## TASK BREAKDOWN

### DAY 1-2: Paystack Integration

#### Task 1.1: Install and Configure Paystack
**Estimated Time:** 2 hours

```bash
# Install Paystack PHP SDK
composer require unicodeveloper/laravel-paystack

# Publish config
php artisan vendor:publish --provider="Unicodeveloper\Paystack\PaystackServiceProvider"
```

**Files to Create/Modify:**
- `config/paystack.php` - Configuration file
- `.env` - Add Paystack keys
- `app/Services/PaymentGateway/PaystackService.php` - Service class

**Environment Variables:**
```env
PAYSTACK_PUBLIC_KEY=pk_test_xxxxx
PAYSTACK_SECRET_KEY=sk_test_xxxxx
PAYSTACK_PAYMENT_URL=https://api.paystack.co
PAYSTACK_MERCHANT_EMAIL=payments@infinityinnovations.com
```

#### Task 1.2: Implement Paystack Payment Flow
**Estimated Time:** 4 hours

**Files to Create:**
```
app/Services/PaymentGateway/
├── PaymentGatewayInterface.php
├── PaystackService.php
└── FlutterwaveService.php

app/Http/Controllers/
└── PaymentController.php
```

**Key Methods:**
- `initializePayment($order)` - Start payment
- `verifyPayment($reference)` - Verify transaction
- `handleWebhook($payload)` - Process webhooks

**Routes to Add:**
```php
// routes/web.php
Route::post('/payment/initialize', [PaymentController::class, 'initialize'])->name('payment.initialize');
Route::get('/payment/callback', [PaymentController::class, 'callback'])->name('payment.callback');
Route::post('/payment/webhook/paystack', [PaymentController::class, 'paystackWebhook'])->name('payment.webhook.paystack');
```

#### Task 1.3: Update Checkout Flow
**Estimated Time:** 3 hours

**Files to Modify:**
- `app/Http/Controllers/CheckoutController.php`
- `resources/js/pages/checkout/index.tsx`

**Changes:**
- Replace placeholder payment with Paystack popup
- Add payment initialization before redirect
- Handle payment callback
- Update order status on successful payment

---

### DAY 3: Flutterwave Integration

#### Task 2.1: Install and Configure Flutterwave
**Estimated Time:** 2 hours

```bash
# Install Flutterwave PHP SDK
composer require flutterwave/flutterwave-v3
```

**Environment Variables:**
```env
FLUTTERWAVE_PUBLIC_KEY=FLWPUBK_TEST-xxxxx
FLUTTERWAVE_SECRET_KEY=FLWSECK_TEST-xxxxx
FLUTTERWAVE_ENCRYPTION_KEY=FLWSECK_TESTxxxxx
```

#### Task 2.2: Implement Flutterwave Service
**Estimated Time:** 4 hours

**Files to Create:**
- `app/Services/PaymentGateway/FlutterwaveService.php`

**Routes to Add:**
```php
Route::post('/payment/webhook/flutterwave', [PaymentController::class, 'flutterwaveWebhook'])->name('payment.webhook.flutterwave');
```

#### Task 2.3: Add Gateway Switching Logic
**Estimated Time:** 2 hours

**Files to Modify:**
- `app/Http/Controllers/CheckoutController.php`
- `app/Models/Setting.php`
- `resources/js/pages/admin/settings/index.tsx`

**Admin Settings:**
- Active payment gateway selector (Paystack/Flutterwave)
- Gateway credentials management
- Test mode toggle

---

### DAY 4: Email Notification System

#### Task 3.1: Configure Laravel Mail
**Estimated Time:** 1 hour

**Environment Variables:**
```env
MAIL_MAILER=smtp
MAIL_HOST=smtp.mailtrap.io  # or your SMTP provider
MAIL_PORT=2525
MAIL_USERNAME=your_username
MAIL_PASSWORD=your_password
MAIL_ENCRYPTION=tls
MAIL_FROM_ADDRESS=noreply@infinityinnovations.com
MAIL_FROM_NAME="A.S. Rajah Infinity Innovations"
```

#### Task 3.2: Create Email Templates
**Estimated Time:** 4 hours

**Notifications to Create:**
```
app/Notifications/
├── OrderConfirmationNotification.php
├── OrderShippedNotification.php
├── OrderDeliveredNotification.php
├── WelcomeNotification.php
└── ContactFormAutoReplyNotification.php
```

**Blade Templates:**
```
resources/views/emails/
├── order-confirmation.blade.php
├── order-shipped.blade.php
├── order-delivered.blade.php
├── welcome.blade.php
└── contact-auto-reply.blade.php
```

**Email Content Structure:**
- Company logo and branding
- Order details (items, total, shipping address)
- Tracking information (for shipped emails)
- Call-to-action buttons
- Footer with contact info and social links

#### Task 3.3: Integrate Notifications into Order Flow
**Estimated Time:** 3 hours

**Files to Modify:**
- `app/Http/Controllers/CheckoutController.php` - Send order confirmation
- `app/Http/Controllers/Admin/OrderController.php` - Send status updates
- `app/Http/Controllers/Auth/RegisterController.php` - Send welcome email

**Trigger Points:**
- Order created → Order confirmation email
- Order status changed to "shipped" → Shipping notification
- Order status changed to "delivered" → Delivery confirmation
- User registered → Welcome email

---

### DAY 5: Testing & Refinement

#### Task 4.1: End-to-End Testing
**Estimated Time:** 4 hours

**Test Scenarios:**
1. **Guest Checkout with Paystack:**
   - Add product to cart
   - Proceed to checkout
   - Complete payment with test card
   - Verify order created
   - Verify email received

2. **Authenticated Checkout with Flutterwave:**
   - Login as customer
   - Add product to cart
   - Complete payment
   - Verify order in account
   - Verify email received

3. **Payment Failure Handling:**
   - Initiate payment
   - Cancel payment
   - Verify order status remains "pending"
   - Verify no confirmation email sent

4. **Webhook Processing:**
   - Simulate webhook from Paystack
   - Verify order status updates
   - Verify email sent

**Test Cards:**
- Paystack: `4084084084084081` (Success)
- Flutterwave: `5531886652142950` (Success)

#### Task 4.2: Error Handling & Edge Cases
**Estimated Time:** 3 hours

**Scenarios to Handle:**
- Payment gateway timeout
- Webhook signature verification failure
- Duplicate webhook processing
- Email sending failure (queue fallback)
- Invalid payment reference
- Order not found

#### Task 4.3: Admin Testing
**Estimated Time:** 2 hours

**Test:**
- Switch between payment gateways
- View payment details in order
- Process refund (if implemented)
- View payment logs
- Test email templates from admin

---

## ACCEPTANCE CRITERIA

### Payment Integration
- [ ] Customer can complete checkout with Paystack
- [ ] Customer can complete checkout with Flutterwave
- [ ] Payment status updates correctly after successful payment
- [ ] Failed payments are handled gracefully
- [ ] Webhooks are processed correctly
- [ ] Admin can switch between gateways
- [ ] Admin can view payment details in orders
- [ ] Test mode works with sandbox credentials

### Email Notifications
- [ ] Order confirmation email sent after successful payment
- [ ] Email includes all order details
- [ ] Email renders correctly on mobile and desktop
- [ ] Email includes company branding
- [ ] Welcome email sent on registration
- [ ] Emails are queued for performance
- [ ] Failed emails are logged

### General
- [ ] No errors in production logs
- [ ] All tests pass
- [ ] Code is documented
- [ ] Environment variables documented
- [ ] Admin guide updated

---

## DELIVERABLES

### Code
1. Payment gateway services (Paystack + Flutterwave)
2. Payment controller with webhook handlers
3. Updated checkout flow
4. Email notification classes
5. Email blade templates
6. Updated admin settings for gateway management

### Documentation
1. Payment integration guide
2. Email configuration guide
3. Testing guide with test cards
4. Webhook setup instructions
5. Environment variables documentation

### Database
1. Migration to add payment logs table (optional)
2. Update orders table if needed

---

## DEPENDENCIES

### External Services Required:
- Paystack account (test + live keys)
- Flutterwave account (test + live keys)
- SMTP email service (Mailtrap for testing, production SMTP for live)

### Laravel Packages:
- `unicodeveloper/laravel-paystack`
- `flutterwave/flutterwave-v3`

---

## RISKS & MITIGATION

### Risk 1: Payment Gateway API Changes
**Mitigation:** Use official SDKs, implement interface pattern for easy switching

### Risk 2: Webhook Security
**Mitigation:** Verify webhook signatures, log all webhook attempts

### Risk 3: Email Deliverability
**Mitigation:** Use reputable SMTP provider, implement queue system, add retry logic

### Risk 4: Payment Failures
**Mitigation:** Comprehensive error handling, user-friendly error messages, admin alerts

---

## POST-SPRINT REVIEW

### Metrics to Track:
- Payment success rate
- Payment failure reasons
- Email delivery rate
- Email open rate
- Average checkout time
- Conversion rate

### Questions to Answer:
1. Are customers completing payments successfully?
2. Are emails being delivered and opened?
3. Are there any common payment errors?
4. Is the checkout flow intuitive?
5. Are webhooks processing reliably?

---

## NEXT SPRINT PREVIEW (Sprint 7)

**Focus:** Subscribe & Save + Abandoned Cart Recovery

**Key Features:**
1. Subscription creation at checkout
2. Recurring billing engine
3. Customer subscription management
4. Abandoned cart detection
5. Email/SMS recovery campaigns
6. Recovery analytics

**Preparation:**
- Review Paystack/Flutterwave subscription APIs
- Set up Termii SMS account
- Design subscription database schema
- Plan recurring billing job schedule

---

## RESOURCES

### Documentation Links:
- [Paystack API Docs](https://paystack.com/docs/api/)
- [Flutterwave API Docs](https://developer.flutterwave.com/docs)
- [Laravel Notifications](https://laravel.com/docs/11.x/notifications)
- [Laravel Mail](https://laravel.com/docs/11.x/mail)
- [Laravel Queues](https://laravel.com/docs/11.x/queues)

### Test Credentials:
- Paystack Test Cards: https://paystack.com/docs/payments/test-payments/
- Flutterwave Test Cards: https://developer.flutterwave.com/docs/integration-guides/testing-helpers/

---

## TEAM ASSIGNMENTS

**Backend Developer:**
- Payment gateway integration
- Webhook handlers
- Email notifications
- Testing

**Frontend Developer:**
- Update checkout UI
- Payment popup integration
- Loading states
- Error handling

**DevOps:**
- Configure email service
- Set up webhook endpoints
- Environment configuration
- Monitoring setup

---

## DAILY STANDUP QUESTIONS

1. What did you complete yesterday?
2. What are you working on today?
3. Any blockers or issues?
4. Do you need help with anything?

---

## DEFINITION OF DONE

- [ ] Code written and tested
- [ ] Unit tests added
- [ ] Integration tests pass
- [ ] Code reviewed
- [ ] Documentation updated
- [ ] Deployed to staging
- [ ] QA testing completed
- [ ] Product owner approval
- [ ] Deployed to production
- [ ] Monitoring in place

---

**Sprint Start Date:** May 19, 2026
**Sprint End Date:** May 26, 2026
**Sprint Review:** May 26, 2026 (4:00 PM)
**Sprint Retrospective:** May 26, 2026 (5:00 PM)
