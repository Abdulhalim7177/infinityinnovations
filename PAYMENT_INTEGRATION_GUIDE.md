# Payment Integration Guide
**Date:** May 20, 2026
**Purpose:** Complete guide for setting up and testing Paystack and Flutterwave payment gateways

---

## 🎯 WHAT'S BEEN IMPLEMENTED

### ✅ Payment Gateway Integration
1. **Paystack Integration** - Full API integration with initialization, verification, refunds, and subscriptions
2. **Flutterwave Integration** - Full API integration with initialization, verification, refunds, and subscriptions
3. **Payment Service Layer** - Unified service for managing both gateways
4. **Payment Callbacks** - Handles payment verification after customer completes payment
5. **Payment Webhooks** - Receives real-time payment notifications from gateways
6. **Order Integration** - Seamless integration with checkout and order management

---

## 📋 SETUP INSTRUCTIONS

### Step 1: Get API Keys

#### **For Paystack:**
1. Go to https://paystack.com
2. Sign up or log in to your account
3. Navigate to **Settings → API Keys & Webhooks**
4. Copy your **Public Key** and **Secret Key**
5. For testing, use **Test Keys** (starts with `pk_test_` and `sk_test_`)
6. For production, use **Live Keys** (starts with `pk_live_` and `sk_live_`)

#### **For Flutterwave:**
1. Go to https://flutterwave.com
2. Sign up or log in to your account
3. Navigate to **Settings → API**
4. Copy your **Public Key**, **Secret Key**, and **Encryption Key**
5. For testing, use **Test Keys**
6. For production, use **Live Keys**

---

### Step 2: Configure Environment Variables

Add the following to your `.env` file:

```env
# Paystack Configuration
PAYSTACK_PUBLIC_KEY=pk_test_xxxxxxxxxxxxxxxxxxxxx
PAYSTACK_SECRET_KEY=sk_test_xxxxxxxxxxxxxxxxxxxxx

# Flutterwave Configuration
FLUTTERWAVE_PUBLIC_KEY=FLWPUBK_TEST-xxxxxxxxxxxxxxxxxxxxx
FLUTTERWAVE_SECRET_KEY=FLWSECK_TEST-xxxxxxxxxxxxxxxxxxxxx
FLUTTERWAVE_ENCRYPTION_KEY=FLWSECK_TESTxxxxxxxxxxxxx
```

**Important:** 
- Never commit your `.env` file to version control
- Use **test keys** for development and testing
- Only use **live keys** in production

---

### Step 3: Configure Payment Methods in Admin

1. **Login to Admin Dashboard**
   - Go to: `http://infinityinnovations.test/admin/login`
   - Email: `admin@infinityinnovations.com.ng`
   - Password: Your admin password

2. **Navigate to Payment Methods**
   - Click "Payment Methods" in the sidebar
   - Or go to: `http://infinityinnovations.test/admin/payment-methods`

3. **Configure Paystack**
   - Click "Edit Configuration" on the Paystack card
   - Enter your **Public Key** (from Step 1)
   - Enter your **Secret Key** (from Step 1)
   - Click "Save Changes"
   - Click "Enable" to activate Paystack

4. **Configure Flutterwave**
   - Click "Edit Configuration" on the Flutterwave card
   - Enter your **Public Key** (from Step 1)
   - Enter your **Secret Key** (from Step 1)
   - Enter your **Encryption Key** (from Step 1)
   - Click "Save Changes"
   - Click "Enable" to activate Flutterwave

5. **Configure Bank Transfer (Optional)**
   - Click "Edit Configuration" on the Bank Transfer card
   - Update with your real bank account details
   - Click "Save Changes"
   - Enable or disable as needed

---

## 🧪 TESTING PAYMENT INTEGRATION

### Test 1: Paystack Payment Flow

#### Step 1: Create a Test Order
1. **Go to Shop Page**
   - Visit: `http://infinityinnovations.test/shop`
   - Add a product to cart
   - Click "Proceed to Checkout"

2. **Fill Shipping Details**
   - Name: `Test Customer`
   - Email: `test@example.com`
   - Phone: `08012345678`
   - Address: `123 Test Street`
   - City: `Lagos`
   - State: `Lagos`

3. **Select Paystack Payment Method**
   - Choose "Paystack" from payment options
   - Click "Pay Now"

#### Step 2: Complete Payment on Paystack
1. **You'll be redirected to Paystack payment page**
2. **Use Paystack Test Cards:**

   **Successful Payment:**
   ```
   Card Number: 4084 0840 8408 4081
   CVV: 408
   Expiry: 12/30
   PIN: 0000
   OTP: 123456
   ```

   **Failed Payment:**
   ```
   Card Number: 5060 6666 6666 6666
   CVV: 123
   Expiry: 12/30
   ```

