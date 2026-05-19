# Admin Testing Guide - Payment Methods & Email System
**Date:** May 19, 2026
**Purpose:** Step-by-step guide to test all new features in the admin dashboard

---

## 🎯 WHAT YOU'LL TEST

1. ✅ Payment Methods Management
2. ✅ Email Notification System
3. ✅ Order Flow with Payment Methods
4. ✅ Social Media Integration
5. ✅ WhatsApp & Back to Top Buttons

---

## 📋 PRE-REQUISITES

### 1. Admin Account
You need an admin account to access the admin dashboard.

**Check if you have an admin account:**
```bash
php artisan tinker
```
Then run:
```php
\App\Models\AdminUser::all();
```

**If no admin exists, create one:**
```bash
php artisan tinker
```
Then run:
```php
\App\Models\AdminUser::create([
    'name' => 'Admin User',
    'email' => 'admin@infinityinnovations.com.ng',
    'password' => bcrypt('password123'),
    'role' => 'super_admin',
    'is_active' => true,
]);
```

### 2. Email Configuration (Optional for Testing)
For testing emails without sending real ones, use Mailtrap:

1. Go to https://mailtrap.io
2. Sign up for free account
3. Get SMTP credentials
4. Add to `.env`:
```env
MAIL_MAILER=smtp
MAIL_HOST=sandbox.smtp.mailtrap.io
MAIL_PORT=2525
MAIL_USERNAME=your_mailtrap_username
MAIL_PASSWORD=your_mailtrap_password
MAIL_ENCRYPTION=tls
MAIL_FROM_ADDRESS=noreply@infinityinnovations.com.ng
MAIL_FROM_NAME="A.S. Rajah Infinity Innovations"
```

5. Start queue worker (in a separate terminal):
```bash
php artisan queue:work
```

---

## 🧪 TEST 1: PAYMENT METHODS MANAGEMENT

### Step 1: Access Payment Methods Page

1. **Login to Admin Dashboard**
   - Go to: `http://infinityinnovations.test/admin/login`
   - Email: `admin@infinityinnovations.com.ng`
   - Password: `password123` (or whatever you set)

2. **Navigate to Payment Methods**
   - Look at the left sidebar
   - Click on "Payment Methods"
   - Or go directly to: `http://infinityinnovations.test/admin/payment-methods`

### Step 2: Verify Default Payment Methods

You should see 3 payment method cards:

1. **Paystack** (Gateway Payment)
   - Status: Inactive (red badge)
   - Type: Gateway Payment
   - Public Key: Not configured
   - Secret Key: Not configured

2. **Flutterwave** (Gateway Payment)
   - Status: Inactive (red badge)
   - Type: Gateway Payment
   - Public Key: Not configured
   - Secret Key: Not configured
   - Encryption Key: Not configured

3. **Bank Transfer** (Manual Payment)
   - Status: Active (green badge)
   - Type: Manual Payment
   - Bank: First Bank of Nigeria
   - Account Number: 1234567890
   - Account Name: A.S. Rajah Infinity Innovations

### Step 3: Configure Bank Transfer

1. **Click "Edit Configuration"** on Bank Transfer card
2. **Update the details:**
   - Bank Name: `Your Real Bank Name`
   - Account Number: `Your Real Account Number`
   - Account Name: `A.S. Rajah Infinity Innovations`
   - Instructions: 
   ```
   Please transfer the exact order amount to the account details above.
   
   After payment:
   1. Take a screenshot of your payment receipt
   2. Note your order reference number
   3. Contact us on WhatsApp: +234 809 446 0001
   
   Your order will be processed once payment is confirmed (usually within 24 hours).
   ```
3. **Click "Save Changes"**
4. **Verify:** Details should update and show your new information

### Step 4: Enable/Disable Payment Methods

1. **Disable Bank Transfer:**
   - Click "Disable" button on Bank Transfer card
   - Badge should change to "Inactive" (red)
   - Verify: Bank Transfer won't show at checkout

2. **Enable Bank Transfer:**
   - Click "Enable" button
   - Badge should change to "Active" (green)
   - Verify: Bank Transfer will show at checkout

### Step 5: Configure Paystack (Optional - for future use)

1. **Click "Edit Configuration"** on Paystack card
2. **Enter test credentials:**
   - Public Key: `pk_test_xxxxxxxxxxxxx` (get from Paystack dashboard)
   - Secret Key: `sk_test_xxxxxxxxxxxxx` (get from Paystack dashboard)
