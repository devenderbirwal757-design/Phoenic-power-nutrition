# Phoenix Power Nutrition — Product Requirements Document

## 1. Executive Summary

Phoenix Power Nutrition requires a premium, mobile-first website that showcases supplements and its own PPN product range while converting visitors into WhatsApp enquiries, phone calls, and physical store visits.

The MVP is a fast, SEO-ready landing page and product showcase—not an e-commerce store. It must use centralized content data so it can later expand into an admin-managed catalog and full e-commerce system without a rewrite.

Primary conversion: WhatsApp enquiry  
Secondary conversion: phone call  
Third conversion: Google Maps directions/store visit

## 2. Business Overview

| Item | Details |
|---|---|
| Business | Phoenix Power Nutrition |
| Category | Sports nutrition, supplements, vitamins, fitness nutrition |
| Address | Bhapra Road, Samalkha, Panipat, Haryana, India |
| Phone / WhatsApp | 7027102329 |
| Hours | 24/7 Open |
| Instagram | @phoenix_power_nutrition7 |
| Facebook | @phoenix_power_nutrition7 |
| Own products | PPN Super Weight Gain, PPN Whey Protein, PPN Liver Detox |

The business serves local customers who prefer discussing products, price, and availability before purchasing in-store.

## 3. Problem Statement

Phoenix Power Nutrition needs a credible digital storefront that:

- Makes the business easy to discover locally.
- Clearly communicates available nutrition categories.
- Highlights the PPN private-label product range.
- Lets mobile visitors contact the store in one tap.
- Builds enough trust for visitors to enquire or visit.
- Avoids the complexity and operational cost of an e-commerce system at MVP stage.

## 4. Goals

1. Increase WhatsApp enquiries.
2. Increase click-to-call actions.
3. Increase store-direction requests and visits.
4. Present a premium, trustworthy brand experience.
5. Showcase product categories and selected products.
6. Give PPN-branded products distinct visibility.
7. Support local SEO for Samalkha and Panipat searches.
8. Establish a maintainable foundation for future CMS/admin and e-commerce features.

## 5. Non-Goals

The MVP must not include:

- Online payments.
- Cart or checkout.
- Customer accounts.
- Authentication.
- Inventory tracking.
- Order management.
- Admin panel.
- Database.
- Product reviews fabricated by the site.
- Live Instagram feed scraping/embedding.
- Unsupported health, nutrition, certification, or pricing claims.

## 6. Target Users

### Primary users

- Gym-goers and fitness enthusiasts.
- Beginners exploring supplements.
- Customers seeking weight-gain products.
- Customers seeking weight-management products.
- Customers looking for whey, protein, vitamins, or gym supplements.
- Athletes.
- Customers local to Samalkha and Panipat.
- Mobile users arriving via Instagram, WhatsApp, Google, or shared links.

### Secondary users

- People searching “supplement store in Samalkha.”
- People looking for protein supplements in Panipat.
- Visitors comparing local supplement stores.
- Family members purchasing nutrition products for others.

## 7. User Personas

| Persona | Need | Preferred action |
|---|---|---|
| Fitness beginner | Wants help choosing an appropriate product | WhatsApp enquiry |
| Serious gym-goer | Wants availability of a known product category | Browse category, call |
| Local walk-in customer | Wants store location and hours | Get directions |
| PPN product prospect | Wants to learn about the PPN range | Product-specific WhatsApp enquiry |
| Health-conscious shopper | Wants vitamins/general nutrition options | Browse, enquire, visit |

## 8. User Journeys

### Journey A: Instagram visitor

Instagram profile/link → landing page → hero understanding → browse PPN range or categories → WhatsApp enquiry → store discussion → offline purchase.

### Journey B: Google local-search visitor

Google search → landing page → confirms Samalkha/Panipat location and 24/7 availability → product category → enquiry or directions → visit store.

### Journey C: Product-specific visitor

Shared product link/future product page → product details → “Ask about price & availability” → WhatsApp opens with product name → store responds.

### Journey D: High-intent mobile visitor

Landing page → sticky mobile action bar → taps WhatsApp or Call → direct contact without browsing further.

## 9. Information Architecture

### MVP hierarchy

```text
Home
├── Hero
├── Trust / quick information
├── Categories
├── Lightweight product discovery
├── Featured products
├── PPN product range
├── Why choose us
├── Reviews placeholder
├── Social links
├── Contact / location
├── Final CTA
└── Footer
```

### Future hierarchy

```text
Home
Products
├── Category pages
├── Brand pages
└── Product detail pages
About / Store
Reviews
Contact
Admin (protected)
E-commerce (future)
```

## 10. Sitemap

### MVP

- `/` — Single landing page.
- `/privacy` — Placeholder policy page.
- `/terms` — Placeholder terms page.
- `/robots.txt`
- `/sitemap.xml`

### Future

- `/products`
- `/products/[slug]`
- `/categories/[slug]`
- `/brands/[slug]`
- `/about`
- `/contact`
- `/admin/*`
- `/cart`
- `/checkout`
- `/account/*`

## 11. Complete Page and Section Requirements

### 11.1 Sticky navigation

Include:

- Phoenix Power Nutrition logo/wordmark.
- Home.
- Products.
- Categories.
- Why Us.
- Reviews.
- Contact.
- Primary CTA: “WhatsApp Us”.

