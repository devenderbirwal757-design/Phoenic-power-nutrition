# Phoenix Power Nutrition — Backend Implementation Plan

## 1. Purpose and Scope

This document defines the future backend architecture for Phoenix Power Nutrition.

The public MVP remains a static, lead-generation Next.js website using typed local data. It must not gain a database, admin panel, checkout, payment flow, cart, or inventory system during MVP development.

Backend implementation begins in **Phase 2** when the business needs owner-managed products, categories, reviews, offers, images, and site content. The architecture also reserves a safe path to future e-commerce without implementing it now.

### Primary backend outcomes

1. Allow the business owner to manage approved website content securely.
2. Provide a reliable public API for published catalog and website content.
3. Store optional, consent-based customer enquiries.
4. Secure product and store media uploads.
5. Keep future e-commerce possible without overbuilding it early.

## 2. Locked Technology Decisions

| Area | Decision |
|---|---|
| Repository model | Monorepo with independently deployable web and API applications |
| Website | Next.js application in `apps/web` |
| API | NestJS with Fastify in `apps/api` |
| API style | Versioned REST under `/api/v1` |
| API documentation | OpenAPI/Swagger generated from DTOs |
| Database | MongoDB Atlas |
| MongoDB integration | NestJS Mongoose module |
| Media | Cloudinary |
| Authentication | One owner account using email/password and JWT cookies |
| Password hashing | Argon2 |
| API hosting | Render, deployed as a Docker-based web service |
| Enquiry alerts | Dashboard only; no email or WhatsApp notification automation |
| Future e-commerce | Architecture and data-model preparation only |

## 3. Repository Structure

When Phase 2 starts, organize the repository as follows:

```text
apps/
  web/                         # Existing Next.js public website
  api/                         # NestJS/Fastify backend
    src/
      main.ts
      app.module.ts
      config/
      common/
        guards/
        decorators/
        filters/
        interceptors/
        middleware/
      modules/
        auth/
        users/
        categories/
        brands/
        products/
        reviews/
        offers/
        settings/
        social-links/
        media/
        enquiries/
        audit-logs/
        health/
      scripts/
        bootstrap-owner.ts
    test/
packages/
  contracts/                   # Stable shared API DTO/type contracts only
docs/
  implementationbackend.md
```

The web and API applications are versioned together but deploy independently. Do not share backend database models directly with the frontend; share only stable contracts where doing so prevents duplication.

## 4. Phase 2 Backend Modules

### 4.1 Authentication and owner access

The initial system supports one owner only. The authorization model must remain extensible for future staff roles.

Required capabilities:

- Owner login with email and password.
- Argon2 password hashing.
- Short-lived access JWT and rotating refresh JWT.
- Secure, `HttpOnly`, `Secure`, and appropriate `SameSite` cookies.
- `GET /auth/me` session check.
- Logout that invalidates the refresh session.
- A secure one-time owner bootstrap script.
- Owner-only guards on all content-management endpoints.
- Audit records for owner mutations.

The bootstrap script must read credentials from environment variables, create the first owner only if none exists, and never log a plaintext password.

### 4.2 Catalog and content management

Owner-managed modules:

- Categories.
- Brands.
- Products.
- Reviews.
- Offers.
- Site settings.
- Social links.
- Media.

Content records that appear publicly must use a publication state:

```text
draft → published → archived
```

Only `published` records may be returned by public content endpoints. Archiving must preserve historical records rather than permanently deleting them by default.

### 4.3 Media uploads

Cloudinary is the only production media store.

Required behavior:

- Owner requests a signed upload configuration from the API.
- The API verifies owner access and permitted upload context.
- The client uploads directly to Cloudinary using the signed configuration.
- The API stores only the approved asset metadata and Cloudinary URL/public ID.
- Images are associated with products, categories, reviews, or store/site content.
- Enforce allowed MIME types, image-only uploads, file-size limits, folder restrictions, and cleanup of unreferenced assets through an owner action.

Do not store image files in MongoDB, the API filesystem, or the Render instance filesystem.

### 4.4 Enquiries

WhatsApp remains the primary conversion mechanism. The backend must not silently turn every WhatsApp click into a customer record.

In Phase 2, the website may provide an optional enquiry form with explicit consent. The form stores only the information necessary for follow-up:

