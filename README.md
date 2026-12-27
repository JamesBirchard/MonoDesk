# MonoDesk — Minimalist Desk Hardware Storefront

A responsive, studio-grade e-commerce storefront for curated desk hardware (keyboards, architectural lighting, compact audio, and workspace accessories). Built with **React**, **Vite**, **React Router**, and custom **CSS**—no external UI or animation libraries.

> **Portfolio Demo Notice:** MonoDesk is a frontend showcase. Cart and wishlist data persist locally in the browser via `localStorage`, and no real payments or external emails are processed.
- https://monodesk-eta.vercel.app/
---

## Key Features

* **Editorial Home Page (`/`)** — Asymmetric flagship showcase, deep-linked category strip, Best Sellers & New Arrivals grids, brand ethos band, shipping promo card, and validated newsletter signup.
* **Catalog Search, Filtering & Sorting (`/shop`)** — Real-time keyword/SKU search, URL-synced category filter pills (`useSearchParams`), price-range filters, sorting, result counter, and empty-state reset.
* **Product Details (`/product/:id`)** — Sticky image gallery with selectable thumbnails, finish/variant swatches, `QuantityStepper`, wishlist toggle, hairline-bordered technical specs table, related hardware grid, and graceful invalid-ID fallback.
* **Persistent Shopping Cart (`/cart`)** — Centralized `StoreContext` (`useReducer` + `localStorage`) using composite variant keys (`productId__variantName`), live `$150` free-shipping progress bar, centered remove-item confirmation modal, and simulated checkout modal.
* **Persistent Wishlist (`/wishlist`)** — Saved items synced across sessions with live heart toggles, Navbar badge count, and one-click **Move to Cart** actions.
* **About, Contact & 404 (`/about`, `/contact`, `*`)** — Brand principles, studio metrics band, validated contact form with inline error states, single-open FAQ accordion, and custom 404 fallback.
* **Custom Scroll-Reveal Animations** — Lightweight `Reveal` component powered by `IntersectionObserver` with `prefers-reduced-motion` support.
* **Toast Notifications** — Slide-in feedback banners for cart and wishlist actions.

---

## Tech Stack

* **Frontend:** React, React Router DOM
* **Build Tool:** Vite
* **Styling:** Vanilla CSS with design tokens (`variables.css`)
* **State Management:** React Context API + `useReducer` + `localStorage`
* **Deployment:** Vercel (SPA rewrite configured via `vercel.json`)

---

## Getting Started

### Prerequisites
* Node.js (v18+ recommended)
* npm

### Installation & Local Development

```bash
# Clone the repository
git clone [https://github.com/JamesBirchard/MonoDesk.git](https://github.com/JamesBirchard/MonoDesk.git)

# Navigate into the project directory
cd MonoDesk

# Install dependencies
npm install

# Start the development server
npm run dev
