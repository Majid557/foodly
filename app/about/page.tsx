const concepts = [
  { title: "App Router file conventions", detail: "page.tsx, layout.tsx, loading.tsx, not-found.tsx" },
  { title: "Server Components by default", detail: "Home, Restaurants list, Restaurant detail, About" },
  { title: "Client Components", detail: "Navbar, RestaurantCard, MenuItemRow, Cart, Checkout" },
  { title: "Dynamic routes", detail: "app/restaurant/[id]/page.tsx" },
  { title: "Multiple Context providers", detail: "Cart, Toast, Favorites — each independent" },
  { title: "localStorage persistence", detail: "Cart and favorites survive a refresh" },
  { title: "URL search params as state", detail: "Search, sort, and category filters on /restaurants" },
  { title: "notFound() + not-found.tsx", detail: "Visit /restaurant/anything-fake" },
  { title: "Route Handlers (API routes)", detail: "/api/restaurants and /api/restaurants/[id]" },
  { title: "Multi-step flow", detail: "Cart → Checkout → Order confirmation with generated order ID" },
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-16">
      <p className="eyebrow text-chili">Behind the scenes</p>
      <h1 className="font-display mt-2 text-5xl">How this is built</h1>
      <p className="mt-4 text-paper/60">
        Foodly is a teaching project — a full food-delivery UI built with the
        Next.js App Router, written to be read. Every file has a short
        comment at the top explaining the concept it demonstrates.
      </p>

      <h2 className="font-display mt-12 text-2xl">Concepts covered</h2>
      <div className="mt-6 divide-y-2 divide-paper/10 border-2 border-paper/10 bg-bg-raised">
        {concepts.map((c) => (
          <div key={c.title} className="flex flex-col gap-1 p-5 sm:flex-row sm:items-center sm:justify-between">
            <span className="font-medium">{c.title}</span>
            <span className="font-mono text-sm text-paper/40">{c.detail}</span>
          </div>
        ))}
      </div>

      <h2 className="font-display mt-12 text-2xl">Try this</h2>
      <ul className="mt-4 list-disc space-y-2 pl-5 text-paper/60">
        <li>Add a few dishes, then refresh the page — the cart stays put, thanks to localStorage.</li>
        <li>Favorite a restaurant from its card, then check <code className="bg-paper/10 px-1.5 py-0.5">/favorites</code>.</li>
        <li>Visit <code className="bg-paper/10 px-1.5 py-0.5">/restaurant/does-not-exist</code> to see the not-found page.</li>
        <li>Search and sort on the restaurants page — watch the URL update.</li>
        <li>Place a full order and land on a real confirmation screen with an order ID.</li>
      </ul>
    </div>
  );
}