- Name.
- Phone number or preferred contact details.
- Optional product/category reference.
- Message.
- Source/page context.
- Consent timestamp and consent text version.
- New/in-progress/resolved/closed status.

New enquiries appear in the future owner dashboard. No automatic email, SMS, or WhatsApp notification is included.

## 5. MongoDB Collections and Relationships

### 5.1 Core collections

| Collection | Key fields | Notes |
|---|---|---|
| `users` | email, passwordHash, role, refreshSessions, status | Initially one `owner` role; role field supports future RBAC. |
| `categories` | name, slug, description, image, status, sortOrder | Slug must be unique. |
| `brands` | name, slug, description, logo, status | Slug must be unique. |
| `products` | name, slug, brandId, categoryId, description, images, priceLabel, availabilityLabel, isFeatured, isPpnProduct, status | Never require price, ingredients, nutritional facts, or claims. |
| `reviews` | customerName, text, rating, image, status, consentRecordedAt | Only approved/verified content may be published. |
| `offers` | title, description, image, startAt, endAt, status | No fabricated discount/price information. |
| `siteSettings` | business contact/address/hours, CTA messages, SEO fields, maps URL | One active settings document. |
| `socialLinks` | platform, label, url, status, sortOrder | External URLs remain client-approved. |
| `enquiries` | name, contact, message, productId, categoryId, source, consent, status | Created only through an opt-in form. |
| `auditLogs` | actorId, action, entityType, entityId, before, after, createdAt | Owner content mutations. |

### 5.2 Data rules

- Use MongoDB `ObjectId` values internally.
- Use unique URL-safe slugs for public resources.
- Store references such as `brandId`, `categoryId`, and `productId` as `ObjectId` references.
- Index published status, slug, sort order, featured product flags, PPN product flags, and enquiry status where applicable.
- Validate all text length, URLs, dates, enum values, and referenced entity IDs at the API boundary.
- Do not render or publish rich user-provided HTML without server-side sanitization.
- Retain archived records for recovery and audit purposes.

### 5.3 Future e-commerce entities

Do not implement these in Phase 2. Reserve their names and relationships for future work:

```text
Product 1 ──── * ProductVariant
ProductVariant 1 ──── 1 InventoryRecord
Customer 1 ──── * Order
Order 1 ──── * OrderItem
OrderItem * ──── 1 ProductVariant
```

Future entities include `productVariants`, `inventoryRecords`, `customers`, `carts`, `orders`, `orderItems`, `payments`, `coupons`, and `wishlists`.

## 6. REST API Design

All endpoints are prefixed with `/api/v1`. OpenAPI documentation is generated from NestJS DTOs.

### 6.1 Public endpoints

```text
GET /categories
GET /categories/:slug
GET /brands
GET /brands/:slug
GET /products
GET /products/:slug
GET /reviews
GET /offers
GET /site-settings
GET /social-links
POST /enquiries
```

Public product listing supports only lightweight, allow-listed query parameters such as category slug, brand slug, PPN flag, featured flag, and a bounded text search. It must return published products only.

### 6.2 Authentication endpoints

```text
POST /auth/login
POST /auth/refresh
POST /auth/logout
GET  /auth/me
```

### 6.3 Owner endpoints

```text
GET    /admin/categories
POST   /admin/categories
PATCH  /admin/categories/:id
DELETE /admin/categories/:id

GET    /admin/brands
POST   /admin/brands
PATCH  /admin/brands/:id
DELETE /admin/brands/:id

GET    /admin/products
POST   /admin/products
PATCH  /admin/products/:id
DELETE /admin/products/:id

GET    /admin/reviews
POST   /admin/reviews
PATCH  /admin/reviews/:id
DELETE /admin/reviews/:id

GET    /admin/offers
POST   /admin/offers
PATCH  /admin/offers/:id
DELETE /admin/offers/:id

GET    /admin/site-settings
PATCH  /admin/site-settings
GET    /admin/social-links
POST   /admin/social-links
PATCH  /admin/social-links/:id
DELETE /admin/social-links/:id

POST   /admin/media/signature
GET    /admin/enquiries
PATCH  /admin/enquiries/:id
```

`DELETE` endpoints should archive content unless a future data-retention policy explicitly permits permanent deletion.

### 6.4 Response conventions

- Use JSON responses.
- Return consistent error objects containing a safe message, error code, request ID, and field validation details when appropriate.
- Use pagination for owner list endpoints and future large public lists.
- Never expose password hashes, JWT values, internal audit data, or private customer information in public responses.