3. **Complete the payment**
4. **You'll be redirected back to your site**

#### Step 3: Verify Order Status
1. **Check Order Confirmation**
   - You should see the success page with order details
   - Order status should be "Processing"
   - Payment status should be "Paid"

2. **Check Email**
   - Order confirmation email should be sent
   - Check your Mailtrap inbox

3. **Check Admin Dashboard**
   - Go to Admin → Orders
   - Find your order
   - Verify payment status is "Paid"
   - Verify payment reference is stored

**✅ TEST PASSED IF:**
- Payment page loads correctly
- Payment is processed successfully
- Order status updates to "Processing"
- Payment status updates to "Paid"
- Order confirmation email is sent
- Order appears in admin dashboard

---

### Test 2: Flutterwave Payment Flow

#### Step 1: Create a Test Order
1. Follow the same steps as Paystack test
2. **Select Flutterwave Payment Method** instead
3. Click "Pay Now"

#### Step 2: Complete Payment on Flutterwave
1. **You'll be redirected to Flutterwave payment page**
2. **Use Flutterwave Test Cards:**

   **Successful Payment:**
   ```
   Card Number: 5531 8866 5214 2950
   CVV: 564
   Expiry: 09/32
   PIN: 3310
   OTP: 12345
   ```

   **Mastercard (Successful):**
   ```
   Card Number: 5438 8980 1456 0229
   CVV: 564
   Expiry: 09/32
   PIN: 3310
   OTP: 12345
   ```

3. **Complete the payment**
4. **You'll be redirected back to your site**

#### Step 3: Verify Order Status
- Same verification steps as Paystack test

**✅ TEST PASSED IF:**
- Payment page loads correctly
- Payment is processed successfully
- Order status updates correctly
- Email notifications are sent

---

### Test 3: Bank Transfer (Manual Payment)

#### Step 1: Create a Test Order
1. Add product to cart
2. Go to checkout
3. **Select Bank Transfer Payment Method**
4. **Verify bank account details are displayed:**
   - Bank Name
   - Account Number
   - Account Name
   - Payment Instructions

#### Step 2: Place Order
1. Click "Place Order" (not "Pay Now")
2. **You'll be redirected to success page immediately**
3. Order status should be "Pending"
4. Payment status should be "Pending"

#### Step 3: Admin Updates Payment Status
1. **Login to Admin Dashboard**
2. Go to Orders
3. Find the test order
4. Change **Payment Status** to "Paid"
5. Change **Order Status** to "Processing"
6. Click "Update Order"

**✅ TEST PASSED IF:**
- Bank details are displayed at checkout
- Order is created with "Pending" status
- Admin can update payment status
- Customer receives confirmation email

---

## 🔧 WEBHOOK CONFIGURATION

Webhooks allow payment gateways to notify your application about payment events in real-time.

### Paystack Webhook Setup

1. **Go to Paystack Dashboard**
   - Navigate to **Settings → API Keys & Webhooks**

2. **Add Webhook URL**
   - Webhook URL: `https://yourdomain.com/payment/webhook`
   - Add custom header: `X-Payment-Gateway: paystack`

3. **Copy Secret Hash**
   - Save the webhook secret hash
   - Add to `.env`: `PAYSTACK_WEBHOOK_SECRET=your_secret_hash`

4. **Select Events**
   - Enable: `charge.success`
   - Enable: `charge.failed`

### Flutterwave Webhook Setup

1. **Go to Flutterwave Dashboard**
   - Navigate to **Settings → Webhooks**

2. **Add Webhook URL**
   - Webhook URL: `https://yourdomain.com/payment/webhook`
   - Add custom header: `X-Payment-Gateway: flutterwave`

3. **Copy Secret Hash**
   - Save the webhook secret hash
   - Add to `.env`: `FLUTTERWAVE_WEBHOOK_SECRET=your_secret_hash`

4. **Select Events**
   - Enable: `charge.completed`

---

## 🐛 TROUBLESHOOTING

### Issue: Payment initialization fails

**Possible Causes:**
1. Invalid API keys
2. API keys not configured in admin
3. Payment method not enabled

**Solution:**
```bash
# Check logs
tail -f storage/logs/laravel.log

# Verify API keys in .env
cat .env | grep PAYSTACK
cat .env | grep FLUTTERWAVE

# Clear config cache
php artisan config:clear
php artisan cache:clear
```

---

### Issue: Payment callback not working

**Possible Causes:**
1. Callback URL not accessible
2. Order not found
3. Payment verification failed

**Solution:**
```bash
# Check callback route
php artisan route:list | grep payment

# Check logs for callback errors
tail -f storage/logs/laravel.log

# Test callback manually
curl http://infinityinnovations.test/payment/callback?reference=INF-TEST123
```

