# SNKRS

A sneaker storefront prototype. **Wear them out.**

React 19, TypeScript, Vite, Tailwind CSS 4, Motion, React Router 8, Lucide.

```bash
npm install
npm run dev      # local development
npm run build    # typecheck and production build
npm run lint
npm test
```

## Design direction

- **Position:** sneakers for wearing, not for vaulting. For people who buy a pair to use it.
- **Colour:** the interface is ink, white and studio grey. Any colour comes from a shoe, through each product's `tone`, which drives the hero, product stages, collection panels and bag confirmation. Red and green appear only for sale, error and stock states.
- **Type:** one family, Archivo variable. Extra wide and heavy for campaigns (`type-campaign`, `type-title`), slightly wide for names (`type-name`), normal for reading.
- **Signature:** the wordmark is sliced at the midsole. Buttons fill from the sole up, and active items carry the same bar.
- **Shape:** square corners, thin dividers, no card shadows.
- **Motion:** page changes use the View Transitions API and product images morph from card to product page. Everything respects `prefers-reduced-motion`.

Tokens and utilities are in `src/styles/index.css`.

## Structure

```
src/
  pages/        one file per route, lazy loaded
  components/   layout, home, products, cart, checkout, common
  store/        bag, saved pairs, preferences, UI (localStorage where useful)
  services/     catalog.ts and orders.ts, the backend integration points
  data/         sample catalogue, collections, help copy, photo credits
  utils/        filters, sizing, shipping, checkout validation (tested)
```

## Connecting a backend

- `services/catalog.ts`: replace the dynamic import with a request that returns `Product[]`.
- `services/orders.ts`: replace `submitDemoOrder` with your order and payment calls.
- `components/layout/Newsletter.tsx`: validates an address, then discards it.

## Before launch

- Prices, stock, popularity, reviews and policies are sample data and are labelled as such where shoppers rely on them.
- The size chart is a general conversion, not any brand's own.
- Photos come from Wikimedia Commons (CC0 or public domain) and Unsplash; see `/help/credits`. Confirm each Unsplash photo's licence, name its photographer, and clear trademark use before trading.
