import { Suspense } from "react";
import { restaurants, Restaurant } from "@/app/data/restaurants";
import RestaurantCard from "@/app/components/RestaurantCard";
import CategoryFilter from "@/app/components/CategoryFilter";
import SearchSortBar from "@/app/components/SearchSortBar";

function sortRestaurants(list: Restaurant[], sort: string) {
  const copy = [...list];
  if (sort === "delivery") {
    return copy.sort(
      (a, b) => parseInt(a.deliveryTime) - parseInt(b.deliveryTime)
    );
  }
  if (sort === "name") {
    return copy.sort((a, b) => a.name.localeCompare(b.name));
  }
  return copy.sort((a, b) => b.rating - a.rating);
}

export default async function RestaurantsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; q?: string; sort?: string }>;
}) {
  const { category, q, sort } = await searchParams;

  let filtered = restaurants;
  if (category && category !== "All") {
    filtered = filtered.filter((r) => r.category === category);
  }
  if (q) {
    const needle = q.toLowerCase();
    filtered = filtered.filter(
      (r) =>
        r.name.toLowerCase().includes(needle) ||
        r.cuisine.toLowerCase().includes(needle)
    );
  }
  filtered = sortRestaurants(filtered, sort ?? "rating");

  return (
    <div className="mx-auto max-w-6xl px-6 py-12">
      <p className="eyebrow text-chili">Every kitchen, one list</p>
      <h1 className="font-display mt-2 text-5xl">Restaurants</h1>

      <div className="mt-8 space-y-6">
        <Suspense fallback={<div className="h-12" />}>
          <SearchSortBar />
        </Suspense>
        <Suspense fallback={<div className="h-10" />}>
          <CategoryFilter />
        </Suspense>
      </div>

      <p className="font-mono mt-6 text-sm text-paper/40">
        {filtered.length} {filtered.length === 1 ? "result" : "results"}
      </p>

      <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((restaurant) => (
          <RestaurantCard key={restaurant.id} restaurant={restaurant} />
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="mt-12 text-center text-paper/40">
          Nothing matches that search. Try a different term or category.
        </p>
      )}
    </div>
  );
}
