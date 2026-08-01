# Changelog

All notable changes to the **Buyora E-Commerce Platform** will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

---

## [1.0.0] - 2026-07-22

### Added
- **Full TypeScript Migration:** Converted all React page components and root entry points (`App.tsx`, `main.tsx`) to TypeScript.
- **Design System & 23 UI Primitives:** Created a composition-first UI primitive system (`Card`, `Button`, `TextField`, `Badge`, `Drawer`, `Dialog`, `Skeleton`, `EmptyState`, `ErrorState`, `LoadingState`, `PriceDisplay`, `ProductCard`, `QuantitySelector`, `Rating`, `SearchInput`, `SectionHeader`, `Tabs`, `Toast`, `Avatar`, `Chip`, `Dropdown`, `Input`, `Pagination`).
- **Route-Level Code Splitting:** Implemented dynamic route-level lazy loading (`React.lazy` / `React.Suspense`) for all 10 page routes.
- **Error Boundaries & Custom 404:** Created `ErrorBoundary.tsx` class wrapper and custom `NotFound.tsx` catch-all 404 page.
- **Dual Payment Gateway Integrations:** Stripe Checkout Sessions and Razorpay signature verification flows.
- **Static SEO & Search Assets:** Generated `sitemap.xml` and `robots.txt` in the public distribution folder.
- **Environment Configuration Templates:** Generated `.env.example` templates for both frontend and backend.

### Changed
- **Complete UI/UX Redesign:** Overhauled all 10 customer-facing pages (`Home`, `Collections`, `Product`, `Cart`, `PlaceOrder`, `Orders`, `Login`, `Verify`, `About`, `Contact`).
- **Responsive Navigation:** Added mobile drawer navigation and responsive layout grids.
- **Accessibility Improvements:** Added focus traps, keyboard navigation outlines, and screen reader announcements (`aria-live="polite"`).

### Fixed
- **Orders Page Guest Security Redirect:** Intercepted unauthenticated guests attempting to visit `/orders` and forced a redirect to `/login`.
- **ESLint Compliance:** Resolved all React Fast Refresh, missing dependency hooks, and Node process warnings across source code.