Desktop navigation may scroll smoothly to sections. On mobile, use a compact menu plus a prominent contact action.

Requirements:

- Sticky header with readable contrast.
- Accessible mobile menu.
- Active/focus states.
- Smooth anchor navigation without hiding headings beneath the sticky header.
- No horizontal overflow.

### 11.2 Hero

Purpose: explain the offer instantly and produce the first conversion opportunity.

Recommended content:

- Eyebrow: “Samalkha · Panipat”
- H1: “Phoenix Power Nutrition”
- Supporting statement: “Protein, supplements, vitamins and fitness nutrition—easy to explore, easy to ask about.”
- Optional tagline: “Fuel Your Strength. Find What Fits Your Routine.”
- Primary CTA: “Explore Products”
- Secondary CTA: “WhatsApp Us”
- Tertiary text action: “Call Now”
- Supporting location/hours: “Bhapra Road, Samalkha, Panipat · Open 24/7”

Visual direction:

- Premium dark backdrop.
- High-quality licensed/client-provided fitness or supplement imagery.
- Product-led composition where real PPN imagery exists.
- Avoid unsupported visual claims, fake jars, fake labels, athlete transformations, or “before/after” imagery.

### 11.3 Trust / quick information bar

Use supported facts only:

- Local Supplement Store
- Nutrition & Fitness Categories
- Phoenix Power Nutrition Range
- WhatsApp Enquiries
- 24/7 Open
- Samalkha, Panipat

Use concise icon-plus-label items. This section must remain compact on mobile.

### 11.4 Product categories

Initial categories:

| Category | Suggested description |
|---|---|
| Weight Gain | Browse nutrition products for weight-gain goals. |
| Weight Loss | Explore weight-management product options. |
| Whey Protein | Whey and protein supplement options. |
| Vitamins | Vitamins and general nutrition products. |
| Fitness Supplements | Pre-workout, post-workout, minerals, and other fitness nutrition. |
| PPN Products | Explore the Phoenix Power Nutrition range. |

Each category card requires:

- Category visual/image placeholder.
- Name.
- Short description.
- “View Products” CTA.
- Keyboard-accessible interaction.
- Category-specific filtered product display or scroll target.

### 11.5 Product discovery and filtering

The MVP includes lightweight client-side discovery only.

Features:

- Category filter chips or segmented controls.
- PPN-only filter.
- Optional lightweight text search labeled “Search supplements…”.
- Clear selected-filter state.
- Empty state: “No matching products are currently shown. Contact us for availability.”
- No advanced search engine, ranking system, faceting, pagination, or inventory integration.

### 11.6 Featured products

Cards support:

- Product image or clearly marked image placeholder.
- Product name.
- Brand.
- Category.
- Short editable description.
- Price field only when supplied.
- Default price state: “Ask for price”.
- Availability text only when supplied.
- “Enquire on WhatsApp”.
- “Call”.

Product cards must never display invented prices, discounts, nutritional details, medical benefits, ratings, or availability.

### 11.7 PPN own products

Heading: “Phoenix Power Nutrition Range”  
Supporting copy: “Explore products from the Phoenix Power Nutrition range. Contact us for current price and availability.”

Initial product records:

1. PPN Super Weight Gain — Category: Weight Gain
2. PPN Whey Protein — Category: Whey Protein
3. PPN Liver Detox — Category: General Health / editable category placeholder

Requirements:

- Visually differentiated section with a refined accent background or framed layout.
- Product image placeholders until approved PPN product photography is supplied.
- Editable short description placeholders.
- Product-specific WhatsApp and call CTA.
- No claims about formula, ingredients, efficacy, medical detoxification, certification, manufacturing, or distribution.

### 11.8 Why choose Phoenix Power Nutrition

Supported points:

- Wide nutrition and supplement category selection.
- Local store in Samalkha/Panipat.
- Phoenix Power Nutrition product range.
- Direct WhatsApp enquiries.
- Direct phone support.
- Easy store visit and directions.
- Open 24/7.

Avoid claims about authenticity, lowest prices, medical recommendations, guaranteed results, exclusive brand relationships, or verified product quality until substantiated.

### 11.9 Customer reviews

Requirements:

- Section heading: “Customer Reviews”.
- Show an intentional empty/placeholder state until genuine review approval is provided.
- Example message: “Customer reviews will be added here as they are approved for publication.”
- Do not use fictional names, ratings, images, or testimonials.
- Future-ready `Review` data model.

### 11.10 Social proof

Include attractive social CTA cards/links:

- Instagram: `@phoenix_power_nutrition7`
- Facebook: `@phoenix_power_nutrition7`

Requirements:

- Open external links safely in a new tab where appropriate.
- Use `rel="noopener noreferrer"` for external target links.
- Do not simulate a social feed.
- Verify exact public profile URLs with the client before launch.

### 11.11 Contact and store section

Show:

- Phoenix Power Nutrition.
- Bhapra Road, Samalkha, Panipat, Haryana, India.
- Phone: 7027102329.
- WhatsApp: 7027102329.
- Hours: 24/7 Open.
- Call Now.
- WhatsApp.
- Get Directions.

Directions should initially use a lightweight Google Maps search link using the confirmed business address. Embed a map only after assessing performance and confirming the exact pinned location.

### 11.12 Final CTA

Suggested content:

- Heading: “Looking for the right supplement?”
- Supporting copy: “Message or call Phoenix Power Nutrition for current price and availability.”
- Buttons: “WhatsApp Us” and “Call Now”.

