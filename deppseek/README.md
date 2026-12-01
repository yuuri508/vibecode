# CHRONOS WATCHES

A portfolio storefront for a fictional Geneva watch maison, built as a complete
front-end shopping experience. The design pairs an editorial serif display face
with quiet, high-contrast typography, generous whitespace, and a warm ivory,
ink, and gold palette.

## Overview

- **Brand:** Chronos Watches, est. 1987 — Geneva, Saigon, Hanoi
- **Catalogue:** 10 timepieces from five fictional maisons — Aurel, Nocturne,
  Meridian, Severin, and Vantage
- **Currency:** Vietnamese đồng (VNĐ), formatted with `Intl.NumberFormat`
- **Language:** English storefront with Vietnam boutique and delivery details
- **Demo:** All commerce is simulated in the browser. No payment is taken and no
  order is fulfilled.

## Features

- Sticky header with navigation, instant search overlay, account, wishlist, and
  bag count
- Editorial home page with hero, collection showcase, featured pieces, maison
  story, values, review carousel, and newsletter
- Catalogue with URL-synced search and brand filters, price band, character, and
  sort controls
- Five collection edits and ten product detail pages with galleries, lightbox,
  specifications, stock, quantity, wishlist, Buy Now, and related pieces
- Cart drawer and cart page with quantity controls, removal, totals, and
  localStorage persistence
- Validated checkout, simulated order placement, and locally stored order
  confirmation/history
- Wishlist page with add-all, clear, and per-piece wishlist controls
- About, contact/appointment form, FAQ accordions, and five client-care policy
  pages
- Account demonstration with sign-in state, order history, and wishlist preview
- Responsive desktop, tablet, and mobile layouts with mobile menu, filter drawer,
  and add-to-cart toasts

## Tech stack

- React 19 + TypeScript
- Vite 8
- Tailwind CSS 4 (`@tailwindcss/vite`)
- React Router 7
- Zustand 5 with localStorage persistence
- Framer Motion
- Lucide React
- Self-hosted Bodoni Moda + Inter via Fontsource

## Getting started

```bash
npm install
npm run dev
```

Open the URL printed by Vite (default `http://localhost:5173`).

```bash
npm run build     # type-check and production build
npm run preview   # serve the production build
npm run lint      # Oxlint
```

## Project structure

```text
src/
  components/
    commerce/     Cart drawer, search overlay, account panel
    home/         Hero, collections, featured products, reviews, newsletter
    layout/       Header, footer, mobile menu
    product/      Product card, grid, skeletons, gallery and lightbox
    ui/           Buttons, logo, images, price, accordion, toaster, reveal
  data/           Products, collections, site content, testimonials, policies
  hooks/          Document title, body scroll lock, catalogue loading, shop actions
  lib/            Catalogue filtering/sorting, cart helpers, formatting utilities
  pages/          Route-level pages
  store/          Zustand stores for cart, wishlist, account, orders, UI, toasts
  types/          Shared domain types
  index.css       Tailwind theme, typography, components, and motion utilities
public/images/    Locally processed WebP photography
```

## Local data

The demo keeps state in the browser only:

| Key | Contents |
| --- | --- |
| `chronos-cart` | Bag items and quantities |
| `chronos-wishlist` | Saved product IDs |
| `chronos-account` | Demonstration account session |
| `chronos-orders` | Simulated order history |
| `chronos-newsletter` | Newsletter email list |
| `chronos-messages` | Contact-form submissions |

Clear site data to return to a fresh storefront.

## Credits

Photography is sourced from [Pexels](https://www.pexels.com) and processed
locally as WebP assets. Maison names, products, prices, addresses, policies, and
reviews are fictional and written for this design concept. No real transactions
or deliveries are offered.
