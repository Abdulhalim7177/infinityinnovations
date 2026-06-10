# AI Agent Master Prompt
## A.S. Rajah Infinity Innovations — E-Commerce & Health Tech Platform
### Stack: Laravel 11+ · React · MySQL · REST API

---

## YOUR ROLE

You are a senior full-stack software architect and project manager. Your job is to produce three interconnected deliverables for the project described below:

1. **Product Requirements Document (PRD)** — detailed, feature-level specifications
2. **Implementation Roadmap** — phased, sprint-by-sprint development plan (1-week sprints)
3. **Project Tracker** — a structured, actionable table covering every sprint, with tasks, owners, dependencies, and acceptance criteria

Do not summarise. Do not skip sections. Be exhaustive.

---

## BUSINESS CONTEXT

**Client:** A.S. Rajah Infinity Innovations
**Sector:** Health Tech & Social Enterprise (Nigeria / Africa)
**Tagline:** Pioneering Sustainable Health Solutions Across Africa

**Company Description:**
A.S. Rajah Infinity Innovations pioneers sustainable health solutions in Africa with a focus on menstrual hygiene and pain relief. Their flagship products include the **Infinity Reusable Menstrual Pad** — made from banana fibers, plastic waste, and fabric scraps — and the **No Pain Pal**, a handheld device for pain relief during injections. Through eco-friendly innovation and social enterprise, the company addresses menstrual poverty, promotes environmental sustainability, and empowers underserved communities. Their solutions are cost-effective, safe, and designed for long-term use. With circular economy practices and strategic partnerships, A.S. Rajah Infinity Innovations is revolutionising access to health products across the continent while tackling plastic pollution and gender inequality.

**Social Impact Pillars:**
- Reducing menstrual poverty
- Environmental sustainability (zero plastic waste in production)
- Keeping girls in school (removing period-related absenteeism)
- Reducing injection pain fear in medical settings
- Circular economy / upcycled materials

---

## THE TWO PRODUCTS

### Product 1: No Pain Pal

**What it is:** A small, handheld medical device that takes away the pain of injections and cannulation.

**How it works:** It uses three simultaneous sensations — **cold, vibration, and light pressure** — applied to the skin right before the needle goes in. The brain can only focus on so many feelings at once; by flooding the pain receptors with these three harmless sensations, the brain barely registers the needle prick. It works like a friendly distraction for the nerves.

**Who it is for:**
- Children who cry and run away from injections
- Adults who fear needles (needle phobia is very common)
- Parents who hate watching their child suffer
- Nurses and doctors who want procedures to go faster and calmer

**Why it is better than current alternatives:**

| Current method | Problem |
|---|---|
| Numbing cream | Takes 30–60 minutes to work — too slow for busy clinics |
| "Just be brave" | Does not actually stop the pain |
| No Pain Pal | Works instantly, drug-free, reusable, no waiting |

**Product variants:** Device Only · Device + Carrying Pouch · Clinic Pack (5 units) · Hospital Bundle (20 units)

---

### Product 2: Infinity Reusable Menstrual Pad

**What it is:** A high-quality, washable, reusable menstrual pad made from upcycled materials — banana fibers, plastic waste, and fabric scraps. Part of a circular economy model.

**Why it matters:**
- Eliminates the recurring cost of disposable pads
- Dramatically reduces plastic and sanitary waste
- Keeps girls in school by ensuring reliable period protection
- Empowers women and girls in underserved communities

**Product variants:** Size (Regular · Heavy Flow · Teen) · Style/design variations · Starter Kit (3 pads) · Full Cycle Kit (7 pads) · NGO Bulk Pack (Phase 3 only)

**Subscribe & Save:** Customers can subscribe to regular pad deliveries (every 3, 6, or 12 months).

---

## WHAT TO BUILD

A **Package 2 ("Growth & Automation")** e-commerce and management platform.