### 11.13 Footer

Include:

- Brand.
- Address.
- Phone and WhatsApp.
- Business hours.
- Instagram/Facebook links.
- Quick anchor links.
- Product categories.
- Privacy Policy placeholder.
- Terms placeholder.
- Copyright notice.

## 12. Functional Requirements

| ID | Requirement |
|---|---|
| FR-01 | All primary CTAs must open WhatsApp, phone dialer, or directions as intended. |
| FR-02 | Product enquiry CTAs must include the selected product name in the WhatsApp message. |
| FR-03 | Category controls must filter or scroll users to matching products. |
| FR-04 | The navigation must work on mobile, tablet, and desktop. |
| FR-05 | Content must come from centralized configuration/data files. |
| FR-06 | Product cards must handle missing price, image, description, and availability safely. |
| FR-07 | Social links must be configurable. |
| FR-08 | Reviews must render only approved real records; otherwise show a placeholder state. |
| FR-09 | Directions must open a maps destination based on the configured address/place URL. |
| FR-10 | Mobile must provide persistent, uncluttered WhatsApp and call access. |
| FR-11 | Conversion interactions must be instrumentable for analytics. |
| FR-12 | All sections must remain usable without JavaScript where reasonably possible; primary contact links must always work. |

## 13. Non-Functional Requirements

- Mobile-first responsive design.
- WCAG AA-oriented contrast and interaction design.
- Strong Core Web Vitals.
- No horizontal scrolling at any viewport.
- Minimal client-side JavaScript.
- Fast initial loading on mobile connections.
- Semantic HTML and progressive enhancement.
- Strict TypeScript.
- No console, lint, or type errors.
- Maintainable component and content architecture.
- Supported modern browsers: Chrome, Safari, Firefox, Edge.

## 14. UI/UX Requirements

The visual identity should combine premium sports nutrition branding with approachable local-store accessibility.

Principles:

- Dark, refined base rather than a generic black gym template.
- One strong, high-contrast accent color.
- Bold but readable athletic display typography.
- Calm supporting typography for clarity.
- Spacious visual rhythm.
- Product imagery as the primary visual proof.
- One clear primary action per area.
- Subtle motion only.
- Obvious touch targets: minimum 44×44 px practical target.
- Persistent mobile conversion access via one fixed bottom bar containing WhatsApp and Call. Do not also add a competing floating WhatsApp button.

## 15. Design System

### Color palette

Suggested direction; validate final colors during design implementation:

| Token | Suggested usage |
|---|---|
| `background` | Deep charcoal / near-black `#0B0D0E` |
| `surface` | Elevated charcoal `#14181A` |
| `surface-muted` | Secondary panel `#1D2326` |
| `text-primary` | Near-white `#F5F7F5` |
| `text-secondary` | Soft gray `#B7C0BC` |
| `accent` | Athletic lime `#C7F23A` |
| `accent-hover` | Darker lime `#AFDD25` |
| `border` | Subtle gray-green `#2D3534` |
| `danger` | Reserved for errors only, not decoration |

The lime accent provides strong CTA visibility while avoiding excessive neon treatment.

### Typography

Recommended font pairing:

- Display/headings: `Barlow Condensed` or `Oswald`.
- Body/UI: `Inter` or `Manrope`.

Use locally optimized or framework-optimized font loading. Do not load many font weights.

Suggested scale:

| Token | Mobile | Desktop |
|---|---:|---:|
| Display/H1 | 40–48 px | 64–80 px |
| H2 | 28–34 px | 42–52 px |
| H3 | 20–24 px | 26–30 px |
| Body | 16 px | 16–18 px |
| Small/meta | 13–14 px | 14 px |

### Layout

- Base spacing scale: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128 px.
- Content width: approximately 1200–1280 px maximum.
- Mobile side padding: 16–20 px.
- Desktop side padding: 32–48 px.
- Card radius: 16–20 px.
- Button radius: 10–14 px.
- Use restrained shadows and subtle borders.

### Breakpoints

- Mobile: `<640px`
- Small tablet: `640–767px`
- Tablet: `768–1023px`
- Desktop: `1024–1279px`
- Large desktop: `1280px+`

### Motion

- Transition duration: typically 150–250 ms.
- Prefer opacity, transform, and color transitions.
- Respect `prefers-reduced-motion`.
- Avoid auto-playing carousels, parallax, large video backgrounds, and scroll-jacking.

## 16. Product Data Model

The MVP uses local typed data, not a database.

```ts
type Product = {
  id: string
  slug: string
  name: string
  brand?: string
  categoryId: string
  description?: string
  image?: {
    src: string
    alt: string
  }
  priceLabel?: string // e.g. "Ask for price" or client-provided price
  availabilityLabel?: string
  isFeatured?: boolean
  isPpnProduct?: boolean
  whatsappMessage?: string
  status: "active" | "draft"
}

type Category = {
  id: string
  slug: string
  name: string
  description: string
  image?: { src: string; alt: string }
  featured?: boolean
}

type Review = {
  id: string
  customerName: string
  text: string
  rating?: number
  image?: { src: string; alt: string }
  status: "approved" | "draft"
}
```

Rules:

- `priceLabel` defaults to “Ask for price” if omitted.
- No numeric pricing should be entered unless client-approved.
- Data must not embed unverified claims.
- Every image requires meaningful alternative text.
- Products can be added by creating one structured record rather than changing multiple components.

