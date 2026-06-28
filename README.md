# Foodly — Learn Next.js by Building a Food Delivery App

A complete, annotated Next.js project built as a learning resource —
bold dark UI, persistent cart, search/sort/filter, favorites, and a full
checkout-to-confirmation flow. Every file has a short comment explaining
the concept it demonstrates.

## Getting started

```bash
pnpm install
pnpm dev
```

Then open http://localhost:3000

## What's inside / concepts covered

- App Router file conventions — page.tsx, layout.tsx, loading.tsx, not-found.tsx
- Server Components by default — Home, Restaurant detail, About
- Client Components — Navbar, RestaurantCard, MenuItemRow, Cart, Checkout, Favorites
- Dynamic routes — app/restaurant/[id]/page.tsx
- Three independent Context providers — Cart, Toast, Favorites
- localStorage persistence — cart and favorites survive a page refresh
- URL search params as state — search, sort, and category filters on /restaurants
- Route Handlers (API routes) — app/api/restaurants/route.ts and app/api/restaurants/[id]/route.ts
- Multi-step real-world flow — Cart -> Checkout -> Order confirmation with a generated order ID
- notFound() + not-found.tsx — visit /restaurant/does-not-exist
- Loading UI — app/restaurant/[id]/loading.tsx

## Why items now visibly add to cart

Earlier versions only changed a button's label, which was easy to miss.
This version fires a toast notification on every "Add" click, the cart
count badge in the navbar updates live, and the cart persists across
refreshes via localStorage. Add an item, then open /cart to confirm it's
really there.

## Suggested reading order

1. app/layout.tsx — the shell every page sits inside, and how 3 providers stack
2. app/data/restaurants.ts — the data model (TypeScript types)
3. app/context/CartContext.tsx — shared cart state + localStorage sync
4. app/context/ToastContext.tsx — a second, independent context
5. app/components/MenuItemRow.tsx — where both contexts get called together
6. app/restaurant/[id]/page.tsx — dynamic routes
7. app/restaurants/page.tsx + SearchSortBar.tsx + CategoryFilter.tsx — combined URL state
8. app/context/FavoritesContext.tsx + app/favorites/page.tsx — reusing the persistence pattern
9. app/checkout/page.tsx -> app/order-confirmed/page.tsx — a real multi-step flow
10. app/api/restaurants/route.ts — a real API endpoint

## Things to try

- Add items, watch the toast pop up and the navbar badge update instantly.
- Refresh the page — your cart is still there.
- Favorite a restaurant, then visit /favorites.
- Search "noodle" or sort by "Fastest delivery" on /restaurants.
- Place a full order and land on a confirmation screen with an order ID.
- Visit /restaurant/fake-id to see the custom 404.
- Visit /api/restaurants directly to see raw JSON.

## Tech stack

- Next.js (App Router)
- TypeScript
- Tailwind CSS v4
- React Context + localStorage/sessionStorage (no external state library or backend needed)