This is **not** a simple shop. It is a full brand + commerce ecosystem:
- A **multi-page public website** with brand storytelling, About page, dedicated product pages, and a Resources/Blog hub
- A **customer-facing storefront** with cart, checkout, and account management (React frontend)
- An **admin management dashboard** (React frontend, fully role-gated)
- A **REST API backend** (Laravel 11+)
- A **MySQL database**

---

## TECH STACK

| Layer | Technology |
|---|---|
| Backend | Laravel 11+ (PHP) |
| Frontend | React (Vite) + Inertia.js |
| Styling | Tailwind CSS 4 + Lucide React Icons |
| Database | MySQL 8+ |
| Authentication | Laravel Fortify + Sanctum (API tokens + session) |
| Payment | Paystack AND Flutterwave (both integrated, admin-switchable) |
| Email/SMS | Laravel Notifications + Termii (SMS, Nigerian provider) |
| Storage | Laravel Storage (local dev / S3-compatible for production) |
| Queue | Laravel Queues (database driver initially, Redis-ready) |
| Rich Text Editor | TipTap (for blog/CMS) |
| Hosting target | Nigerian/African VPS or shared hosting (low-bandwidth optimised) |

## BRAND IDENTITY

| Element | Value |
|---|---|
| Primary Color | `--color-brand-moss` (#4A5D4E) |
| Secondary Color | `--color-brand-terracotta` (#C06C5D) |
| Accent Color | `--color-brand-mint` (#A3D9C9) |
| Font | Inter / System Sans |
| Icons | Lucide React |

## PRODUCT ASSETS

### No Pain Pal
- **Logo:** `/images/no-pain-pal/logo.png`
- **Hero:** `/images/no-pain-pal/hero.png`
- **Gallery:** `/images/no-pain-pal/product-1.jpeg`, `/images/no-pain-pal/product-2.jpeg`

### Infinity Reusable Pad
- **Hero:** `/images/infinity-pads/hero.jpeg`
- **Gallery:** `/images/infinity-pads/product-1.jpeg`, `/images/infinity-pads/product-2.jpeg`, `/images/infinity-pads/product-3.jpeg`

---

## PROJECT STATUS (AS OF MAY 2026)

- [x] Project scaffolding (Laravel 11 + React + Inertia.js)
- [x] Authentication (Fortify implemented: Login, Register, Password Reset, 2FA)
- [x] Base Layouts (AppShell, Sidebar, Header)
- [x] Appearance System (Light/Dark/System modes)
- [x] Homepage / Landing Page (`welcome.tsx`) with brand storytelling and impact stats
- [ ] Product Backend (CRUD API & Migrations)
- [ ] Public Storefront (Product pages, Shop, Cart)
- [ ] Admin Dashboard (E-commerce modules)
- [ ] Payment Integration (Paystack/Flutterwave)

---

## USER ROLES & PERMISSIONS

### Admin Side
| Role | Permissions |
|---|---|
| **Super Admin** | Full access: all modules, products, orders, users, inventory, blog/CMS, reports, settings, gateway config, role management, audit logs |
| **Sales / Order Manager** | Manage orders, update statuses, process refunds, manage customers, manage reviews, reply to contact messages |
| **Inventory Manager** | Manage stock levels and thresholds, acknowledge alerts, update variants/SKUs, view inventory logs |

### Customer Side
| User Type | Description |
|---|---|
| **Guest** | Browse all public pages, add to cart, checkout without account |
| **Registered Customer** | Full account: order history, saved addresses, subscriptions, reviews, blog comments |

> B2B / NGO Wholesale portal is **Phase 3** — do not include in Phase 1 or Phase 2 sprints.

---

## FULL SITE MAP & PAGE SPECIFICATIONS

### PUBLIC WEBSITE PAGES

---

#### Page 1: Homepage (`/`)

**Purpose:** Brand introduction, mission, product discovery, social proof, impact storytelling.

**Sections:**
1. **Hero** — Full-width banner with headline, subheadline, two CTAs: "Shop No Pain Pal" and "Shop Infinity Pad". Hero image/background communicates African health + sustainability.
2. **Mission Strip** — 2–3 sentence brand mission with a subtle background. Links to About page.
3. **Our Products** — Two large product feature cards side by side: No Pain Pal and Infinity Pad. Each card has product image, name, one-line description, and "Learn More" button linking to its dedicated product page.
4. **Social Impact Counter** — Animated number counters: "X Pads Produced", "X kg of Plastic Diverted", "X Girls Supported", "X Communities Reached". Values are manually set in admin. Static on first load.
5. **How It Works Preview** — Brief 3-icon explainer for each product (collapsed on mobile), with "See Full Details" CTA to the product pages.
6. **Testimonials / Reviews** — Rotating carousel of approved customer reviews pulled from the reviews table.
7. **Latest From Resources** — 3 most recent published blog posts (card format: thumbnail, category badge, title, excerpt, Read More link).
8. **Newsletter Signup** — Email input with "Join our community" copy. Stores to `newsletter_subscribers` table.
9. **Footer** — Logo, tagline, nav links (Home, Products, About, Resources, Contact), social icons (Instagram, Facebook, Twitter/X, WhatsApp), contact info, copyright.

---

#### Page 2: No Pain Pal Dedicated Product Page (`/products/no-pain-pal`)

**Purpose:** Full brand storytelling + commerce page for the No Pain Pal. This is both a marketing and a buying page.

**Sections:**
1. **Hero** — Product name, tagline ("No More Injection Fear"), hero product image or short video loop, two CTAs: "Buy Now" (scrolls to variants) and "How It Works" (scrolls to mechanism section).
2. **The Problem** — Emotional section: "Injections hurt. Needle fear is real." Stats on needle phobia prevalence in Africa and globally. Icon cards for each affected group: children, adults, parents, medical staff.
3. **How It Works** — Illustrated or animated 3-step explainer: (1) Apply to skin before injection, (2) Cold + Vibration + Pressure activate, (3) Brain is distracted — needle is barely felt. Quote: "It's like a friendly distraction for your nerves."
4. **Who It's For** — Icon cards: Children · Needle-phobic Adults · Parents · Nurses · Doctors. Each with a short description.
5. **Why It's Better** — Comparison table vs numbing cream and "just be brave".
6. **Shop: Variants & Pricing** — Product image gallery, variant selector (Device Only, Carrying Pouch, Clinic Pack, Hospital Bundle), price, stock badge, quantity selector, Add to Cart button, WhatsApp Order button.
7. **Customer Reviews** — Star rating summary (average + distribution bar chart), list of approved reviews (paginated), "Write a Review" CTA (login required, verified purchase).
8. **FAQ** — Collapsible accordion: common questions about safety, reuse, hygiene, how long it lasts, where to buy.
9. **Related Products** — Infinity Pad cross-sell card.

---

#### Page 3: Infinity Pad Dedicated Product Page (`/products/infinity-pad`)

**Purpose:** Full brand storytelling + commerce page for the Infinity Reusable Pad.

**Sections:**
1. **Hero** — Product name, tagline ("Sustainable Protection. Every Cycle."), hero image, CTAs: "Shop Now" and "Our Story".
2. **The Problem** — "Disposable pads cost money every month. They fill landfills. Girls miss school because of period poverty." Emotional and data-backed.
3. **The Solution** — How the Infinity Pad is made: banana fibers, plastic waste, fabric scraps. Circular economy story with icons/illustrations. "Every pad you buy removes plastic from the environment."
4. **Impact Stats** — Animated counters: plastic waste saved per pad, cost savings vs disposable pads over 1 year, girls kept in school stat.
5. **Shop: Variants & Pricing** — Size selector (Regular, Heavy Flow, Teen), Style/design picker, Kit selector (Single · Starter Kit 3-pack · Full Cycle Kit 7-pack), Subscribe & Save toggle (select interval: 3 / 6 / 12 months, shows discounted price), quantity selector, Add to Cart / Subscribe button. WhatsApp Order button.
6. **How to Use & Care** — Step-by-step illustrated guide: how to wear, how to wash, how to dry, how to store.
7. **Customer Reviews** — Same structure as No Pain Pal page.
8. **FAQ** — Accordion: lifespan, washing instructions, sizes, materials, safety, environmental impact.
9. **Related Products** — No Pain Pal cross-sell card.

---

#### Page 4: Shop / All Products (`/shop`)

**Purpose:** General catalogue for users who want to browse all products.

**Sections:**
- Search bar
- Filter sidebar/panel: Category, Product Type (No Pain Pal / Infinity Pad), Price Range
- Sort dropdown: Newest · Price Low–High · Price High–Low · Best Rated
- Product grid: each card shows image, product name, variant label, price, star rating, Add to Cart button
- Pagination

---

#### Page 5: About Page (`/about`)

**Purpose:** Full brand story, mission, values, impact, materials origin, team, and partners.

**Sections:**
1. **Page Hero** — "About A.S. Rajah Infinity Innovations" with brand image.
2. **Our Story** — Full narrative of how the company started, the problem it saw, and why it builds what it builds.
3. **Mission & Vision** — Two clearly styled blocks.
4. **Our Values** — Icon grid: Sustainability · Empowerment · Innovation · Affordability · Community.
5. **Social Impact** — Detailed breakdown of each impact pillar with statistics and illustrations: menstrual poverty reduction, plastic waste diverted, girls in school, communities reached, circular economy model.
6. **The Materials Story** — How the Infinity Pad is made from banana fibers, plastic waste, and fabric scraps. Photo or illustration of the production process. "Nothing goes to waste."
7. **Our Team** — Cards for each team member: photo, name, title/role, short bio. Editable from admin.
8. **Partners & Certifications** — Logo grid of partner organisations and certifications. Editable from admin.
9. **CTA Strip** — "Ready to make a difference? Shop our products." Two CTA buttons.

---

#### Page 6: Resources Page (`/resources`)

**Purpose:** Educational blog hub for menstrual health, pain management, sustainability, and community stories. Builds SEO authority and community engagement.

**Sections:**
1. **Page Hero** — "Resources — Learn, Grow, Advocate"
2. **Category Filter Tabs** — All · Menstrual Health · Pain Relief · Sustainability · Community Stories · News & Updates
3. **Featured Article** — Large card with full-width thumbnail, category badge, title, excerpt, author, date, read time, Read More button.
4. **Article Grid** — Paginated grid (9 per page) of article cards: thumbnail, category badge, title, excerpt (2 lines), author avatar + name, date, read time.
5. **Search Bar** — Full-text search across article titles and excerpts.
6. **Newsletter Widget** — Inline or sidebar: "Get our latest articles in your inbox."

---

#### Page 7: Single Resource / Blog Post (`/resources/:slug`)

**Purpose:** Full article reading experience with engagement features.

**Sections:**
1. Article header: title, category badge, author avatar + name + bio link, publish date, estimated read time, featured image.
2. Article body: fully rendered TipTap rich text (headings, bold/italic, images, links, blockquote, lists).
3. **Social Share Bar** — WhatsApp · Twitter/X · Facebook · Copy Link. Sticky on desktop scroll.
4. **Engagement / Comments Section:**
   - Heading: "Join the conversation"
   - Registered users: comment form (textarea + submit)
   - Guests: "Login or register to leave a comment" prompt
   - Comments list: avatar, name, date, comment body, 👍 Like button (toggle, one per user)
   - Comments are moderated — only approved comments show publicly
   - If admin has disabled comments for this article, show "Comments are closed for this article"
5. **Author Bio Box** — Author photo, name, role, short bio at the bottom of the article.
6. **Related Articles** — 3 cards based on same category or tags.
7. **CTA Strip** — "Enjoyed this article? Try our products."

---

#### Page 8: Contact Page (`/contact`)

**Sections:**
1. Contact form: name, email, phone, subject (dropdown: General Enquiry · Order Support · Partnership · Press · Other), message textarea. On submit: stored in `contact_messages` table, auto-reply email sent to user.
2. Direct contact info: email, phone, WhatsApp button.
3. Social media links.
4. Office address.

---

#### Page 9: Cart Page (`/cart`)
- Cart items with product image, name, variant, quantity stepper, remove button
- Order summary: subtotal, estimated shipping, coupon code input, total
- Proceed to Checkout CTA
- Empty cart state with product suggestions

---

#### Page 10: Checkout Page (`/checkout`)
- Step 1: Contact info (email, phone)
- Step 2: Shipping address (new or saved)
- Step 3: Payment (Paystack or Flutterwave popup/redirect, based on admin setting)
- Order review panel before payment confirmation
- Guest and logged-in customer flows both supported

---

#### Page 11: Order Confirmation (`/order/confirmation`)
- Order number, itemised summary, estimated delivery timeframe
- "What happens next" steps
- Social share prompt

---

#### Page 12: Customer Account Pages (`/account/*`)
- `/account/dashboard` — summary of recent orders, active subscriptions
- `/account/orders` — full order history list
- `/account/orders/:id` — order detail with current status and tracking info
- `/account/subscriptions` — view/pause/cancel Subscribe & Save subscriptions
- `/account/addresses` — add/edit/delete saved addresses
- `/account/profile` — edit name, email, phone, password
- `/account/reviews` — reviews the customer has written

---

#### Page 13: Auth Pages
- `/login` — email + password, remember me, forgot password link
- `/register` — name, email, phone, password, confirm password
- `/forgot-password` — email input, sends reset link
- `/reset-password` — new password + confirm (from email link)

---

## ADMIN DASHBOARD — FULL FEATURE LIST

The admin dashboard is a **separate React SPA** at `/admin`. Fully role-gated. Never accessible to regular customers.

### Admin Home
- KPI cards: Total Revenue (today / this week / this month), Total Orders, New Customers today, Active Subscriptions, Low Stock Alerts, Unread Contact Messages
- Recent Orders table (last 10 orders, quick status update inline)
- Revenue line chart (last 30 days, filterable by product type)
- Top-Selling Products widget
- Pending blog comments count badge
- Pending reviews count badge

### Product Management (Super Admin + Inventory Manager)
- Product list: search, filter by type (No Pain Pal / Infinity Pad), filter by status
- Add / Edit / Delete products
- Product type field determines which dedicated product page it appears on AND shop listing
- Product variants: size, style, colour — each with SKU, price, stock qty, low-stock threshold
- Product images: multi-upload, drag-to-reorder, alt text per image
- Product categories and tags
- Enable / Disable (toggle storefront visibility without deleting)
- FAQ management per product: add/edit/delete/reorder FAQ items
- Social Impact metric per product: label (e.g. "plastic diverted per unit") and value — used for homepage counter calculation

### Order Management (Super Admin + Sales Manager)
- Orders list: filter by status, date range, payment gateway, product type, customer search
- Order detail: customer info, line items, payment status, payment reference, shipping address
- Update order status: Pending → Processing → Shipped → Delivered → Cancelled
- Add tracking number and courier name
- Manual order creation (phone / WhatsApp orders)
- Refund processing via gateway API
- Download invoice as PDF
- Bulk status update
- Export orders to CSV

### Inventory Management (Super Admin + Inventory Manager)
- Stock level per product and variant
- Set/update low-stock threshold per variant
- Automated email + SMS alert to Inventory Manager when threshold is breached
- Manual stock adjustment with reason note
- Stock adjustment log: timestamp, admin user, quantity before/after, reason
- Export inventory report to CSV

### Customer Management (Super Admin + Sales Manager)
- Customer list: name, email, phone, registration date, order count, total spend, subscription status
- Customer detail: full order history, addresses, active subscriptions, reviews, contact messages from that customer
- Flag / Block / Unblock customers
- Export customer list to CSV

### Subscription Management (Super Admin + Sales Manager)
- List all subscriptions with filters: status (active / paused / cancelled), product, interval
- Subscription detail: customer, product variant, interval, next billing date, billing history log, gateway
- Manually trigger billing cycle
- Cancel or pause on behalf of customer
- Subscription analytics: MRR, active count, churn rate

### Blog / CMS (Super Admin)
- Article list: search, filter by category, status, author
- Create / Edit / Delete articles
- Rich text editor (TipTap): headings, bold, italic, images (upload), links, embed, blockquote, ordered/unordered lists
- Article fields: title, slug (auto-generated, editable), excerpt, featured image, category, tags, author
- Status: Draft · Published · Scheduled (with publish date/time)
- SEO fields: meta title, meta description, OG image
- Toggle: Enable / Disable comments per article
- Category management: create/edit/delete blog categories
- Tag management: create/edit/delete tags

### Comments Moderation (Super Admin + Sales Manager)
- List all pending comments: article title, commenter name, comment excerpt, date
- Approve, Reject, Delete
- View like count on each comment
- Flag abusive comments

### Reviews Management (Super Admin + Sales Manager)
- List pending reviews: product name, customer name, rating, excerpt, order reference, date
- Approve, Reject
- Verified Purchase badge auto-applied when order reference confirmed

### Contact Messages (Super Admin + Sales Manager)
- List all submissions: filter by subject, status (Unread / Read / Replied), date
- Message detail: full message, customer info
- Reply (sends email to customer, logs reply in system)
- Mark as Resolved

### Team Management (Super Admin)
- Add / Edit / Delete team member cards shown on About page
- Fields: name, role/title, photo upload, bio, display order, visibility toggle

### Partners & Certifications (Super Admin)
- Add / Edit / Delete partner logos and certification badges for About page
- Fields: name, logo upload, website URL, display order, visibility toggle

### Social Impact Counter (Super Admin)
- Edit the four counter values shown on Homepage
- Fields: label, value, icon selection, display order

### Newsletter Subscribers (Super Admin)
- View all signups with email and date
- Export to CSV

### Reports & Analytics (Super Admin)
- **Sales Report:** revenue by date range, by product, by category — bar/line charts + table
- **Orders Report:** volume, status breakdown, average order value
- **Customer Report:** new vs returning, top customers by spend
- **Subscription Report:** MRR, churn rate, subscriptions by interval
- **Abandoned Cart Report:** cart count, email sent count, SMS sent count, recovery rate, recovered revenue
- **Blog Report:** article view count, comment count per article, top articles by views
- **Contact Report:** message volume by subject, average response time
- Export all reports to CSV

### Settings (Super Admin only)
- Store info: name, logo, favicon, tagline, address, support email, phone
- Payment gateways: Paystack public + secret keys, Flutterwave public + secret keys, active gateway toggle
- Notification settings: email templates (order confirmation, subscription reminder, abandoned cart, password reset), SMS sender ID
- Tax settings: VAT % per state/region
- Shipping settings: flat rate per state/region, free shipping threshold
- Admin user management: create, edit, deactivate admin accounts, assign roles
- Audit Log viewer: all admin actions, timestamp, admin user, action description, old/new values

---

## DATABASE SCHEMA — KEY ENTITIES

Design and document the full relational schema. At minimum include all these tables:

- `users` — id, name, email, phone, password, email_verified_at, is_blocked, timestamps
- `admin_users` — id, name, email, password, role (super_admin | sales_manager | inventory_manager), photo, is_active, timestamps
- `products` — id, name, slug, short_description, full_description, type (no_pain_pal | infinity_pad), category, is_active, impact_metric_label, impact_metric_value_per_unit, timestamps
- `product_variants` — id, product_id, label, sku, price, stock_quantity, low_stock_threshold, timestamps
- `product_images` — id, product_id, url, alt_text, sort_order
- `product_faqs` — id, product_id, question, answer, sort_order
- `orders` — id, user_id (nullable), order_number, status, subtotal, discount, tax, shipping, total, payment_gateway, payment_reference, payment_status, tracking_number, courier, notes, timestamps
- `order_items` — id, order_id, product_variant_id, quantity, unit_price, subtotal
- `addresses` — id, user_id, label, street, city, state, country, is_default
- `coupons` — id, code, type (percent | fixed), value, min_order, usage_limit, used_count, expires_at, is_active
- `subscriptions` — id, user_id, product_variant_id, interval_months, status (active | paused | cancelled), next_billing_date, payment_gateway, gateway_subscription_id, timestamps
- `subscription_billing_logs` — id, subscription_id, amount, status, gateway_reference, attempted_at
- `cart_items` — id, session_id / user_id, product_variant_id, quantity, timestamps
- `reviews` — id, user_id, product_id, order_id, rating, body, status (pending | approved | rejected), timestamps
- `blog_posts` — id, admin_user_id, title, slug, excerpt, body, category_id, status (draft | published | scheduled), published_at, featured_image, meta_title, meta_description, og_image, comments_enabled, view_count, timestamps
- `blog_categories` — id, name, slug
- `blog_tags` — id, name, slug + pivot `blog_post_tags`
- `blog_comments` — id, blog_post_id, user_id, body, status (pending | approved | rejected), like_count, timestamps
- `blog_comment_likes` — id, blog_comment_id, user_id, timestamps
- `inventory_logs` — id, product_variant_id, admin_user_id, change_type (manual | order | return), quantity_before, quantity_after, note, timestamps
- `abandoned_carts` — id, user_id / session_id, email, cart_snapshot (JSON), email_sent_at, sms_sent_at, recovered_at
- `contact_messages` — id, name, email, phone, subject, body, status (unread | read | replied), admin_reply, replied_at, timestamps
- `newsletter_subscribers` — id, email, subscribed_at, is_active
- `team_members` — id, name, role_title, photo, bio, sort_order, is_visible, timestamps
- `partners` — id, name, logo_url, website_url, sort_order, is_visible
- `social_impact_counters` — id, label, value, icon, sort_order
- `audit_logs` — id, admin_user_id, action, model_type, model_id, old_values (JSON), new_values (JSON), ip_address, timestamps
- `notifications_log` — id, type (email | sms), recipient, subject, body, status, sent_at

---

## DEVELOPMENT PHASES & SPRINTS

Structure the work into **4 phases with 1-week sprints**. Each sprint must include: sprint number, name, goals, granular tasks, deliverables, acceptance criteria, and dependencies.

### Phase 1 — Foundation & Core Storefront (Sprints 1–5)
- **Sprint 1:** Project scaffolding — Laravel + React + MySQL, Sanctum auth, all core DB migrations, environment config, deployment pipeline skeleton
- **Sprint 2:** Product backend (CRUD API for products, variants, images, FAQs) + Admin product management UI
- **Sprint 3:** Public storefront — Homepage (all sections), No Pain Pal product page (all sections), Infinity Pad product page (all sections), Shop/listing page
- **Sprint 4:** About page, Resources listing page, Single blog post page with comments + likes, Contact page, Admin blog/CMS UI
- **Sprint 5:** Cart, Checkout, Paystack integration, Flutterwave integration, Order confirmation page, Admin order management UI

**Phase 1 exit criteria:** A visitor can read about the company and products in full, add to cart, checkout with real payment, and receive confirmation. Admin can manage products and orders.

### Phase 2 — Accounts, Automation & Engagement (Sprints 6–9)
- **Sprint 6:** Customer registration/login, profile, order history, address management, account dashboard
- **Sprint 7:** Subscribe & Save engine — subscription creation at checkout, recurring billing via Paystack + Flutterwave, retry logic, customer self-service (pause/cancel/change interval), billing reminder notifications
- **Sprint 8:** Abandoned cart recovery (2hr email, 24hr SMS), inventory low-stock alerts, newsletter capture + admin export, contact message management in admin
- **Sprint 9:** Reviews system (submit, moderate, display), blog comment moderation UI, admin reports (all 7 report types), social impact counter admin management, team + partners management

### Phase 3 — B2B / NGO Wholesale Portal (Sprints 10–12)
- **Sprint 10:** Wholesale account type, NGO pricing tiers (different price tables per tier), password-protected wholesale portal section
- **Sprint 11:** Bulk order flow, wholesale invoice PDF generation, wholesale order management in admin dashboard
- **Sprint 12:** Wholesale Subscribe & Save / standing order feature, wholesale reporting, multi-currency groundwork (data model only, no live conversion)

### Phase 4 — Polish, Performance & Launch (Sprint 13)
- SEO: meta tags on all public pages, sitemap.xml, robots.txt, OG images
- Mobile performance audit: test on 3G equivalent, optimise images (WebP), lazy loading
- Security hardening: rate limiting on auth and API endpoints, CSRF review, webhook signature audit, SQL injection audit
- Staging-to-production deployment runbook
- Admin training documentation (written guide + screen recordings)
- Go-live checklist + post-launch monitoring setup (error logging, uptime alert)

---

## PRD STRUCTURE TO FOLLOW

For each feature and page, write:
1. **Feature / Page Name**
2. **User Story** ("As a [role], I want to [action] so that [benefit]")
3. **Functional Requirements** (numbered, testable)
4. **Non-Functional Requirements** (performance, security, accessibility)
5. **API Endpoints** (method, route, request body, response shape)
6. **Database tables affected**
7. **Acceptance Criteria** (Given / When / Then format)
8. **Out of Scope** (what this feature explicitly does NOT cover)

---

## PROJECT TRACKER STRUCTURE

Produce the tracker as a markdown table:

| Phase | Sprint | Sprint Name | Task ID | Task Description | Role/Owner | Estimated Hours | Dependencies | Status | Acceptance Criteria |
|---|---|---|---|---|---|---|---|---|---|

Status values: `Not Started` | `In Progress` | `Blocked` | `Done`
Owner values: `Backend Dev` | `Frontend Dev` | `Full Stack` | `DevOps` | `QA`

---

## OUTPUT FORMAT

Produce all three deliverables in sequence:

```
# 1. PRODUCT REQUIREMENTS DOCUMENT (PRD)
...

# 2. IMPLEMENTATION ROADMAP
...

# 3. PROJECT TRACKER
...
```

Be exhaustive. Do not truncate. Every page, every feature, and every sprint must appear in full. Do not write "and so on" or "similar to above." If the output is long, continue until complete.

---

## CONSTRAINTS & NOTES

- Platform must be **mobile-first**, optimised for low-bandwidth African mobile networks
- All monetary values in **Nigerian Naira (NGN)** by default; multi-currency groundwork in Phase 3 only
- SMS provider: **Termii** (Nigerian preferred) — use official HTTP API wrapper
- All emails and SMS must go through **Laravel Queues** — never synchronous
- WhatsApp button is a `wa.me` deep-link — no WhatsApp Business API required
- Every admin action must write to the `audit_logs` table
- Passwords: bcrypt only, never plain text
- All payment webhooks must verify gateway signatures before processing any order update
- Blog comment likes: toggle model, one like per user per comment, stored in `blog_comment_likes`
- Social impact counter values are manually updated by Super Admin in Phase 1; automatic calculation from order data is Phase 2
- No Pain Pal and Infinity Pad each have a dedicated brand page AND appear in the general `/shop` listing — both must be built
- No AI chatbot (future — Package 3)
- No cycle/period tracker (future scope)
- No affiliate/agent management (future scope)



  • In  resources/js/pages/products/infinity-pads.tsx , you'll see things like  href="https://instagram.com/your-infinity-pads-handle"  and  @infinitypads_placeholder .
  • In  resources/js/pages/products/no-pain-pal.tsx , you'll see things like  href="https://instagram.com/your-nopainpal-handle"  and  @nopainpal_placeholder .

  Just replace those with your exact URLs and @ handles, and you are good to go!