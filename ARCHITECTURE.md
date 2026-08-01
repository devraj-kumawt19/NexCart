# Buyora System Architecture Documentation

This document describes the high-level system architecture, design system topology, routing mechanics, payment integration sequences, and resilience boundaries of the **Buyora E-Commerce Platform**.

---

## 1. System Overview & Component Diagram

Buyora is structured as a decoupled full-stack e-commerce solution:

```mermaid
graph TD
    Client["React 19 Frontend (Vite + TSX)"]
    Admin["Admin Panel (Vite + React)"]
    Nginx["Nginx Reverse Proxy"]
    Express["Express.js REST API"]
    Redis[("Redis Cache")]
    Mongo[("MongoDB Database")]
    Stripe["Stripe API Gateway"]
    Razorpay["Razorpay API Gateway"]
    Cloudinary["Cloudinary CDN"]

    Client -->|Static Assets & Requests| Nginx
    Admin -->|Static Assets & Requests| Nginx
    Nginx -->|/api/* Proxy| Express
    Express -->|Read/Write Caching| Redis
    Express -->|Persistent Queries| Mongo
    Express -->|Media Uploads| Cloudinary
    Express -->|Checkout Sessions| Stripe
    Express -->|Order Verification| Razorpay
```

---

## 2. Frontend Component Composition Architecture

All customer-facing UI pages compose **23 design system primitives** located in [frontend/src/components/ui/](file:///D:/WebDevelopment/Projects/E-Commerce/frontend/src/components/ui).

```
[App Router: App.tsx]
├── [Global Navbar: Navbar.tsx]
├── [Global SearchBar: SearchBar.tsx]
├── [ErrorBoundary Wrapper: ErrorBoundary.tsx]
│   └── [React.Suspense Fallback: LoadingState.tsx]
│       └── [Lazy Page Routes: Home, Collections, Product, Cart, PlaceOrder, Orders, Login, Verify, About, Contact, NotFound]
└── [Global Footer: Footer.tsx]
```

### Composition Philosophy
* **Zero Custom Ad-Hoc Components:** Page designs strictly compose existing UI primitives (`Card`, `Button`, `TextField`, `PriceDisplay`, `Badge`, `EmptyState`, etc.).
* **Derived States:** Filtering parameters in `Collections.tsx` and coupon calculations in `Cart.tsx` are computed using `useMemo` to prevent root context re-render cascades.

---

## 3. Route-Level Code Splitting & Performance

Page routes in `App.tsx` are code-split using `React.lazy` and wrapped inside a single `React.Suspense` container:

```typescript
const Home = lazy(() => import('./pages/Home'));
const Collections = lazy(() => import('./pages/Collections'));
// ... 9 additional lazy loaded routes
```

### Benefits
* **Initial Payload Reduction:** Reduces the initial core JavaScript chunk size down to **456.91 kB** (gzip: **150.88 kB**).
* **On-Demand Page Chunks:** Pages load on demand as 2kB–16kB micro-bundles.

---

## 4. Payment Flow Sequence Diagrams

### Stripe Checkout Flow
```mermaid
sequenceDiagram
    autonumber
    actor Customer
    participant Frontend as Client (Cart / PlaceOrder)
    participant Backend as Express API
    participant Stripe as Stripe Gateway

    Customer->>Frontend: Clicks "Place Order (Stripe)"
    Frontend->>Backend: POST /api/order/stripe (Order Items, Address)
    Backend->>Stripe: Create Checkout Session
    Stripe-->>Backend: Return session_url
    Backend-->>Frontend: { success: true, session_url }
    Frontend->>Stripe: Redirect to Stripe Checkout Page
    Customer->>Stripe: Completes Payment
    Stripe-->>Frontend: Redirect to /verify?success=true&orderId=xyz
    Frontend->>Backend: POST /api/order/verifyStripe
    Backend-->>Frontend: Payment Verified
    Frontend->>Customer: Display Success Screen
```

### Razorpay Verification Flow
```mermaid
sequenceDiagram
    autonumber
    actor Customer
    participant Frontend as Client (PlaceOrder)
    participant Backend as Express API
    participant Razorpay as Razorpay SDK

    Customer->>Frontend: Clicks "Place Order (Razorpay)"
    Frontend->>Backend: POST /api/order/razorpay (Order details)
    Backend-->>Frontend: Returns Razorpay Order ID
    Frontend->>Razorpay: Open Razorpay Modal Window
    Customer->>Razorpay: Submits Credentials
    Razorpay-->>Frontend: Returns payment_id & signature
    Frontend->>Backend: POST /api/order/verifyRazorpay
    Backend-->>Frontend: Verify HMAC Signature
    Frontend->>Customer: Redirect to /orders
```

---

## 5. Error Recovery & Accessibility Boundaries

1. **Client Crashes:** Wrapped in `ErrorBoundary.tsx` class catcher, rendering [ErrorState](file:///D:/WebDevelopment/Projects/E-Commerce/frontend/src/components/ui/ErrorState.tsx) with a reload CTA.
2. **Invalid Paths:** Unrecognized paths trigger the custom 404 [NotFound.tsx](file:///D:/WebDevelopment/Projects/E-Commerce/frontend/src/pages/NotFound.tsx) page.
3. **Screen Readers:** Validation updates and checkout confirmations are announced dynamically via `aria-live="polite"` status regions.
