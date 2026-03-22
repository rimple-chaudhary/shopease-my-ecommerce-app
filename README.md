# E-Commerce Store

A simple e-commerce web application built with Next.js, featuring product browsing, cart management, wishlist, and checkout functionality.

## Tech Stack

- **Framework:** Next.js 16.2.1 (App Router)
- **Language:** TypeScript
- **State Management:** Redux Toolkit (RTK Query for server state, Redux slices for client state)
- **Styling:** Tailwind CSS v4
- **Notifications:** React Toastify
- **API:** [Platzi Fake Store API](https://api.escuelajs.co/api/v1)

## Features

### Product Listing
- Fetches products from a public REST API
- Displays product image, name, price, and description
- Filter products by category
- Pagination support
- Loading skeletons and error handling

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

- Node.js 18+
- npm

### Installation

```bash
npm install
```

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

### Linting

```bash
npm run lint
```

## Project Structure

```
src/
├── app/
│   ├── api/
│   │   ├── categories/       # Category API proxy routes
│   │   └── products/         # Product API proxy routes
│   ├── shop/
│   │   ├── cart/             # Shopping cart page
│   │   ├── checkout/         # Checkout page with form
│   │   ├── product/[id]/     # Product detail page
│   │   └── wishlist/         # Wishlist page
│   ├── layout.tsx            # Root layout with Header, Footer, Providers
│   ├── page.tsx              # Redirects to /shop
│   ├── providers.tsx         # Redux Provider + localStorage hydration
│   ├── error.tsx             # Global error boundary
│   └── globals.css           # Tailwind imports and global styles
├── components/
│   ├── layout/
│   │   ├── Header.tsx        # Navigation with cart/wishlist badges
│   │   └── Footer.tsx        # Site footer
│   └── products/
│       ├── ProductCard.tsx   # Product card with cart/wishlist actions
│       └── CategoryFilter.tsx # Category filter buttons
├── features/
│   ├── cart/cartSlice.ts     # Cart state with localStorage persistence
│   └── wishlist/wishlistSlice.ts # Wishlist state with localStorage persistence
├── services/
│   └── productApi.ts         # RTK Query API for products and categories
└── store/
    └── store.ts              # Redux store configuration
```

## API

All API calls are proxied through Next.js API routes to the Platzi Fake Store API (`https://api.escuelajs.co/api/v1`).

| Endpoint | Description |
|---|---|
| `GET /api/products?limit=N&offset=N` | List products with pagination |
| `GET /api/products/:id` | Get product by ID |
| `GET /api/categories` | List all categories |
| `GET /api/categories/:id` | Get category by ID |

## State Management

- **Server state** is managed by RTK Query (`productApi`) with automatic caching and tag-based invalidation.
- **Client state** (cart, wishlist) is managed by Redux slices and persisted to `localStorage`. State is hydrated from storage at app startup via `StoreInitializer` in `providers.tsx`.
