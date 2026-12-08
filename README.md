# ShopSphere

A responsive e-commerce web app built with React and Vite, using live product data from the
[DummyJSON Products API](https://dummyjson.com/docs/products).

> **Demo project.** Authentication and checkout are simulated. Accounts, carts and orders are
> stored in the browser's LocalStorage. This is **not** production-secure, and no payments are taken.

## Features

- Home page with hero, featured, best sellers, new arrivals, categories and promotions
- Product search, category and price filters, price/rating sorting, pagination, grid/list view
- Product details with image gallery, reviews, specifications, stock and related products
- Cart and wishlist that persist across refreshes and sync between tabs
- Checkout with form validation and simulated payment methods
- Demo registration, login, profile management and order history
- Loading skeletons, empty and error states, toast notifications, mobile navigation

## Tech stack

React 19 · Vite · JavaScript (ES2022) · Tailwind CSS 4 · React Router 7 · Context API · Axios · Lucide React

## Getting started

Requires **Node.js 20.19+ or 22.12+** and an internet connection.

```bash
npm install
npm run dev        # http://localhost:5173
```

```bash
npm run build      # production build in dist/
npm run preview    # serve the production build
```

### Recreating the setup from scratch

```bash
npm create vite@latest shopsphere -- --template react
cd shopsphere
npm install react-router-dom axios lucide-react
npm install -D tailwindcss @tailwindcss/vite
```

Tailwind CSS 4 needs no `tailwind.config.js`: add `tailwindcss()` to `vite.config.js` and
`@import 'tailwindcss';` to `src/index.css`. Theme colours and fonts are set in the `@theme` block.

## Folder structure

```
src/
├── assets/            logo
├── components/
│   ├── common/        reusable UI: images, price, rating, forms, pagination, states
│   ├── layout/        navbar, footer, mobile menu, page layouts
│   ├── products/      cards, grid, filters, gallery, reviews, related
│   └── cart/          cart row, order summary
├── context/           Auth, Cart, Wishlist, Toast
├── hooks/             useFetch, useForm, useLocalStorage, useCategories, usePageTitle
├── pages/             one component per route
├── services/          Axios instance and product API functions
├── utils/             pricing, formatting, validation, storage, orders, constants
├── App.jsx            routes
├── main.jsx           providers
└── index.css          Tailwind theme and shared classes
```

## Routes

| Path | Page | Login required |
| --- | --- | --- |
| `/` | Home | |
| `/products` | Catalogue (`?q=&category=&sort=&min=&max=&page=`) | |
| `/products/:id` | Product details | |
| `/cart`, `/wishlist` | Cart, wishlist | |
| `/login`, `/register` | Demo authentication | |
| `/checkout` | Checkout | Yes |
| `/profile` | Account | Yes |
| `/orders`, `/orders/:orderId` | Order history and details | Yes |
| `*` | 404 | |

## Design decisions

- **Hybrid pagination.** Normal browsing, search, category and rating sort use the API's `limit`
  and `skip`. The API cannot filter by price, sort by discounted price, or search within a
  category, so for those cases the app fetches all matches (`limit=0`) and processes them locally.
- **Prices.** The API's `price` is treated as the list price; the selling price applies
  `discountPercentage`. Totals are added in cents to avoid floating point errors.
- **Home sections.** The API has no sales data, so "Best sellers" shows the biggest discounts.
  "New arrivals" shows the highest product IDs.
- **Cart rules.** Maximum 10 per item (or available stock). Shipping is $5.99, free from $50.
- **Cart snapshots.** Saved items keep the price and stock seen when they were added.

## Deployment

Works on any static host. `vercel.json` already rewrites all routes to `index.html` for Vercel.
On other hosts, add the equivalent single-page-app fallback, or refreshing `/products/1` returns 404.

## Possible improvements

Real backend authentication, server-side cart, payment gateway sandbox, automated tests,
route-level code splitting.