## 7. Security Requirements

### 7.1 Application security

- Require HTTPS in production.
- Apply Helmet/security headers.
- Use global DTO validation with whitelisting and forbidden unknown fields.
- Sanitize user-controlled text and URLs.
- Apply strict CORS allow-lists for approved web and admin origins.
- Use CSRF protection for cookie-authenticated state-changing requests.
- Rate-limit login, refresh, media-signature, and public enquiry endpoints.
- Use secure password policy and lockout/backoff after repeated failed logins.
- Store refresh sessions securely and revoke them during logout/password reset.
- Log security-relevant events without logging secrets or customer message contents unnecessarily.

### 7.2 Infrastructure security

- Use distinct Atlas database users for development, preview, and production.
- Restrict Atlas network access to approved Render/development networks.
- Keep MongoDB connection strings, JWT secrets, Cloudinary credentials, and allowed origins in environment variables only.
- Create `.env.example` with variable names and safe dummy values; never commit real secrets.
- Use Cloudinary upload presets/folders scoped by environment.
- Enable Atlas backups and verify restoration periodically.

## 8. Environment Variables

The future API uses these variables:

```text
NODE_ENV=
PORT=
API_PUBLIC_URL=
WEB_ORIGIN=
ADMIN_ORIGIN=

MONGODB_URI=

JWT_ACCESS_SECRET=
JWT_REFRESH_SECRET=
JWT_ACCESS_TTL=
JWT_REFRESH_TTL=

OWNER_BOOTSTRAP_EMAIL=
OWNER_BOOTSTRAP_PASSWORD=

CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=
CLOUDINARY_UPLOAD_FOLDER=

RATE_LIMIT_TTL_SECONDS=
RATE_LIMIT_MAX_REQUESTS=
```

`OWNER_BOOTSTRAP_PASSWORD` is used only by the controlled initial owner-bootstrap command and must not be printed, returned through an API, or committed.

## 9. Web Integration and Content Migration

### Phase 1 MVP

- The Next.js website reads typed local data only.
- WhatsApp, call, directions, and social links work without an API.
- No public form posts data to a backend.

### Phase 2 migration

1. Create approved data records in MongoDB using a controlled seed/import script.
2. Verify each category, product, review, image, and site setting against client-approved content.
3. Connect the public website to cached read-only API endpoints.
4. Retain local data as an emergency rollback source until the API rollout is verified.
5. Switch public traffic only after API health, content parity, performance, and SEO checks pass.
6. Remove local fallback data only after the rollback window and client sign-off.

The public website must still display no fabricated prices, testimonials, claims, certifications, product facts, or availability after the API migration.

## 10. Deployment, Monitoring, and Recovery

### Render deployment

- Build and run the NestJS API from a Dockerfile.
- Create separate preview/staging and production services when the project has a staging workflow.
- Configure a dedicated API subdomain.
- Set Render health checks to `GET /health` and readiness checks to `GET /ready`.
- Use Render-managed environment variables; do not add secrets to repository configuration.

### Observability

- Use structured application logs with request IDs.
- Log errors, response time, authentication failures, rate-limit events, and audit events.
- Do not log passwords, tokens, database URIs, Cloudinary credentials, or full sensitive enquiry content.
- Monitor health endpoint failures, unhandled errors, Atlas connectivity, and Cloudinary upload failures.

### Recovery

- Restore MongoDB through Atlas backups after validating backup age and target environment.
- Roll back Render to the last known-good deployment if a release fails health checks.
- Revoke compromised JWT secrets and force owner re-authentication after rotation.
- Remove or replace Cloudinary assets through owner-only workflows.

## 11. Implementation Order

1. Preserve the static MVP; create no backend runtime during Phase 1.
2. Move the web project into `apps/web` and configure workspace tooling when Phase 2 begins.
3. Scaffold `apps/api` with NestJS, Fastify, Docker, configuration validation, health endpoints, structured logs, and OpenAPI.
4. Connect MongoDB Atlas and add schemas, indexes, database error handling, and controlled seed tooling.
5. Build authentication, secure cookies, owner guard, owner bootstrap, and audit logging.
6. Build category, brand, product, review, offer, site setting, and social-link modules.
7. Add Cloudinary signed upload support and associated media management.
8. Implement public read endpoints, caching strategy, and approved local-data migration.
9. Add the opt-in enquiry endpoint and owner enquiry management APIs.
10. Add future admin UI only after the API, permissions, and content management workflows are stable.
11. Complete security hardening, monitoring, backup restoration test, API documentation review, and Render deployment.