3. **Click "Save Changes"**
4. **Enable Paystack** by clicking "Enable" button
5. **Verify:** Keys show as "••••••••" (hidden for security)

**✅ TEST 1 PASSED IF:**
- You can view all payment methods
- You can edit Bank Transfer details
- You can enable/disable payment methods
- Changes are saved and persist after page refresh

---

## 🧪 TEST 2: ORDER CREATION WITH PAYMENT METHODS

### Step 1: Create a Test Order (as Customer)

1. **Logout from Admin** (top right menu → Logout)

2. **Go to Shop Page**
   - Visit: `http://infinityinnovations.test/shop`
   - Or click "Shop" in navigation

3. **Add Product to Cart**
   - Click "Add to Cart" on any product
   - Go to cart: `http://infinityinnovations.test/cart`
   - Verify product is in cart

4. **Proceed to Checkout**
   - Click "Proceed to Checkout"
   - If not logged in, you'll be redirected to login
   - **Register a test customer:**
     - Name: `Test Customer`
     - Email: `customer@test.com`
     - Password: `password123`
   - Or login if you already have an account

5. **Fill Shipping Details**
   - Name: `Test Customer`
   - Email: `customer@test.com`
   - Phone: `08012345678`
   - Address: `123 Test Street`
   - City: `Lagos`
   - State: `Lagos`

6. **Select Payment Method**
   - You should see "Bank Transfer" option (if enabled)
   - Select "Bank Transfer"
   - You should see bank account details displayed

7. **Place Order**
   - Click "Place Order"
   - You should be redirected to success page
   - Note the order reference (e.g., `INF-ABC123XYZ`)

**✅ TEST 2 PASSED IF:**
- Payment method selection appears at checkout
- Bank account details are displayed when Bank Transfer is selected
- Order is created successfully
- Order reference is generated

---

## 🧪 TEST 3: EMAIL NOTIFICATIONS

### Step 1: Check Order Confirmation Email

1. **Go to Mailtrap Inbox**
   - Visit: https://mailtrap.io/inboxes
   - Login to your account
   - Select your inbox

2. **Find Order Confirmation Email**
   - Subject: `Order Confirmation - #INF-ABC123XYZ`
   - From: `A.S. Rajah Infinity Innovations <noreply@infinityinnovations.com.ng>`
   - To: `customer@test.com`

3. **Verify Email Content:**
   - ✅ Greeting: "Hello Test Customer!"
   - ✅ Order number displayed
   - ✅ Order total displayed
   - ✅ Payment status shown
   - ✅ "View Order Details" button present
   - ✅ Company branding visible

### Step 2: Test Order Status Update Emails

1. **Login to Admin Dashboard**
   - Go to: `http://infinityinnovations.test/admin/login`

2. **Go to Orders**
   - Click "Orders" in sidebar
   - Or visit: `http://infinityinnovations.test/admin/orders`

3. **Find Your Test Order**
   - Look for order with reference `INF-ABC123XYZ`
   - Click on the order to view details

4. **Update Order Status to "Shipped"**
   - Change Status dropdown to "Shipped"
   - Add Tracking Number: `TRACK123456`
   - Add Courier: `DHL Express`
   - Click "Update Order"

5. **Check Mailtrap for Shipping Email**
   - Subject: `Order Status Update - #INF-ABC123XYZ`
   - Content should include:
     - ✅ "Great news! Your order has been shipped."
     - ✅ Tracking Number: TRACK123456
     - ✅ Courier: DHL Express
     - ✅ "View Order Details" button

6. **Update Order Status to "Delivered"**
   - Change Status to "Delivered"
   - Click "Update Order"

7. **Check Mailtrap for Delivery Email**
   - Subject: `Order Status Update - #INF-ABC123XYZ`
   - Content should include:
     - ✅ "Your order has been delivered!"
     - ✅ Request for review

**✅ TEST 3 PASSED IF:**
- Order confirmation email received
- Shipping notification email received with tracking info
- Delivery confirmation email received
- All emails are properly formatted
- All emails have correct order details

---

## 🧪 TEST 4: ADMIN ORDER MANAGEMENT

### Step 1: View Order Details

1. **In Admin Dashboard, go to Orders**
   - Click "Orders" in sidebar

