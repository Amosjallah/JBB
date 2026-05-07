# JBB Empire — Premium Fashion Storefront

Modern, editorial e-commerce frontend for **JBB Empire** — built with **Next.js (App Router)**, **Tailwind CSS v4**, and **Framer Motion**. Product data is mocked in code for a fast, demo-ready experience (swap in your CMS or commerce backend when ready).

## Prerequisites

- **Node.js** 20+ (recommended)
- **npm** (ships with Node)

## Setup

```bash
cd JBB
npm install
```

## Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Production

```bash
npm run build
npm start
```

## Project structure (high level)

| Path | Purpose |
|------|---------|
| `src/app/` | Routes: home, shop, product, men, women, about, contact, checkout, account, blog, lookbook |
| `src/components/` | Layout (navbar, footer, cart drawer), home sections, product UI, collection |
| `src/context/` | Cart, wishlist, user & loyalty (localStorage-backed demos) |
| `src/lib/` | Types, brand constants, mock catalog (`products.ts`), blog/lookbook content |
| `next.config.ts` | Remote images: `images.unsplash.com` |

## Commerce & integrations (concept / demo)

- **Cart & checkout**: Client-side state with optional coupon codes (`JBB10`, `EMPIRE15`, `STREET5`).
- **Paystack / Mobile Money**: UI + copy placeholders — replace with your keys and server endpoints.
- **Wishlist / loyalty / orders**: Persisted locally for prototyping; connect to auth + DB for production.

## Brand assets

Replace Unsplash URLs in `src/lib/products.ts` and home/lookbook content with your own photography when available.

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm start` | Run production server |
| `npm run lint` | ESLint |