## 17. WhatsApp and Call Integration

### WhatsApp

Use the India country code:

```text
https://wa.me/917027102329?text={encodedMessage}
```

Default general message:

```text
Hi Phoenix Power Nutrition, I would like to know more about your products.
```

Product-specific message template:

```text
Hi Phoenix Power Nutrition, I am interested in {productName}. Please share the current price and availability.
```

Requirements:

- Message templates must be configurable in one file.
- Properly URL-encode all messages.
- Open WhatsApp in the appropriate app/web experience.
- Track CTA context, such as hero, product card, final CTA, or contact section.

### Call

```text
tel:+917027102329
```

### Directions

Use a configurable Google Maps search/place URL. Confirm the exact Google Business Profile listing or map pin before production launch.

## 18. SEO Requirements

### Recommended homepage SEO

| Item | Recommended copy |
|---|---|
| Title | Phoenix Power Nutrition \| Supplements, Protein & Vitamins in Samalkha |
| Meta description | Explore protein, weight gain, weight management, vitamins and fitness nutrition at Phoenix Power Nutrition in Samalkha, Panipat. Contact us on WhatsApp or call for price and availability. |
| H1 | Phoenix Power Nutrition |
| Open Graph title | Phoenix Power Nutrition — Supplements & Fitness Nutrition in Samalkha |
| Open Graph description | Explore nutrition categories and the Phoenix Power Nutrition range. Contact us for current price and availability. |

### Heading structure

- One H1: Phoenix Power Nutrition.
- H2: Explore Nutrition Categories.
- H2: Featured Products.
- H2: Phoenix Power Nutrition Range.
- H2: Why Choose Phoenix Power Nutrition.
- H2: Customer Reviews.
- H2: Visit or Contact Us.

### Technical SEO

- Semantic HTML.
- Accurate title, description, canonical placeholder, Open Graph, and Twitter/X metadata.
- `robots.txt`.
- `sitemap.xml`.
- Descriptive image alt text.
- Clean future URLs based on slugs.
- Avoid keyword stuffing.
- Add local-business structured data only with verified information.
- Use `LocalBusiness` / appropriate local store schema containing name, address, phone, hours, and social URLs once verified.
- Do not add `Product` structured data unless accurate price, availability, and other required fields are available.
- Do not add aggregate review markup unless reviews are genuine and eligible.

## 19. Accessibility Requirements

- Semantic landmarks: header, nav, main, section, footer.
- Correct heading hierarchy.
- Keyboard-operable navigation, filters, buttons, and mobile menu.
- Visible focus indicators.
- Sufficient contrast, including text over images.
- Buttons and links have clear accessible names.
- Icons are decorative only where text labels already communicate function.
- Images use meaningful alt text; purely decorative visuals use empty alt text.
- No information conveyed by color alone.
- Respect reduced motion preference.
- Use ARIA only when semantic HTML cannot express required behavior.
- Ensure sticky/fixed mobile action bar does not obscure page content.

## 20. Performance Requirements

Targets:

- Excellent mobile experience on standard cellular connections.
- Avoid unnecessary dependencies.
- Optimize images using modern formats such as WebP/AVIF where supported.
- Use responsive image sizing and explicit dimensions to prevent layout shift.
- Lazy-load below-the-fold images.
- Keep hero media optimized and correctly prioritized.
- Use font optimization and limited font weights.
- Avoid embedded social feeds and heavy map embeds by default.
- Avoid animation libraries unless a clear value exists.
- Verify Lighthouse performance, accessibility, SEO, and best practices before launch.

## 21. Security Requirements

### MVP

- No secrets in client-side code.
- No fake environment-variable dependency.
- Validate any future form data server-side.
- Escape/sanitize any externally managed content before rendering.
- Use framework defaults that protect against XSS.
- Use safe external links with `noopener noreferrer`.
- Use HTTPS in production.
- Set appropriate security headers through platform/framework configuration when deployed.

### Future

- Rate-limit enquiry endpoints.
- CAPTCHA or bot protection if spam emerges.
- Secure authenticated admin access.
- Role-based authorization.
- Server-side validation on all write APIs.
- Restrict and validate image uploads.
- Audit logging for sensitive admin actions.

## 22. Analytics Requirements

MVP should be architected for event tracking, but should not introduce heavy analytics infrastructure unnecessarily.

Recommended approach:

- Start with privacy-conscious analytics such as Vercel Web Analytics, Plausible, or Google Analytics only if the client accepts the applicable consent/privacy requirements.
- Use a small tracking abstraction so vendor changes do not affect components.

Track:

- `whatsapp_click`
- `call_click`
- `directions_click`
- `product_enquiry_click`
- `category_filter_click`
- `product_card_view`
- `instagram_click`
- `facebook_click`
- `mobile_action_bar_click`

Recommended event properties:

- CTA placement.
- Product ID/name where applicable.
- Category ID where applicable.
- Device type if analytics provider supports it.

## 23. Technical Architecture

### MVP architecture

```text
Next.js app
├── Server-rendered page shell and SEO metadata
├── Typed local content/configuration
├── Reusable presentational components
├── Minimal client-side interaction
│   ├── mobile navigation
│   └── product filters/search
└── External action links
    ├── WhatsApp
    ├── phone
    ├── maps
    └── social profiles
```