2. **Click on any order**
   - You should see full order details:
     - ✅ Customer information
     - ✅ Shipping address
     - ✅ Order items with quantities and prices
     - ✅ Payment method (should show "Bank Transfer")
     - ✅ Payment status
     - ✅ Order status

### Step 2: Update Payment Status

1. **Change Payment Status**
   - Select "Paid" from Payment Status dropdown
   - Click "Update Order"
   - Verify: Status updates successfully

2. **Change Order Status**
   - Select "Processing" from Status dropdown
   - Click "Update Order"
   - Verify: Status updates and email is sent

**✅ TEST 4 PASSED IF:**
- Order details display correctly
- Payment method is shown
- Status updates work
- Emails are sent on status changes

---

## 🧪 TEST 5: SOCIAL MEDIA & WHATSAPP INTEGRATION

### Step 1: Test Landing Page Features

1. **Go to Homepage**
   - Visit: `http://infinityinnovations.test`

2. **Scroll Down the Page**
   - Verify: "Back to Top" button appears (bottom left)
   - Verify: WhatsApp floating button visible (bottom right, green)

3. **Test Back to Top Button**
   - Scroll to bottom of page
   - Click the "Back to Top" button (arrow up icon)
   - Verify: Page smoothly scrolls to top

4. **Test WhatsApp Floating Button**
   - Click the green WhatsApp button (bottom right)
   - Verify: Opens WhatsApp with pre-filled message:
     ```
     Hello! I would like to learn more about your products.
     ```
   - Verify: Phone number is correct: +234 809 446 0001

### Step 2: Test CTA Section Social Links

1. **Scroll to "Get in Touch" Section** (near bottom of homepage)

2. **Verify Contact Information:**
   - ✅ Email 1: info@infinityinnovations.com.ng
   - ✅ Email 2: Founder@infinityinnovations.com.ng
   - ✅ Phone: +234 809 446 0001

3. **Test Social Media Icons:**
   - ✅ Instagram icon → Opens https://instagram.com/infinityinnovations1
   - ✅ TikTok icon → Opens https://tiktok.com/@infinityinnovations1
   - ✅ Facebook icon → Opens https://facebook.com/InfinityInnovations
   - ✅ WhatsApp icon → Opens WhatsApp with pre-filled message

4. **Test "Contact Us" Button**
   - Click "Contact Us" button
   - Verify: Opens WhatsApp with pre-filled message

5. **Test "Start Discussion" Button** (Distributor section)
   - Click "Start Discussion" button
   - Verify: Opens WhatsApp with pre-filled message

### Step 3: Test Footer Social Links

1. **Scroll to Footer**

2. **Test Social Media Icons:**
   - ✅ Instagram → infinityinnovations1
   - ✅ TikTok → infinityinnovations1
   - ✅ Facebook → Infinity Innovations
   - ✅ WhatsApp → Opens chat

3. **Test Contact Links:**
   - ✅ Email links open mail client
   - ✅ Phone link works on mobile

4. **Verify "Powered by FeronLabs" Link**
   - ✅ Links to https://feronlabs.com
   - ✅ Opens in new tab

**✅ TEST 5 PASSED IF:**
- Back to Top button appears and works
- WhatsApp floating button opens with correct message
- All social media links work
- Contact information is correct
- CTA buttons open WhatsApp

---

## 🧪 TEST 6: COMPLETE END-TO-END FLOW

### Full Customer Journey Test

1. **Customer visits website** → Homepage loads with social links
2. **Customer browses products** → Shop page works
3. **Customer adds to cart** → Cart updates
4. **Customer goes to checkout** → Payment methods displayed
5. **Customer selects Bank Transfer** → Bank details shown
6. **Customer places order** → Order created
7. **Customer receives email** → Order confirmation sent
8. **Admin views order** → Order details visible with payment method
9. **Admin updates status** → Customer receives status update email
10. **Customer contacts via WhatsApp** → WhatsApp opens with message

**✅ TEST 6 PASSED IF:**
- Complete flow works without errors
- All emails are received
- Payment method is tracked throughout
- WhatsApp integration works at all touchpoints

---

## 📊 TESTING CHECKLIST

### Payment Methods
- [ ] Can access payment methods page
- [ ] Can view all 3 payment methods
- [ ] Can edit Bank Transfer details
- [ ] Can save changes
- [ ] Can enable/disable payment methods
- [ ] Changes persist after refresh
- [ ] Only active methods show at checkout