After each phase:

1. Run the API locally.
2. Run linting, type checks, unit tests, integration tests, and production build.
3. Verify OpenAPI output and relevant authorization behavior.
4. Fix defects before continuing.
5. Record changed modules, checks run, and unresolved client-content dependencies.

## 12. Testing Plan

### Unit tests

- DTO validation and sanitization.
- Slug generation and uniqueness behavior.
- Publication-state transitions.
- Product data with missing optional price, availability, and image fields.
- Authentication token/session logic.
- Owner authorization guard.
- Enquiry consent validation.
- Cloudinary upload policy validation.

### Integration tests

- MongoDB schemas, indexes, and repository behavior.
- Public endpoints returning only published records.
- Owner CRUD endpoints rejecting unauthenticated/unauthorized access.
- Login, refresh, logout, and session revocation.
- Audit-log records for owner changes.
- Rate limits, CORS allow-listing, CSRF protection, and safe error responses.
- Enquiry creation and owner status updates.

### End-to-end tests

- Owner bootstrap and login.
- Product creation, publication, public visibility, archival, and absence from public data after archival.
- Signed media upload authorization and product-image association.
- Consent-based enquiry creation and dashboard retrieval.
- API health/readiness behavior in a production-like environment.

### Operational checks

- Validate OpenAPI documentation against live endpoints.
- Verify Render deployment and health checks.
- Verify Atlas connection restrictions and backup restoration process.
- Verify Cloudinary folder isolation and upload limits.
- Verify browser cookie behavior for the real website/admin/API domains.

## 13. Acceptance Criteria

### Owner authentication

Given the owner has valid credentials, when they log in, then they receive a secure authenticated session and can access only owner-protected routes.

Given a visitor is unauthenticated, when they call an owner endpoint, then the API returns an authorization error without revealing protected data.

### Content publication

Given a product is in `draft` or `archived` state, when a public product endpoint is requested, then that product is not returned.

Given a product is `published`, when the public product endpoint is requested, then it is returned with approved public fields only.

### Content integrity

Given a product price is not client-approved, when the product is stored or returned, then no numeric price or artificial discount is produced by the API.

Given a review lacks approval or consent, when public reviews are requested, then it is not returned.

### Media

Given an authenticated owner requests an upload signature for an allowed image, when valid upload constraints are supplied, then the API issues a scoped Cloudinary signature.

Given an unauthenticated user or disallowed upload type requests a signature, then the request is rejected.

### Enquiries

Given a visitor submits the optional enquiry form with explicit consent, when the payload is valid, then the API stores the enquiry and makes it visible to the owner dashboard.

Given a visitor does not provide consent, when they submit an enquiry, then the API does not store personal contact data.

### Reliability

Given the API deploys to Render, when the service starts successfully, then `/health` and `/ready` return successful responses and the service can connect to Atlas.

## 14. Out of Scope Until Explicitly Approved

- Public user accounts.
- Staff accounts and full role-management UI.
- Shopping cart.
- Checkout.
- Online payments.
- Orders and fulfilment.
- Inventory operations.
- Coupons.
- Wishlist.
- Email, SMS, or WhatsApp automation.
- Automatic review collection.
- Automated social-feed ingestion.
- Medical or supplement advice engines.

## 15. Definition of Done

The future backend phase is complete only when:

- [ ] The static MVP remains functional and unchanged until the intended API migration phase.
- [ ] The NestJS/Fastify API is deployed independently on Render.
- [ ] MongoDB Atlas, Cloudinary, and all production secrets are securely configured.
- [ ] Owner-only authentication and authorization work with secure session handling.
- [ ] Public APIs expose only approved, published content.
- [ ] Content fields cannot fabricate product pricing, claims, reviews, certifications, or specifications.
- [ ] Signed image uploads are validated and scoped correctly.
- [ ] Consent-based enquiries are validated, stored safely, and accessible only to the owner.
- [ ] OpenAPI documentation, health checks, logs, backups, and rollback processes are verified.
- [ ] Linting, type checking, tests, and production builds pass without errors.
- [ ] No e-commerce features are accidentally included before their approved phase.
