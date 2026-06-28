"use client";

import Link from "next/link";
import { restaurants } from "@/app/data/restaurants";
import { useFavorites } from "@/app/context/FavoritesContext";
import RestaurantCard from "@/app/components/RestaurantCard";

// CONCEPT: Deriving a filtered view from persisted state
// favoriteIds is just an array of strings in localStorage; this page maps
// those ids back onto the full restaurant objects to render real cards.
export default function FavoritesPage() {
  const { favoriteIds } = useFavorites();
  const favorites = restaurants.filter((r) => favoriteIds.includes(r.id));

  return (
    <div className="mx-auto max-w-6xl px-6 py-12">
      <p className="eyebrow text-chili">Saved for later</p>
      <h1 className="font-display mt-2 text-5xl">Favorites</h1>

      {favorites.length === 0 ? (
        <div className="mt-12 text-center">
          <p className="text-paper/50">
            No favorites yet — tap the heart on any restaurant card.
          </p>
          <Link
            href="/restaurants"
            className="font-mono mt-6 inline-block border-2 border-chili bg-chili px-7 py-3.5 text-sm font-bold uppercase text-bg"
          >
            Browse restaurants
          </Link>
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {favorites.map((r) => (
            <RestaurantCard key={r.id} restaurant={r} />
          ))}
        </div>
      )}
    </div>
  );
}
