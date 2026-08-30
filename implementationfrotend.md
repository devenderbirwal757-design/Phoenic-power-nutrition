# Phoenix Power Nutrition — Frontend Implementation Plan

## 1. Purpose and Scope

This document defines the frontend implementation for Phoenix Power Nutrition.

The Phase 1 MVP is a responsive, high-converting landing page and product showcase. Its purpose is to help visitors discover supplement categories, explore approved products, and contact the physical store through WhatsApp, phone, or Google Maps directions.

The MVP is not an e-commerce website. Do not implement a cart, checkout, payments, accounts, inventory, admin UI, database, product-detail routes, or a complex backend during this phase.

### Primary outcomes

1. Generate WhatsApp enquiries.
2. Generate click-to-call actions.
3. Generate store-direction requests and physical visits.
4. Showcase approved product categories and the PPN own-product range.
5. Create a premium, mobile-first, fast, accessible, local-business presence.

## 2. Locked Technology Decisions

| Area | Decision |
|---|---|
| Framework | Next.js with App Router |
| Language | TypeScript with strict mode enabled |
| UI | React components with server components by default |
| Styling | Tailwind CSS |
| Icons | Lucide React |
| Images | Next.js Image with optimized local/client-approved media |
| Deployment | Render (static site) — see `render.yaml` |
| MVP content | Centralized typed local data modules |
| Analytics | Event-ready abstraction; no provider until approved |
| Future data source | Read-only backend API after Phase 2 backend rollout |

Use native Next.js and browser capabilities before adding dependencies. Do not add a component library, animation framework, carousel package, state-management framework, form library, map embed, or analytics SDK unless a defined requirement cannot be met otherwise.

## 3. Content and Product Rules

### 3.1 Non-negotiable publication rules

Never fabricate or imply unverified:

- Product prices, discounts, availability, ingredients, nutritional facts, certifications, ratings, or benefits.
- Medical treatment, health outcomes, detoxification, guaranteed weight change, or disease-prevention claims.
- Customer reviews, testimonials, customer photos, transformations, or social-feed content.
- Brand partnerships, manufacturer status, authorized distribution, authenticity guarantees, or best-price claims.

When approved content is unavailable, use a clear editable placeholder or omit the field.

Products without approved pricing must show:

```text
Ask for price
```

### 3.2 Business constants

Store business information in one typed configuration module.

| Field | Value |
|---|---|
| Business name | Phoenix Power Nutrition |
| Address | Bhapra Road, Samalkha, Panipat, Haryana, India |
| Phone / WhatsApp | +91 7027102329 |
| WhatsApp base URL | `https://wa.me/917027102329` |
| Phone URL | `tel:+917027102329` |
| Hours | 24/7 Open |
| Instagram handle | @phoenix_power_nutrition7 |
| Facebook handle | @phoenix_power_nutrition7 |

Instagram, Facebook, and exact Google Maps location URLs must remain configurable and require client verification before launch.

### 3.3 Initial PPN own products

Feature these products distinctly:

1. PPN Super Weight Gain.
2. PPN Whey Protein.
3. PPN Liver Detox.

Use product image and description placeholders until client-approved content is available. Do not infer ingredients, formulations, manufacturing details, or health effects from product names.

## 4. Frontend Architecture

### 4.1 Application structure