Key architectural decision: the page reads business data, categories, products, reviews, links, and CTA templates from centralized typed modules. Components receive data as props and do not own business content.

This makes a future migration from local files to an API/database straightforward.

## 24. Recommended Tech Stack

| Area | Recommendation | Reason |
|---|---|---|
| Framework | Next.js, App Router | SEO, performance, deployment, future API/admin support |
| Language | TypeScript strict mode | Safer content/data and maintainable components |
| UI | React | Component architecture and ecosystem |
| Styling | Tailwind CSS | Fast, consistent responsive development |
| Components | Custom lightweight components; optionally shadcn/ui selectively | Avoid unnecessary dependency weight |
| Icons | Lucide React | Accessible, consistent, lightweight icon system |
| Images | Next.js Image | Responsive optimization and layout stability |
| Deployment | Render (static site) | Simple static hosting + GitHub auto-deploy; see `render.yaml` |
| MVP data | Typed local TypeScript/JSON data modules | No database complexity before required |
| Analytics | Vercel Web Analytics or Plausible/GA later | Low operational overhead |

Do not add Supabase, Prisma, authentication, a database, or payment tooling during MVP.

## 25. Recommended Project Structure

```text
app/
  layout.tsx              # Global metadata, fonts, root layout
  page.tsx                # Home page composition
  privacy/page.tsx        # Placeholder privacy page
  terms/page.tsx          # Placeholder terms page
  robots.ts               # Robots configuration
  sitemap.ts              # Sitemap configuration

components/
  layout/
    navbar.tsx
    footer.tsx
    mobile-action-bar.tsx
  sections/
    hero.tsx
    trust-bar.tsx
    category-grid.tsx
    featured-products.tsx
    ppn-products.tsx
    why-choose-us.tsx
    reviews.tsx
    social-section.tsx
    contact-section.tsx
    final-cta.tsx
  product/
    product-card.tsx
    product-grid.tsx
    product-filters.tsx
  ui/
    button.tsx
    section-heading.tsx
    badge.tsx

data/
  business.ts             # Address, contact, hours, CTA templates
  categories.ts
  products.ts
  reviews.ts
  navigation.ts

lib/
  whatsapp.ts             # URL/message builder
  maps.ts                 # Directions link builder
  analytics.ts            # Optional tracking abstraction
  utils.ts

types/
  business.ts
  product.ts
  category.ts
  review.ts

public/
  images/
    products/
    categories/
    store/
    placeholders/

styles/
  globals.css
```

This organization separates business content, UI rendering, reusable utilities, and future API/domain types.

## 26. MVP Scope

| Capability | MVP |
|---|---|
| Responsive landing page | Yes |
| Premium visual system | Yes |
| Navigation and anchors | Yes |
| Categories | Yes |
| Featured product showcase | Yes |
| PPN product showcase | Yes |
| Lightweight client filtering | Yes |
| WhatsApp / phone / directions | Yes |
| Reviews placeholder / approved reviews | Yes |
| Social links | Yes |
| SEO foundation | Yes |
| Local-business schema with verified data | Yes |
| Analytics-ready architecture | Yes |
| Product detail pages | Later |
| Admin panel | No |
| Database | No |
| Cart, checkout, payments | No |
| Customer accounts | No |
| Inventory | No |
| Order management | No |

## 27. Future Roadmap

### Phase 1 — MVP

Premium lead-generation website with local SEO, product showcase, PPN range, and direct contact conversion paths.

### Phase 2 — Content Management

Dependencies: stable MVP content model and content ownership process.

Add:

- Protected admin access.
- Product/category/brand management.
- Review management.
- Homepage banners and content management.
- Social/business setting management.
- Image upload workflow.

### Phase 3 — Business Management

Dependencies: admin, database, authenticated roles.

Add:

- Enquiry records and status tracking.
- Inventory.
- Offers.
- Analytics dashboard.
- SEO content controls.
- Lead source attribution.

### Phase 4 — E-commerce

Dependencies: accurate product catalog, price model, stock policy, tax/delivery policy, payment provider, legal terms.

Add:

- Product details and variants.
- Cart and checkout.
- Payments.
- Orders and customer accounts.
- Delivery or store pickup.
- Tracking.
- Coupons and wishlist.

## 28. Future Admin Panel UX

Proposed admin navigation:

| Area | Future capability |
|---|---|
| Dashboard | Enquiry, traffic, conversion, inventory and order summaries |
| Products | Create, edit, archive, image, price, descriptions, variants |
| Categories | Manage category metadata and ordering |
| Brands | Manage brand information |
| Reviews | Approve, edit, publish, unpublish testimonials |
| Offers | Manage approved campaigns and homepage promotion blocks |
| Enquiries | View and update WhatsApp/form-derived enquiries |
| Customers | View customer records where consented/appropriate |
| Orders | Process and update e-commerce orders |
| Inventory | Stock levels, low-stock settings, purchase information |
| Analytics | Conversion and campaign performance |
| SEO | Page metadata, schema fields, redirects, canonical controls |
| Settings | Store information, social links, CTAs, policies, user roles |

The admin must use role-based access and preserve an audit trail for sensitive changes.

## 29. Future E-commerce

Potential future capabilities:

