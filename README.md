# ShopEase

A demo storefront built with the Next.js App Router, TypeScript and Redux Toolkit: browse and filter products, manage a cart and wishlist, and walk through checkout.

**Live demo:** <https://shopease-my-ecommerce-app.vercel.app>

![Product listing, showing the built-in sample catalogue](docs/shop.png)

> Checkout is a front-end demo. It takes no payment and sends no data anywhere.

## Tech Stack

- **Framework:** Next.js 16 (App Router), React 19
- **Language:** TypeScript
- **State Management:** Redux Toolkit (RTK Query for server state, Redux slices for client state)
- **Styling:** Tailwind CSS v4
- **Testing:** Vitest
- **Notifications:** React Toastify
- **API:** [Platzi Fake Store API](https://api.escuelajs.co/api/v1)

## Features

### Product Listing
- Fetches products from a public REST API
- Displays product image, name, price, and description
- Filter products by category, with pagination in every view
- Keeps working from a built-in sample catalogue when the public API is down
- Loading skeletons, error states and a placeholder for missing or broken images

### Product Details
- Detailed product view with image gallery
- Quantity selector
- Add to Cart / Go to Cart toggle
- Add to Wishlist / Remove from Wishlist toggle

### Cart
- Add and remove products
- Increase/decrease quantity (inline on product cards)
- Clear entire cart
- Subtotal and total calculation
- Persisted to `localStorage`

### Wishlist
- Add and remove products
- Visual indicator (red heart) on product cards
- Persisted to `localStorage`

### Checkout
- Cart summary with item details
- Shipping form (name, email, address)
- Order confirmation page

## Getting Started

### Prerequisites

- Node.js 22.12+
- npm

### Installation

```bash
npm install
```

### Environment

The shop runs without any configuration. To override the defaults, copy the example file:

```bash
cp .env.example .env.local
```

| Variable | Required | Purpose |
|---|---|---|
| `CATALOGUE_API_BASE_URL` | No | Product catalogue API. Defaults to the Platzi Fake Store API. |
| `BOB_API_BASE_URL` | No | Backend for the events area at `/bob`. Without it, those pages report that the service is not configured. |

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
npm run build
npm start
```

### Checks

```bash
npm run lint
npm run typecheck
npm test
```

The tests cover the cart and wishlist state, saving and restoring it, the API routes and image URL handling. GitHub Actions runs all of the checks and a production build on every pull request.

## Project Structure

```
src/
├── app/
│   ├── api/
│   │   ├── products/         # Product list and detail
│   │   ├── categories/       # Category list
│   │   └── bob/              # Login and events (needs BOB_API_BASE_URL)
│   ├── shop/                 # Listing, product detail, cart, checkout, wishlist
│   ├── bob/                  # Sign-in and filterable events list
│   ├── layout.tsx            # Root layout with Header, Footer, Providers
│   ├── providers.tsx         # Redux Provider, starts persistence
│   └── error.tsx             # Error boundary
├── components/
│   ├── layout/               # Header with cart/wishlist badges, Footer
│   └── products/             # ProductCard, ProductImage, CategoryFilter
├── data/sampleCatalogue.ts   # Shown when the catalogue API is down
├── config/images.ts          # Hosts the image optimizer may fetch from
├── features/                 # cart and wishlist slices
├── lib/                      # API helpers, image URLs, localStorage
├── services/productApi.ts    # RTK Query endpoints
├── store/                    # Store factory and persistence
└── proxy.ts                  # Redirects signed-out visitors away from /bob
```

## Architecture

```
Browser ── RTK Query ──▶ /api/* route handlers ──▶ catalogue API
   │
   └── Redux slices (cart, wishlist) ◀──▶ localStorage
```

- **Server state** (products, categories) is fetched and cached by RTK Query. The browser only talks to this app's own API routes, which validate the query, cap the page size and answer `404` for anything unknown.
- **Outages** do not take the demo down. The catalogue is a free public API, so when it fails or times out the routes serve a small built-in catalogue (`data/sampleCatalogue.ts`) and set `X-Catalogue-Source: sample`.
- **Client state** (cart, wishlist) lives in pure Redux slices. `store/persistence.ts` loads it from `localStorage`, checks its shape, and saves it when it changes. A `hydrated` flag stops pages flashing an empty cart before the saved one has loaded.
- **Images** in the catalogue are submitted by anyone using the public API, so only known hosts go through the Next.js image optimizer. Others load directly in the browser.
- **The events area** at `/bob` keeps its session token in an `httpOnly` cookie, out of reach of page scripts.

## API

| Endpoint | Description |
|---|---|
| `GET /api/products?limit=N&offset=N&categoryId=N` | List products. `limit` defaults to 12, maximum 50. |
| `GET /api/products/:id` | Get a product by ID |
| `GET /api/categories` | List categories |
| `POST /api/bob/login` | Sign in to the events area |
| `GET /api/bob/events` | List events, passing filters through |

## Credits

Product data: [Platzi Fake Store API](https://fakeapi.platzi.com). Sample catalogue illustrations: [Lucide](https://lucide.dev) (ISC licence).

## Author

Rimple Chaudhary · [GitHub](https://github.com/rimple-chaudhary) · [Portfolio](https://www.rimple-chaudhary.dev)