### Orders & Checkout
- [ ] Can add products to cart
- [ ] Can proceed to checkout
- [ ] Payment methods appear at checkout
- [ ] Bank details display when Bank Transfer selected
- [ ] Can place order successfully
- [ ] Order reference is generated
- [ ] Order appears in admin dashboard

### Email Notifications
- [ ] Order confirmation email sent
- [ ] Email has correct order details
- [ ] Email has "View Order" button
- [ ] Shipping notification sent when status changed
- [ ] Delivery notification sent
- [ ] Emails are properly formatted
- [ ] Queue worker is processing emails

### Admin Dashboard
- [ ] Can view all orders
- [ ] Can view order details
- [ ] Payment method is displayed
- [ ] Can update order status
- [ ] Can update payment status
- [ ] Status updates trigger emails

### Social Media & WhatsApp
- [ ] Back to Top button appears on scroll
- [ ] Back to Top button scrolls to top
- [ ] WhatsApp floating button visible
- [ ] WhatsApp opens with correct message
- [ ] All social media links work
- [ ] Contact information is correct
- [ ] CTA buttons work
- [ ] Footer links work

---

## 🐛 TROUBLESHOOTING

### Issue: Payment Methods Page Not Loading
**Solution:**
```bash
php artisan route:clear
php artisan cache:clear
npm run build
```

### Issue: Emails Not Sending
**Solution:**
1. Check `.env` email configuration
2. Start queue worker: `php artisan queue:work`
3. Check `failed_jobs` table: `php artisan queue:failed`
4. Check logs: `storage/logs/laravel.log`

### Issue: WhatsApp Links Not Working
**Solution:**
1. Verify phone number format in `resources/js/lib/whatsapp.ts`
2. Clear browser cache (Ctrl+F5)
3. Test on mobile device

### Issue: Back to Top Button Not Appearing
**Solution:**
1. Scroll down more than 400px
2. Clear browser cache
3. Check browser console for errors

### Issue: Social Media Links Wrong
**Solution:**
1. Check `resources/js/lib/whatsapp.ts`
2. Verify URLs are correct
3. Rebuild frontend: `npm run build`

---

## 📝 TEST RESULTS TEMPLATE

Use this template to document your testing:

```
## Test Session: [Date]
Tester: [Your Name]

### Payment Methods Management
- Access page: ✅ / ❌
- View methods: ✅ / ❌
- Edit Bank Transfer: ✅ / ❌
- Enable/Disable: ✅ / ❌
- Notes: ___________

### Order Creation
- Add to cart: ✅ / ❌
- Checkout flow: ✅ / ❌
- Payment method selection: ✅ / ❌
- Order placement: ✅ / ❌
- Notes: ___________

### Email Notifications
- Order confirmation: ✅ / ❌
- Shipping notification: ✅ / ❌
- Delivery notification: ✅ / ❌
- Email formatting: ✅ / ❌
- Notes: ___________

### Social Media Integration
- Back to Top: ✅ / ❌
- WhatsApp floating: ✅ / ❌
- Social links: ✅ / ❌
- CTA buttons: ✅ / ❌
- Notes: ___________

### Overall Status: PASS / FAIL
Issues Found: ___________
Recommendations: ___________
```

---

## 🎯 NEXT STEPS AFTER TESTING

### If All Tests Pass:
1. ✅ Update Bank Transfer details with real account info
2. ✅ Configure production email service (not Mailtrap)
3. ✅ Get Paystack/Flutterwave live API keys
4. ✅ Enable Paystack or Flutterwave
5. ✅ Test with real payment (small amount)
6. ✅ Go live!

### If Tests Fail:
1. Document the issue
2. Check error logs
3. Review troubleshooting section
4. Contact developer if needed

---

## 📞 SUPPORT

### For Testing Issues:
- Check Laravel logs: `storage/logs/laravel.log`
- Check browser console (F12)
- Clear cache: `php artisan cache:clear`
- Rebuild frontend: `npm run build`

### For Payment Gateway Setup:
- Paystack: https://paystack.com/docs
- Flutterwave: https://developer.flutterwave.com

### For Email Issues:
- Mailtrap: https://mailtrap.io
- Laravel Mail: https://laravel.com/docs/11.x/mail

---

**Happy Testing! 🚀**

Remember: Test thoroughly before going live with real payments!