- Product detail pages.
- Product variants such as flavor/size only when client data exists.
- Cart.
- Checkout.
- Payment gateway.
- Delivery or store pickup.
- Orders.
- Customer accounts.
- Coupons.
- Wishlist.
- Inventory integration.
- Order tracking.

These features must remain out of MVP because they introduce operational complexity, data accuracy obligations, payment/security requirements, and support needs.

## 30. Future Database Design

### Core entities

| Entity | Purpose |
|---|---|
| Category | Product grouping |
| Brand | Product brand data |
| Product | Catalog record |
| ProductVariant | Future size/flavor/pack option |
| ProductImage | Ordered product media |
| Review | Approved customer feedback |
| Enquiry | Lead captured from site/future form |
| Offer | Future promotional content |
| SiteSettings | Business details, CTA templates, global SEO |
| SocialLink | Social platforms and URLs |
| Admin | Admin account |
| Role | Permissions model |
| Customer | Future e-commerce customer |
| Order | Future transaction |
| OrderItem | Product/variant line items |
| InventoryRecord | Stock by product/variant |

### Relationships

```text
Category 1 ──── * Product
Brand    1 ──── * Product
Product  1 ──── * ProductVariant
Product  1 ──── * ProductImage
Customer 1 ──── * Order
Order    1 ──── * OrderItem
ProductVariant 1 ──── * OrderItem
ProductVariant 1 ──── 1 InventoryRecord
Admin/Role manage SiteSettings, Products, Reviews, Offers
```

The MVP local data types should map closely to these future entities, minimizing migration work.

## 31. Future API Architecture

These are future requirements only.

```text
GET    /api/products
GET    /api/products/:slug
POST   /api/products
PUT    /api/products/:id
DELETE /api/products/:id

GET    /api/categories
POST   /api/categories
PUT    /api/categories/:id
DELETE /api/categories/:id

GET    /api/brands
GET    /api/reviews
POST   /api/reviews
PUT    /api/reviews/:id
DELETE /api/reviews/:id

GET    /api/enquiries
POST   /api/enquiries
PUT    /api/enquiries/:id

GET    /api/offers
GET    /api/site-settings
PUT    /api/site-settings

POST   /api/uploads
```

Future e-commerce endpoints:

```text
POST /api/cart
POST /api/checkout
GET  /api/orders/:id
POST /api/payments/webhook
```

All future write endpoints require authentication, authorization, validation, rate limiting, and auditability.

## 32. Testing Strategy

### Functional testing

- Navigation anchors and mobile menu.
- Product filtering and search.
- Product-specific WhatsApp messages.
- General WhatsApp links.
- Click-to-call links.
- Maps/directions links.
- Social links.
- Empty review state.
- Missing product image/price handling.

### Responsive testing

- Small iPhone width.
- Typical Android width.
- Tablet portrait and landscape.
- Laptop.
- Desktop.
- Large desktop.

### Browser testing

- Chrome.
- Safari.
- Firefox.
- Edge.

### Accessibility testing

- Keyboard-only navigation.
- Focus visibility.
- Screen-reader landmark and label review.
- Color contrast.
- Reduced motion.
- Touch target sizing.

### Performance testing

- Lighthouse mobile and desktop.
- Core Web Vitals review.
- Image load and layout-shift checks.
- Slow-network testing.
- Bundle/dependency review.

## 33. Acceptance Criteria

### Navigation

Given a visitor is on any viewport, when they use the navigation, then they can reach the requested section without broken links, obscured headings, or horizontal overflow.

### Mobile navigation

Given a visitor is on mobile, when they open the menu, then navigation choices are readable, keyboard accessible, closable, and do not trap focus incorrectly.

### Hero CTA

Given a visitor taps “Explore Products,” when activated, then the product/category discovery area is brought into view.

### General WhatsApp CTA

Given a visitor clicks “WhatsApp Us,” when activated, then WhatsApp opens for `+91 7027102329` with a configured general enquiry message.

### Product enquiry CTA

Given a visitor clicks Enquire for a product, when WhatsApp opens, then the composed message includes that product’s name and asks for current price and availability.

### Call CTA

Given a visitor clicks “Call Now,” when activated on a supported device, then the dialer opens with `+91 7027102329`.

### Directions CTA

Given a visitor clicks “Get Directions,” when activated, then Google Maps or the maps application opens using the configured store location/directions URL.

### Categories

Given a visitor selects a category, when the selection is made, then only relevant products are shown or the relevant product grouping is reached, with a clear selected state.

### Product cards

Given a product does not have client-provided pricing, when its card renders, then it displays “Ask for price” and never a fabricated amount.

### PPN products

Given a visitor reaches the PPN section, then PPN Super Weight Gain, PPN Whey Protein, and PPN Liver Detox are visibly distinct and each has enquiry and call actions.

### Reviews

Given no approved reviews exist, when the review section renders, then it displays a transparent placeholder state and does not fabricate testimonials.

### Accessibility

Given keyboard-only use, when a visitor tabs through interactive controls, then every action is reachable and has a visible focus state.

### Responsive layout

Given any supported device width, when the website renders, then no horizontal scrolling occurs and CTAs remain usable.

### SEO

Given the homepage is crawled, then it contains a unique title, meta description, one H1, semantic heading hierarchy, robots configuration, sitemap, and accurate structured data only.

### Performance

Given a production build is tested, then images are optimized, below-the-fold assets are deferred where appropriate, and no avoidable heavy library or render-blocking asset is present.

