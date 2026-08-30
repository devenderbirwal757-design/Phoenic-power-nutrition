# Phoenix Power Nutrition — Codex Project Guide

## Project context

Build Phoenix Power Nutrition as a premium, mobile-first supplement-store landing page and product showcase. The MVP is a lead-generation website—not an e-commerce application.

The complete product requirements are in [`prd.md`](./prd.md). Treat it as the authoritative product specification. If a task conflicts with the PRD, flag the conflict and ask for direction before proceeding.

## Product priorities

1. WhatsApp enquiries are the primary conversion.
2. Phone calls are the secondary conversion.
3. Store visits/directions are the third conversion.
4. Mobile usability, performance, accessibility, and local SEO come before visual embellishment.
5. The experience must feel premium but approachable as a local Samalkha/Panipat store.

## MVP boundaries

Implement only what is needed for the landing-page MVP unless the user explicitly expands scope.

Do include:

- Responsive navigation, hero, categories, product showcase, PPN range, trust/review/social/contact/final CTA/footer sections.
- Lightweight client-side product filtering/search.
- WhatsApp, phone, social, and directions links.
- SEO, accessibility, performance, and analytics-ready structure.
- Centralized typed local data/configuration.

Do not introduce:

- Cart, checkout, payment, orders, accounts, login, inventory, or wishlist.
- Admin panel, authentication, database, Prisma, Supabase, or a backend unless expressly requested.
- Complex search, CMS, unnecessary APIs, or heavy dependencies.

## Non-negotiable content rules

Never invent or imply unverified:

- Product prices, discounts, stock status, ingredients, nutrition facts, certifications, ratings, or product benefits.
- Medical or health claims, guaranteed outcomes, transformations, or treatment claims.
- Customer reviews, testimonials, profile photos, or social feeds.
- Store authorizations, partnerships, manufacturing claims, or “best price” claims.

When information is missing, use an explicit, editable placeholder or omit the field. Product cards without an approved price must show `Ask for price`.

Initial PPN products are exactly:

- PPN Super Weight Gain
- PPN Whey Protein
- PPN Liver Detox

Do not add product details beyond approved client content.

## Business constants

Keep these values centralized; do not repeat hard-coded business information across components.

| Field | Value |
|---|---|
| Business name | Phoenix Power Nutrition |
| Address | Bhapra Road, Samalkha, Panipat, Haryana, India |
| Phone | `+91 7027102329` |
| WhatsApp | `+91 7027102329` |
| WhatsApp URL base | `https://wa.me/917027102329` |
| Hours | 24/7 Open |
| Instagram handle | `@phoenix_power_nutrition7` |
| Facebook handle | `@phoenix_power_nutrition7` |

The exact Instagram, Facebook, and Google Maps profile URLs must remain configurable and be confirmed before production launch.

For product enquiries, build WhatsApp links through one utility. The configurable default message is:

```text
Hi Phoenix Power Nutrition, I am interested in {productName}. Please share the current price and availability.
```

URL-encode WhatsApp messages and use `tel:+917027102329` for calls.

## Technical direction

Use the stack specified by the PRD when initializing the project:

- Next.js with App Router.
- React and strict TypeScript.
- Tailwind CSS.
- Lucide icons when icons are needed.
- Native/framework capabilities before adding dependencies.

Favor server-rendered components. Use client components only for interactivity such as mobile navigation and product filtering. Keep components small, named clearly, typed, and reusable.

Centralize content in typed modules such as:

```text
data/business.ts
data/categories.ts
data/products.ts
data/reviews.ts
types/
lib/whatsapp.ts
lib/maps.ts
```

Do not create `.env` files unless a real secret or deployment-specific setting is required. Never expose secrets to client code. If variables become necessary, add `.env.example` with safe placeholder names only.

## Design and UX guardrails

- Design mobile-first; test small screens before desktop refinements.
- Use a dark premium base and restrained athletic-lime accent as described in `prd.md`.
- Maintain WCAG AA-oriented contrast and visible keyboard focus states.
- Use semantic HTML and meaningful alt text.
- Avoid horizontal overflow at all widths.
- Use one persistent mobile bottom action bar containing WhatsApp and Call; do not add a competing floating WhatsApp button.
- Use subtle, purposeful motion only and respect `prefers-reduced-motion`.
- Avoid excessive gradients, neon, glassmorphism, carousels, parallax, autoplaying media, and large animation libraries.
- Prefer a lightweight maps link over a map embed unless the user explicitly approves an embed.

## SEO and performance guardrails

- Preserve one H1 and a logical heading hierarchy.
- Implement accurate metadata, canonical configuration, Open Graph metadata, `robots`, and `sitemap` as the project reaches SEO work.
- Add LocalBusiness structured data only from confirmed business information.
- Do not add Product schema without accurate required product data.
- Do not add review/aggregate-rating schema without real eligible reviews.
- Use optimized, sized responsive images; lazy-load below-the-fold images.
- Limit fonts and font weights.
- Do not add analytics until requested/approved; keep CTA events easy to instrument.

## Implementation workflow

Before editing:

1. Read the relevant section of `prd.md`.
2. Inspect existing code, configuration, and nearby patterns.
3. State any assumption that would materially affect product behavior or scope.
4. Make the smallest coherent change that satisfies the task.

Preferred implementation sequence:

1. Initialize project and essential dependencies.
2. Establish typed data/configuration and design tokens.
3. Build global layout, navigation, and mobile action bar.
4. Build hero and trust bar.
5. Build categories.
6. Build product cards, product data, and filtering.
7. Build PPN range.
8. Build Why Us, reviews placeholder, social, contact, CTA, and footer.
9. Add WhatsApp/call/maps utilities and validate all links.
10. Complete responsive, SEO, accessibility, and performance work.
11. Test and prepare deployment.

Work in focused phases. Do not generate the entire site in one uncontrolled change. Do not perform unrelated refactors.

## Quality gates

After every implementation task:

1. Run the project’s relevant formatter, lint, type-check, test, and build commands when available.
2. Fix errors caused by the change before continuing.
3. Verify responsive behavior for the affected UI at mobile and desktop widths.
4. Verify keyboard access for new interactive controls.
5. Verify that all affected CTA URLs and labels are correct.
6. Report changed files, checks run, and any limitations or missing client information.

Detect the package manager from the repository lockfile. Do not assume command names; inspect `package.json` first. Prefer the existing project scripts rather than inventing commands.

## Definition of acceptable completion

Do not mark a task complete if it introduces fabricated business content, TypeScript/lint/build errors, inaccessible interactive controls, broken CTA links, visual overflow, or requirements outside MVP scope.

For production-readiness work, use the Definition of Done in `prd.md` as the final acceptance checklist.
