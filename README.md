# BookKart — Booking & Storefront

A modern e-commerce storefront combined with a home-services booking experience, built as a polished, self-contained static web app. Shop 16 products across 5 categories, check out with a working cart and promo code, or book one of 6 home services (deep cleaning, salon at home, AC repair, plumbing, electrician, pest control) with real date/time-slot selection. An admin panel shows live revenue, orders, bookings and inventory controls.

Built by **Mayank Chandel** as a portfolio project demonstrating a complete product + booking flow, end to end, in vanilla JavaScript.

![BookKart home](screenshots/01-home.png)

## Features

**Storefront**
- Home page with hero, category tiles, featured products, offers strip, popular services, bestsellers and trust section
- Product listing with live search, category filters, sorting (popularity, price low→high, price high→low, rating, discount), results count and an empty state with a reset action
- Product detail pages with specs, ratings, verified reviews, quantity selector, wishlist, Add to Cart and Buy Now
- Sticky header with live cart/wishlist count badges and header search
- Indian pricing in ₹ with MRP strikethrough, discount percentages, ratings and review counts
- Product visuals are generated SVG gradients — no external images, so everything renders offline

**Cart & checkout**
- Cart with quantity controls, remove, save-for-later, and a free-delivery progress bar
- **Promo code `BOOKKART10`** — 10% off up to ₹500, shown in the top banner with a copy button; invalid codes are rejected with a message
- GST breakdown (18% included in prices, shown as its own line), delivery fee ₹79, free above ₹999
- Checkout with full validation: name, 10-digit Indian mobile, address, city, 6-digit PIN, and payment method (UPI ID validation, card number formatting + expiry/CVV checks, or Cash on Delivery)
- Order confirmation with generated order ID (`BK-2026-XXXX`) and estimated delivery date; orders persist in `localStorage`

**Service booking**
- 6 services with pricing, ratings, duration and "what's included" lists
- Pick a date from the next 7 days and a time slot — already-booked slots are shown disabled
- Live booking summary, validated customer details, confirmation screen with booking ID (`BKS-2026-XXX`); bookings persist in `localStorage`

**Admin panel** (`#/admin`)
- Revenue, orders, bookings and active-products stat cards (computed live from seeded + your own orders/bookings)
- Orders table with changeable statuses, bookings table with changeable statuses
- Product inventory table: stock +/- controls and Active/Hidden listing toggles that immediately reflect on the storefront
- New checkouts and bookings appear in the admin panel instantly

**Extras**
- Wishlist with persistent state, toast notifications, info modals (About / Shipping / Returns / Support), newsletter signup with validation, fully responsive down to mobile with a hamburger menu

## Tech stack

- HTML5, CSS3 (custom properties, grid/flexbox, responsive breakpoints)
- Vanilla JavaScript (ES6+) — hash-based SPA routing, no build step, no dependencies
- `localStorage` for cart, wishlist, orders, bookings, promo and admin state
- Inline SVG for all product/service visuals and icons (zero external requests)

## How to run

No build step needed. Either:

1. Open `index.html` directly in a browser, or
2. Serve the folder statically:

```bash
cd bookkart
python3 -m http.server 8000
# then visit http://localhost:8000
```

Try the demo promo code **`BOOKKART10`** in the cart for 10% off (up to ₹500). Place an order or book a service, then open **Admin** in the header to see it appear in the dashboard.

## Project structure

```
bookkart/
├── index.html        # App shell: header, footer, modal, toast container
├── styles.css        # Design system + all component styles
├── app.js            # Catalogue data, router, all views and business logic
├── README.md
└── screenshots/      # UI screenshots (1440px desktop + mobile)
```

## Screenshots

| Home | Shop |
|---|---|
| ![Home](screenshots/01-home.png) | ![Shop](screenshots/02-shop.png) |

| Product detail | Cart with promo applied |
|---|---|
| ![Product detail](screenshots/03-product-detail.png) | ![Cart](screenshots/04-cart.png) |

| Checkout | Service booking |
|---|---|
| ![Checkout](screenshots/05-checkout.png) | ![Booking](screenshots/06-booking.png) |

| Admin panel | Mobile home |
|---|---|
| ![Admin](screenshots/07-admin.png) | ![Mobile](screenshots/08-mobile-home.png) |

## Notes

This is a front-end demo: catalogue, orders and bookings are seeded demo data stored in the browser's `localStorage`. No real payments are processed. The architecture (data layer, cart/checkout logic, booking flow, admin) is structured so it can be wired to a real backend/API without changing the UI.