## 34. Deployment Strategy

1. Create a source-control repository.
2. Use preview deployments for each implementation phase.
3. Deploy production through Render (static site) — see `render.yaml`.
4. Connect the final verified domain.
5. Configure canonical URL after domain confirmation.
6. Verify HTTPS.
7. Submit sitemap to Google Search Console after launch.
8. Configure analytics only after client approval and privacy review.
9. Verify phone, WhatsApp, social, and directions links on real mobile devices.
10. Monitor real enquiries and improve CTA placement based on data.

MVP does not require environment variables unless an analytics provider or future API introduces them. If needed later, use `.env.local` and commit only `.env.example`.

## 35. Content Requirements

### Client-provided content needed before production

- Approved logo/wordmark.
- Product photography.
- PPN product pack shots and approved labels.
- Product names, brands, categories, descriptions.
- Accurate price/availability policy.
- Confirmed social profile URLs.
- Exact Google Maps pin/Google Business Profile.
- Approved customer reviews and permission to publish.
- Store exterior/interior imagery.
- Approved legal text for Privacy Policy and Terms.
- Any verified disclaimers or product cautions.
- Domain name.
- Brand palette/preferences if available.

### Content rules

- Never create unsupported product facts.
- Never create testimonials.
- Never claim medical treatment or guaranteed outcomes.
- Never use fake price reductions.
- Use clear placeholders for missing content.
- Keep all editable content in centralized data files.

### Health disclaimer

Use a general, legally reviewed statement such as:

> Product information on this website is provided for general informational purposes and is not medical advice. For individual health concerns, consult a qualified healthcare professional.

Final wording should be reviewed by the business owner and, where needed, legal counsel.

## 36. Image Requirements

| Image type | MVP need | Source preference |
|---|---|---|
| PPN product images | Essential | Client-provided pack shots |
| Featured product images | Important | Client/brand-approved assets |
| Category imagery | Helpful | Licensed stock, approved supplier assets, or generated visuals |
| Store photo | High trust value | Client-provided |
| Hero visual | Important | Licensed, generated, or client-provided |
| Review avatars | Optional | Only with customer consent |

Requirements:

- Use modern formats where possible.
- Maintain consistent visual treatment and cropping.
- Provide descriptive alt text.
- Do not use unlicensed images.
- Do not depict fake packaging that could misrepresent real products.
- Use neutral placeholders until approved imagery arrives.

## 37. Risks and Mitigations

| Risk | Mitigation |
|---|---|
| Missing product information | Use placeholders and centralized editable records |
| Unverified health claims | Publish only client-approved factual content; use disclaimer |
| Poor mobile conversion | Persistent bottom WhatsApp/Call bar and clear CTAs |
| Slow website due to visuals | Optimize images; avoid embeds and heavy animation libraries |
| Unclear map location | Confirm Google Maps pin before launch |
| Fake or unapproved reviews | Use empty state until real approved reviews are supplied |
| Content scattered in code | Centralized typed configuration and data modules |
| Future e-commerce rewrite risk | Use domain-oriented data models and reusable components |
| Spam in future contact forms | Add server validation, rate limiting, and bot protection when forms exist |
| Social account mismatch | Confirm final public profile URLs before production |

## 38. Development Phases

1. Initialize the Next.js + TypeScript + Tailwind project with only essential dependencies.
2. Establish file structure, type definitions, and centralized business configuration.
3. Implement the design system: tokens, typography, layout, buttons, cards, focus states.
4. Build global layout, metadata shell, sticky navigation, and mobile action bar.
5. Build the hero and trust bar.
6. Create categories and category-card layout.
7. Create typed product data, product cards, filtering, and search.
8. Build the PPN product-range section.
9. Build Why Choose Us and approved-review/placeholder section.
10. Build social, contact, directions, final CTA, and footer.
11. Implement centralized WhatsApp, phone, and map link utilities.
12. Complete responsive behavior across breakpoints.
13. Add SEO metadata, sitemap, robots, and verified structured data.
14. Optimize images, fonts, and bundle size.
15. Perform accessibility audit and remediation.
16. Perform browser, device, link, and performance testing.
17. Deploy preview, complete client content review, then deploy production.

After every phase:

1. Run the project.
2. Check runtime errors.
3. Run lint and type checks.
4. Test the changed behavior.
5. Fix defects before proceeding.

## 39. Codex / Vibe Coding Instructions

Use Codex in small, bounded prompts. Each prompt should contain:

- The exact files/components in scope.
- The related PRD requirement IDs.
- Expected behavior and acceptance checks.
- Content rules, especially “do not invent product data.”
- A request to run lint/type checks after implementation.
- A restriction against unrelated refactors or dependency additions.

Recommended prompt sequence:

1. “Initialize the project only; do not build sections.”
2. “Create the type system and centralized business/category/product/review data files.”
3. “Create global design tokens and base layout.”
4. “Build the responsive Navbar and mobile action bar.”
5. “Build the Hero and Trust Bar.”
6. “Build categories from centralized category data.”
7. “Build ProductCard, ProductGrid, filters, and WhatsApp message utility.”
8. “Build the PPN range section from product data.”
9. “Build Why Choose Us and review placeholder components.”
10. “Build contact, social, footer, phone, and directions integration.”
11. “Add metadata, sitemap, robots, and schema using verified data only.”
12. “Audit responsiveness, accessibility, and performance.”
13. “Prepare production deployment configuration and launch checklist.”