```text
app/
  layout.tsx                    # Root layout, fonts, metadata defaults
  page.tsx                      # Landing-page composition
  privacy/page.tsx              # Placeholder privacy policy
  terms/page.tsx                # Placeholder terms
  robots.ts                     # Robots configuration
  sitemap.ts                    # Sitemap configuration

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
    badge.tsx
    section-heading.tsx

data/
  business.ts
  categories.ts
  products.ts
  reviews.ts
  navigation.ts

lib/
  whatsapp.ts
  maps.ts
  analytics.ts
  utils.ts

types/
  business.ts
  category.ts
  product.ts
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

### 4.2 Component rules

- Use server components unless browser state, browser APIs, or event handling are needed.
- Limit client components to the mobile menu, product filtering/search, and future approved analytics events.
- Render all business content from data/config modules rather than scattering string literals across sections.
- Keep components small, typed, reusable, and focused on one responsibility.
- Avoid giant page components and avoid passing excessive prop chains.
- Use semantic HTML before ARIA attributes.

### 4.3 Typed local data model

```ts
type Product = {
  id: string
  slug: string
  name: string
  brand?: string
  categoryId: string
  description?: string
  image?: { src: string; alt: string }
  priceLabel?: string
  availabilityLabel?: string
  isFeatured?: boolean
  isPpnProduct?: boolean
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

Product cards must default to `Ask for price` when `priceLabel` is absent. Approved reviews only are rendered; otherwise display the defined transparent placeholder state.

## 5. Page and Section Implementation

### 5.1 Navigation

Build a sticky header containing:

- Logo/wordmark.
- Home.
- Products.
- Categories.
- Why Us.
- Reviews.
- Contact.
- Primary “WhatsApp Us” CTA.

Desktop navigation scrolls to semantic section IDs. Mobile navigation uses a compact accessible menu. Ensure anchor targets account for the sticky header and never hide section headings.

### 5.2 Hero

Required content:

- Local context: Samalkha · Panipat.
- H1: Phoenix Power Nutrition.
- Approved supporting copy for protein, supplements, vitamins, and fitness nutrition.
- Primary CTA: Explore Products.
- Secondary CTA: WhatsApp Us.
- Supporting Call Now action.
- Address/hours summary: Bhapra Road, Samalkha, Panipat · Open 24/7.

Use a premium dark composition with client-provided, licensed, or approved generated imagery. Do not use fake packaging, unsupported athlete claims, or transformation imagery.

### 5.3 Trust bar

Render compact icon/label items using supported information only:

- Local Supplement Store.
- Nutrition & Fitness Categories.
- Phoenix Power Nutrition Range.
- WhatsApp Enquiries.
- 24/7 Open.
- Samalkha, Panipat.

### 5.4 Categories

Render cards from centralized category data:

- Weight Gain.
- Weight Loss.
- Whey Protein.
- Vitamins.
- Fitness Supplements.
- PPN Products.

Each card includes an image/placeholder, name, concise safe description, and View Products action. Selecting a category scrolls to product discovery and activates the matching filter.

### 5.5 Product discovery and featured products

Implement a lightweight client-side product discovery component with:

- Category filter chips.
- PPN-only filter.
- Optional bounded text search labeled “Search supplements…”.
- Clear selected state and reset behavior.
- Empty state: “No matching products are currently shown. Contact us for availability.”

Product cards contain image/placeholder, name, brand, category, safe short description, price label, optional approved availability label, WhatsApp enquiry action, and call action.

Do not add product-detail pages, pagination, advanced search, live inventory, or sorting rules in the MVP.

### 5.6 PPN product range

Build a visually distinct section titled “Phoenix Power Nutrition Range.”

It renders the three initial PPN products from the same typed product data model, filtered by `isPpnProduct`. Each card offers product-specific WhatsApp enquiry and call actions.

### 5.7 Why Us, reviews, and social

Why Us may use only the approved factual points:

- Wide nutrition and supplement category selection.
- Local Samalkha/Panipat location.
- PPN product range.
- Direct WhatsApp and phone contact.
- Easy directions.
- 24/7 availability.

The reviews section renders approved reviews from data. With no approved records, show the client-visible placeholder stating that approved customer reviews will be added later.

The social section uses configurable links to the verified Instagram and Facebook profiles. Do not embed or imitate a social feed.

### 5.8 Contact, final CTA, and footer

Show the business name, address, phone, WhatsApp, 24/7 hours, Call Now, WhatsApp, and Get Directions.

Use a lightweight configurable Google Maps search/place URL. Do not embed a map during MVP unless the client explicitly approves it after a performance review.

The final CTA must repeat WhatsApp and Call actions. The footer must include business information, quick links, categories, social links, Privacy placeholder, Terms placeholder, and copyright.

## 6. WhatsApp, Phone, and Directions Integration

Create all action URLs through centralized utilities.

### WhatsApp

```text
https://wa.me/917027102329?text={encodedMessage}
```

General message:

```text
Hi Phoenix Power Nutrition, I would like to know more about your products.
```

Product message:

```text
Hi Phoenix Power Nutrition, I am interested in {productName}. Please share the current price and availability.
```

Requirements:

- URL-encode every message.
- Include the selected product name for product card CTAs.
- Keep templates configurable in `data/business.ts`.
- Use descriptive analytics context values such as `hero`, `product-card`, `contact`, and `final-cta`.

### Phone

```text
tel:+917027102329
```

### Directions

Create the URL from a configurable map/place URL. Confirm the exact Google Business Profile or pinned map location with the client before production launch.

## 7. Design System

### 7.1 Visual direction

The design combines premium fitness branding, a modern supplement-store feel, and local-store accessibility.

- Dark premium foundation.
- Restrained athletic-lime CTA accent.
- Bold athletic display typography and highly readable body typography.
- Strong imagery, clean spacing, refined cards, and limited glass effects.
- No overuse of neon, gradients, animations, or decorative effects.

### 7.2 Design tokens

| Token | Value / use |
|---|---|
| Background | `#0B0D0E` deep charcoal |
| Surface | `#14181A` elevated panel |
| Muted surface | `#1D2326` secondary panel |
| Primary text | `#F5F7F5` |
| Secondary text | `#B7C0BC` |
| Accent | `#C7F23A` athletic lime |
| Accent hover | `#AFDD25` |
| Border | `#2D3534` |
| Radius | 16–20 px cards; 10–14 px buttons |
| Spacing | 4, 8, 12, 16, 24, 32, 48, 64, 96, 128 px |

Recommended typography:

- Heading/display: Barlow Condensed or Oswald.
- Body/UI: Inter or Manrope.
- Load only required weights through framework font optimization.

### 7.3 Responsive behavior

| Breakpoint | Range |
|---|---|
| Mobile | `<640px` |
| Small tablet | `640–767px` |
| Tablet | `768–1023px` |
| Desktop | `1024–1279px` |
| Large desktop | `1280px+` |

Mobile requirements:

- Minimum practical 44×44 px tap targets.
- A fixed bottom action bar with WhatsApp and Call only.
- Page bottom padding so the action bar hides no content.
- No competing floating WhatsApp button.
- Product cards stack cleanly and CTA labels remain readable.

### 7.4 Motion

- Use short 150–250 ms opacity, transform, and color transitions.
- Support `prefers-reduced-motion`.
- Do not use auto-rotating carousels, scroll-jacking, parallax, or autoplaying video.

## 8. SEO, Accessibility, and Performance

### 8.1 SEO

Implement:

- A unique homepage title: `Phoenix Power Nutrition | Supplements, Protein & Vitamins in Samalkha`.
- Natural meta description from the PRD.
- One H1 and logical H2 section headings.
- Accurate Open Graph and Twitter/X metadata.
- Canonical URL after the production domain is known.
- `robots.ts` and `sitemap.ts`.
- Semantic HTML and descriptive image alt text.
- Verified LocalBusiness structured data only.

Do not add Product schema without accurate product data. Do not add aggregate rating/review schema without genuine eligible reviews.

### 8.2 Accessibility

- Use semantic landmarks: header, nav, main, section, footer.
- Keep a logical heading hierarchy.
- Ensure all controls are keyboard reachable with visible focus states.
- Maintain practical WCAG AA contrast.
- Give controls accessible labels; do not rely on icons or color alone.
- Use meaningful alt text; decorative images use empty alt text.
- Use ARIA only where semantic elements cannot express required behavior.
- Ensure menu behavior and filter state are accessible to screen readers.

### 8.3 Performance

- Optimize product/category/store images with Next.js Image.
- Use supplied dimensions or aspect-ratio containers to prevent layout shift.
- Prioritize only the hero visual; lazy-load below-the-fold media.
- Serve WebP/AVIF where supported.
- Limit external scripts, fonts, and dependencies.
- Avoid social embeds and map embeds by default.
- Keep client-side JavaScript limited to real interactive needs.
- Validate Lighthouse and Core Web Vitals before launch.

## 9. Analytics Readiness

Do not install an analytics provider until the client approves one. Create a lightweight no-op tracking abstraction that can later connect to Vercel Web Analytics, Plausible, or another approved provider.

Prepare these events:

```text
whatsapp_click
call_click
directions_click
product_enquiry_click
category_filter_click
product_card_view
instagram_click
facebook_click
mobile_action_bar_click
```

Include only non-sensitive context such as CTA location, product ID/name, or category ID. Do not send phone numbers, messages, or sensitive user data through analytics events.

## 10. Future Backend Migration

The MVP reads local typed data. After the Phase 2 backend in `implementationbackend.md` is complete:

1. Import approved local business, category, product, review, and social data into MongoDB.
2. Verify public API content matches the approved local data exactly.
3. Replace data-module reads with cached read-only API fetches.
4. Preserve the frontend types/contracts and component interfaces where possible.
5. Keep the UI free of API-specific business logic.
6. Retain local data only as a controlled rollback source during migration.
7. Remove fallback content only after monitoring and client sign-off.

Do not build the admin interface, database client, or backend API into the Phase 1 frontend.

## 11. Implementation Order

1. Initialize Next.js, TypeScript strict mode, Tailwind, and only essential dependencies.
2. Add project structure, typed models, and centralized business/category/product/review/navigation data.
3. Establish the global design system, fonts, colors, spacing, components, focus states, and layout utilities.
4. Build root layout, metadata defaults, sticky navigation, accessible mobile menu, and mobile action bar.
5. Build the hero and trust-information bar.
6. Build category cards/grid and category-to-filter behavior.
7. Build product cards, product grid, filters, optional search, empty state, and shared contact utilities.
8. Build the visually distinct PPN product range.
9. Build Why Us, approved-reviews/placeholder, and social sections.
10. Build contact, directions, final CTA, footer, Privacy placeholder, and Terms placeholder.
11. Add SEO metadata, sitemap, robots, and verified LocalBusiness schema.
12. Add approved analytics abstraction/events if required.
13. Complete responsive, accessibility, performance, cross-browser, and real-device testing.
14. Deploy preview to Render, complete content/client verification, then deploy production.

After every phase:

1. Run the project.
2. Check browser/runtime errors.
3. Run linting, type checking, tests, and production build scripts available in `package.json`.
4. Verify the changed behavior on mobile and desktop widths.
5. Fix errors before advancing.
6. Report changed files, checks run, and missing client information.

## 12. Test Plan

### Functional testing

- Navigation anchor links and sticky-header offset.
- Mobile menu open/close and keyboard behavior.
- General WhatsApp CTA URL and message.
- Product enquiry WhatsApp CTA with the correct product name.
- Click-to-call URL.
- Directions link.
- Social links with safe external-link behavior.
- Category filter, PPN filter, search, reset, and empty state.
- Product-card fallback for missing price, image, description, and availability.
- Review placeholder when no approved reviews are present.

### Responsive testing

- Small iPhone viewport.
- Typical Android viewport.
- Tablet portrait and landscape.
- Laptop.
- Desktop and large desktop.
- Verify no horizontal overflow at all tested widths.

### Accessibility testing

- Keyboard-only navigation and focus order.
- Visible focus state for every interactive control.
- Menu focus management and escape behavior.
- Contrast review.
- Heading and landmark review with a screen reader.
- Reduced-motion preference behavior.
- Fixed mobile action bar does not cover content or controls.

### Performance testing

- Lighthouse mobile and desktop audit.
- Slow-network initial-load check.
- Layout-shift check for images and fonts.
- Bundle/dependency review.
- Verify below-the-fold images lazy-load.

### Browser testing

- Chrome.
- Safari.
- Firefox.
- Edge.

## 13. Acceptance Criteria

### WhatsApp

Given a visitor clicks a general WhatsApp action, when the link opens, then it targets `+91 7027102329` with the configured general enquiry message.

Given a visitor clicks a product enquiry action, when the link opens, then its message includes the selected product name and asks for current price and availability.

### Calls and directions

Given a visitor clicks Call Now, when their device supports calling, then the dialer opens for `+91 7027102329`.

Given a visitor clicks Get Directions, when the action opens, then the configured maps destination is used.

### Product content

Given a product does not have client-approved pricing, when its card displays, then it shows `Ask for price` and no fabricated amount or discount.

Given product details are unavailable, when a card renders, then it omits or clearly marks the field as editable without inventing product claims.

### Reviews

Given no approved reviews exist, when the review section displays, then it shows an honest placeholder and no fabricated testimonials.

### Responsive experience

Given the site is viewed at a supported width, when it renders, then no horizontal scrolling occurs and all primary CTAs remain visible and usable.

### Accessibility

Given a keyboard-only visitor navigates the page, when they tab through interactive elements, then each is reachable, visible in focus, and operable.

### SEO and performance

Given the production site is crawled, then it has accurate metadata, one H1, semantic section hierarchy, sitemap, robots configuration, and verified structured data only.

Given the production build is audited, then image optimization, restrained JavaScript, and stable layout produce strong Lighthouse results without sacrificing essential functionality.

## 14. Client Information Required Before Production

- Final logo and any brand guidelines.
- Final domain name.
- Client-approved product names, categories, brands, safe descriptions, price policy, and availability policy.
- PPN product pack shots, labels, and approved descriptions.
- Licensed or client-provided category, hero, and store imagery.
- Exact Google Maps pin/Google Business Profile URL.
- Verified Instagram and Facebook URLs.
- Genuine customer reviews with permission to publish.
- Privacy Policy and Terms text.
- Confirmation that 24/7 Open is correct for public display.
- Decision on analytics provider and privacy/consent requirements.

## 15. Definition of Done

The frontend MVP is complete only when:

- [ ] All required landing-page sections are present and polished.
- [ ] Mobile, tablet, desktop, and large-desktop layouts have no horizontal overflow.
- [ ] WhatsApp, Call, Directions, Instagram, and Facebook actions are correct and tested on real mobile devices.
- [ ] Product-specific WhatsApp messages include the selected product name.
- [ ] PPN Super Weight Gain, PPN Whey Protein, and PPN Liver Detox are displayed distinctly.
- [ ] No fabricated prices, discounts, health claims, product facts, reviews, ratings, or certifications are present.
- [ ] Content comes from centralized typed data modules.
- [ ] Missing prices display `Ask for price`.
- [ ] Keyboard navigation, contrast, focus states, semantic structure, image alt text, and reduced-motion behavior meet practical WCAG AA expectations.
- [ ] Images, fonts, and JavaScript are optimized for good Core Web Vitals.
- [ ] SEO metadata, sitemap, robots, canonical setup, and verified LocalBusiness schema are complete.
- [ ] Linting, type checks, tests, and production build pass without errors.
- [ ] The client has approved all live content, photos, policies, social links, map destination, and store details.
- [ ] Render production deployment and post-launch checks are complete.
