# Contributing to Buyora

Thank you for your interest in contributing to the **Buyora E-Commerce Platform**! Please follow these guidelines to ensure consistency, accessibility, and code quality.

---

## 1. Design System & Composition Rules

* **Strict Primitive Usage:** All UI features must be built exclusively by composing existing UI primitives located in [frontend/src/components/ui](file:///D:/WebDevelopment/Projects/E-Commerce/frontend/src/components/ui).
* **No Custom CSS:** Do not introduce inline custom CSS classes or new unapproved primitive files unless composition is impossible and explicitly approved.
* **TypeScript Types:** All new components must be written in TypeScript (`.tsx`) with strict interfaces for all component props.

---

## 2. Development Workflow

1. **Fork & Clone:**
   ```bash
   git clone https://github.com/your-username/Buyora.git
   cd Buyora
   ```
2. **Create Feature Branch:**
   ```bash
   git checkout -b feature/your-feature-name
   ```
3. **Install Dependencies:**
   ```bash
   cd frontend && npm install
   cd ../backend && npm install
   ```
4. **Make Changes & Test:**
   * Run production build check: `npm run build`
   * Run ESLint validation: `npm run lint`
   * Run Playwright E2E integration tests: `npx playwright test`

---

## 3. Pull Request Guidelines

Before submitting a Pull Request (PR):
1. Ensure `npm run lint` passes with **zero warnings or errors**.
2. Ensure `npm run build` compiles cleanly.
3. Keep commit messages clear and descriptive:
   * `feat: add wishlist drawer component`
   * `fix: correct token expiry handling in auth context`
   * `docs: update deployment environment parameters`