Do not ask Codex to generate the entire application in one prompt. Review each phase before authorizing the next.

## 40. Definition of Done

The MVP is production-ready when:

- [ ] The site is fully responsive with no horizontal scrolling.
- [ ] Every required landing-page section is present.
- [ ] Brand, contact, address, hours, and social links are correct.
- [ ] WhatsApp opens `+91 7027102329`.
- [ ] Product enquiry messages include the correct product name.
- [ ] Phone actions open the correct dialer number.
- [ ] Directions link opens the confirmed store location.
- [ ] Product data is centralized and typed.
- [ ] Missing prices display “Ask for price.”
- [ ] No fabricated prices, claims, certifications, nutrition details, or reviews are present.
- [ ] PPN Super Weight Gain, PPN Whey Protein, and PPN Liver Detox are featured distinctly.
- [ ] Mobile WhatsApp/Call access is persistent but not cluttered.
- [ ] Navigation and filtering work via keyboard and touch.
- [ ] Focus states, contrast, semantic HTML, and image alt text meet practical WCAG AA expectations.
- [ ] Metadata, sitemap, robots, and verified local-business schema are implemented.
- [ ] Images are optimized and no unnecessary heavy embed/library is included.
- [ ] Lint, type checking, and production build complete without errors.
- [ ] CTA, social, and map links are tested on actual mobile devices.
- [ ] Client has approved all real copy, product images, policies, reviews, social URLs, and location details.
- [ ] The production domain is connected, HTTPS works, and post-launch checks are complete.

---

# A. Missing Client Information

Collect before production launch:

1. Logo files and brand guidelines, if any.
2. Final domain name.
3. Exact Google Maps business pin or Google Business Profile URL.
4. Verified Instagram and Facebook profile URLs.
5. Store exterior/interior photos.
6. Approved PPN product pack-shot images.
7. Product catalog with brand, category, image, short description, price policy, and availability policy.
8. Whether product prices may be publicly displayed.
9. Approved PPN product descriptions and legally safe claims.
10. Real customer reviews, ratings, images, and permission to publish.
11. Privacy Policy and Terms content.
12. Any required business registration/GST/legal disclosure details.
13. Preferred language support, if Hindi or bilingual content is needed later.
14. Analytics consent and preferred analytics provider.
15. Confirmation that “24/7 Open” is accurate for public display.

# B. MVP vs Future Feature Matrix

| Feature | MVP | Future |
|---|---:|---:|
| Landing page | Yes | Enhance |
| Categories/product showcase | Yes | Expand |
| PPN product range | Yes | Expand |
| WhatsApp/call/directions | Yes | Enhance tracking |
| Local SEO | Yes | Ongoing management |
| Typed local data | Yes | Migrate to CMS/database |
| Lightweight product filtering | Yes | Advanced catalog search |
| Reviews section | Approved reviews only | Admin moderation |
| Analytics-ready event model | Yes | Dashboard/reporting |
| Admin panel | No | Yes |
| Database | No | Yes |
| Product detail pages | No | Yes |
| Inventory | No | Yes |
| Enquiry dashboard | No | Yes |
| Cart/checkout | No | Yes |
| Payments | No | Yes |
| Accounts/orders | No | Yes |
| Coupons/wishlist | No | Yes |

# C. Recommended Development Order

1. Project setup.
2. Content types and centralized configuration.
3. Design system.
4. Layout/navigation/mobile contact bar.
5. Hero and trust information.
6. Categories.
7. Product data/cards/filtering.
8. PPN own-products section.
9. Why Us and reviews.
10. Social/contact/final CTA/footer.
11. WhatsApp/call/maps link verification.
12. Responsive QA.
13. SEO and schema.
14. Accessibility audit.
15. Performance optimization.
16. Browser/device testing.
17. Deployment and post-launch verification.

# D. Codex Prompt Strategy

Use one focused prompt per development phase. A good prompt format is:

```text
Implement Phase [number] of the Phoenix Power Nutrition PRD.

Scope:
- [Specific files/components]
- [Specific requirement IDs]

Requirements:
- Use existing centralized typed data.
- Do not invent product prices, claims, reviews, or nutritional facts.
- Keep the implementation mobile-first and accessible.
- Do not add dependencies unless required and explain why.
- Do not refactor unrelated files.

Verification:
- Run lint, type checking, and the relevant build/test command.
- Report changed files, checks run, and any remaining blockers.
```

This keeps work reviewable, reduces regressions, and lets each phase be independently tested before moving on.

# E. Definition of Done

- [ ] The responsive website is complete, polished, and has no horizontal scrolling.
- [ ] All planned sections and CTA paths work across supported devices and browsers.
- [ ] WhatsApp, call, social, and directions links are correct and tested on a phone.
- [ ] No unverified prices, health claims, specifications, ratings, reviews, or certifications are shown.
- [ ] Content is centralized, typed, and easy to update.
- [ ] Accessibility requirements are met in practical WCAG AA terms.
- [ ] SEO metadata, sitemap, robots, and verified local-business structured data are live.
- [ ] Images and fonts are optimized, and Lighthouse testing has been completed.
- [ ] Lint, types, and production build pass without errors.
- [ ] The client has signed off on final copy, imagery, product details, policies, and store information.
- [ ] The production domain, HTTPS, and monitoring/analytics choices are configured.
