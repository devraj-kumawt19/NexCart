# Buyora Design System Documentation

The **Buyora Design System** provides a strict, composition-first architectural foundation for the customer-facing e-commerce storefront.

---

## 1. Design Philosophy

1. **Composition Over Primitives:** New UI features are constructed exclusively by composing approved primitives. Creating ad-hoc component variants or inline custom CSS is prohibited.
2. **Minimalist & Structural Aesthetics:** Focuses on clean monochrome backgrounds (`#FAF9F6`), high-contrast typography (`#121212`), and subtle border rules (`rgba(18, 18, 18, 0.1)`).
3. **Accessibility First:** Every primitive includes explicit keyboard focus outlines, WCAG-compliant color contrast ratios, and appropriate ARIA attributes.

---

## 2. Design Tokens

### Color Palette
* **Base Ink (`--color-base-ink`):** `#121212` (Primary typography and structural borders)
* **Base Alabaster (`--color-base-alabaster`):** `#FAF9F6` (Page background canvas)
* **Surface Light (`--color-surface-light`):** `#FFFFFF` (Card and modal surfaces)
* **Muted Ink (`--color-muted-ink`):** `#666666` (Secondary subtext and metadata)
* **Focal Accent (`--color-focal-accent`):** `#18181B` (Primary action buttons and active focus rings)

### Typography Scale
* **Display Font (`font-display`):** Playfair Display / Serif (Hero headers and section titles)
* **Sans Font (`font-sans`):** Inter / System Sans-Serif (Body copy, inputs, and button labels)
* **Mono Font (`font-mono`):** JetBrains Mono / Monospace (Order IDs, prices, and date tags)

### Spacing & Borders
* **Border Color:** `border-base-ink/10`
* **Border Radius:** `rounded-sm` (2px - 4px crisp structural edges)
* **Focus Ring:** `focus-visible:ring-2 focus-visible:ring-focal-accent focus-visible:ring-offset-2`

---

## 3. Core UI Primitives Catalog (23 Components)

All primitives reside in [frontend/src/components/ui/](file:///D:/WebDevelopment/Projects/E-Commerce/frontend/src/components/ui).

| Primitive | Path | Primary Purpose |
|---|---|---|
| **Avatar** | `Avatar.tsx` | User profile initials and gravatar badges |
| **Badge** | `Badge.tsx` | Status tags (Delivered, Pending, Processing) |
| **Button** | `Button.tsx` | Primary, secondary, outline CTAs with spin loaders |
| **Card** | `Card.tsx` | Standard bordered surface containers |
| **Chip** | `Chip.tsx` | Removable filter tags |
| **Dialog** | `Dialog.tsx` | Modal dialog popups with backdrop focus locks |
| **Drawer** | `Drawer.tsx` | Mobile navigation drawer overlay |
| **Dropdown** | `Dropdown.tsx` | Action dropdown menus |
| **EmptyState** | `EmptyState.tsx` | Fallback cards for zero items/results |
| **ErrorState** | `ErrorState.tsx` | Recovery alert card for client crashes |
| **Input** | `Input.tsx` | Base HTML input element styling |
| **LoadingState** | `LoadingState.tsx` | Spinner loader layout indicators |
| **Pagination** | `Pagination.tsx` | Catalog page selector controls |
| **PriceDisplay** | `PriceDisplay.tsx` | Currency formatting and strike-through pricing |
| **ProductCard** | `ProductCard.tsx` | Standardized catalog item card |
| **QuantitySelector** | `QuantitySelector.tsx` | Stepper controls (`+` / `-`) for cart items |
| **Rating** | `Rating.tsx` | Star rating display indicators |
| **SearchInput** | `SearchInput.tsx` | Text search inputs with search icons |
| **SectionHeader** | `SectionHeader.tsx` | Standardized title and subtext headers |
| **Skeleton** | `Skeleton.tsx` | Pulsing loading placeholders |
| **Tabs** | `Tabs.tsx` | Category and tab selector panels |
| **TextField** | `TextField.tsx` | Labeled form text input wrapper |
| **Toast** | `Toast.tsx` | Global alert notification banners |

---

## 4. Composition Rules

1. **No Utility Creep:** Always use existing primitives rather than creating custom `<div>` borders or custom buttons.
2. **Form Layouts:** Combine `TextField` primitives with `Button` submit actions.
3. **Empty States:** When API arrays return 0 items, render `EmptyState` with an actionable CTA button.