---

### Issue: Webhook not receiving events

**Possible Causes:**
1. Webhook URL not configured in gateway dashboard
2. Invalid webhook signature
3. CSRF protection blocking webhook

**Solution:**
1. Verify webhook URL is publicly accessible
2. Check webhook is excluded from CSRF protection
3. Test webhook with gateway's test tool
4. Check logs for webhook errors

---

### Issue: "Invalid payment gateway" error

**Possible Causes:**
1. Payment method not found in database
2. Payment method type is not "gateway"
3. Gateway name doesn't match (case-sensitive)

**Solution:**
```bash
# Check payment methods in database
php artisan tinker
>>> \App\Models\PaymentMethod::all();

# Verify payment method configuration
>>> \App\Models\PaymentMethod::where('name', 'Paystack')->first();
```

---

## 📊 TESTING CHECKLIST

### Paystack Integration
- [ ] API keys configured in .env
- [ ] Payment method configured in admin
- [ ] Payment method enabled
- [ ] Can initialize payment
- [ ] Redirects to Paystack payment page
- [ ] Can complete test payment
- [ ] Callback receives payment confirmation
- [ ] Order status updates to "Processing"
- [ ] Payment status updates to "Paid"
- [ ] Order confirmation email sent
- [ ] Webhook receives payment events

### Flutterwave Integration
- [ ] API keys configured in .env
- [ ] Payment method configured in admin
- [ ] Payment method enabled
- [ ] Can initialize payment
- [ ] Redirects to Flutterwave payment page
- [ ] Can complete test payment
- [ ] Callback receives payment confirmation
- [ ] Order status updates correctly
- [ ] Payment status updates correctly
- [ ] Order confirmation email sent
- [ ] Webhook receives payment events

### Bank Transfer (Manual)
- [ ] Bank details configured in admin
- [ ] Bank details display at checkout
- [ ] Order created with "Pending" status
- [ ] Admin can update payment status
- [ ] Email sent when status updated

### Error Handling
- [ ] Failed payments handled gracefully
- [ ] Invalid reference handled
- [ ] Order not found handled
- [ ] Gateway errors logged
- [ ] User-friendly error messages displayed

---

## 🚀 GOING LIVE

### Pre-Launch Checklist

1. **Switch to Live API Keys**
   ```env
   # Update .env with live keys
   PAYSTACK_PUBLIC_KEY=pk_live_xxxxxxxxxxxxx
   PAYSTACK_SECRET_KEY=sk_live_xxxxxxxxxxxxx
   
   FLUTTERWAVE_PUBLIC_KEY=FLWPUBK-xxxxxxxxxxxxx
   FLUTTERWAVE_SECRET_KEY=FLWSECK-xxxxxxxxxxxxx
   FLUTTERWAVE_ENCRYPTION_KEY=xxxxxxxxxxxxx
   ```

2. **Update Payment Methods in Admin**
   - Re-configure Paystack with live keys
   - Re-configure Flutterwave with live keys
   - Test with small real payment

3. **Configure Live Webhooks**
   - Update webhook URLs in gateway dashboards
   - Use production domain
   - Verify webhook signatures

4. **Update Bank Transfer Details**
   - Use real bank account information
   - Update payment instructions
   - Test manual payment flow

5. **Test Complete Flow**
   - Make a small real payment (₦100)
   - Verify order is created
   - Verify payment is confirmed
   - Verify emails are sent
   - Verify admin can manage order

6. **Monitor Logs**
   ```bash
   # Watch logs for errors
   tail -f storage/logs/laravel.log
   
   # Monitor queue jobs
   php artisan queue:work --verbose
   ```

---

## 📞 SUPPORT RESOURCES

### Paystack
- Documentation: https://paystack.com/docs
- Test Cards: https://paystack.com/docs/payments/test-payments
- Support: support@paystack.com

### Flutterwave
- Documentation: https://developer.flutterwave.com
- Test Cards: https://developer.flutterwave.com/docs/integration-guides/testing-helpers
- Support: developers@flutterwavego.com

### Laravel
- Payment Documentation: https://laravel.com/docs/11.x/billing
- Queue Documentation: https://laravel.com/docs/11.x/queues

---

## 🎉 SUCCESS CRITERIA

Your payment integration is successful when:

✅ Customers can pay with Paystack
✅ Customers can pay with Flutterwave
✅ Customers can pay with Bank Transfer
✅ Payment status updates automatically
✅ Order confirmation emails are sent
✅ Admin can view payment details
✅ Admin can process refunds
✅ Webhooks receive real-time updates
✅ Failed payments are handled gracefully
✅ All transactions are logged

---

**Happy Testing! 🚀**

Remember: Always test thoroughly with test keys before going live with real payments!
