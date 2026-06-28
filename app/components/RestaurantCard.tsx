"use client";

import Link from "next/link";
import { Restaurant } from "@/app/data/restaurants";
import { useFavorites } from "@/app/context/FavoritesContext";
import { useCart } from "@/app/context/CartContext";
import { useToast } from "@/app/context/ToastContext";

// CONCEPT: a "quick add" pattern
// Real food-delivery apps usually let you add the restaurant's most popular
// dish straight from the listing card, without opening the full menu. This
// card now does that — clicking the heart toggles favorites, clicking the
// price chip at the bottom adds that dish to the cart directly. Both stop
// the click from also triggering the surrounding <Link> with
// e.preventDefault() + e.stopPropagation().
export default function RestaurantCard({ restaurant }: { restaurant: Restaurant }) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const { addItem } = useCart();
  const { showToast } = useToast();
  const favorited = isFavorite(restaurant.id);

  const popularItem =
    restaurant.menu.find((m) => m.tag === "popular") ?? restaurant.menu[0];

 function handleQuickAdd(e: React.MouseEvent) {
  e.preventDefault();
  e.stopPropagation();

  console.log("Button clicked");

  addItem({
    restaurantId: restaurant.id,
    restaurantName: restaurant.name,
    itemId: popularItem.id,
    name: popularItem.name,
    price: popularItem.price,
  });

  showToast(`Added ${popularItem.name} to cart`);
}

  return (
    <div className="card-tilt group relative overflow-hidden border-2 border-paper/10 bg-bg-raised">
      <button
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          toggleFavorite(restaurant.id);
        }}
        aria-label={favorited ? "Remove from favorites" : "Add to favorites"}
        className={`absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center border-2 text-lg transition-colors ${
          favorited
            ? "border-chili bg-chili text-bg"
            : "border-paper/20 bg-bg/70 text-paper/70 hover:border-chili hover:text-chili"
        }`}
      >
        {favorited ? "♥" : "♡"}
      </button>

      <Link href={`/restaurant/${restaurant.id}`} className="block">
        <div
          className="flex h-36 items-end p-4"
          style={{
            background: `linear-gradient(135deg, ${restaurant.accent}33, ${restaurant.accent}88)`,
          }}
        >
          <span
            className="eyebrow border-2 border-bg px-3 py-1 text-bg"
            style={{ backgroundColor: restaurant.accent }}
          >
            {restaurant.category}
          </span>
        </div>
        <div className="p-5">
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-display text-xl leading-tight">{restaurant.name}</h3>
            <span className="font-mono whitespace-nowrap text-sm text-paper/50">
              {restaurant.priceLevel}
            </span>
          </div>
          <p className="mt-1 text-sm text-paper/50">{restaurant.cuisine}</p>
          <div className="mt-4 flex items-center justify-between font-mono text-sm text-paper/70">
            <span>★ {restaurant.rating}</span>
            <span>{restaurant.deliveryTime}</span>
          </div>
        </div>
      </Link>

      {/* Quick add row — separate from the Link above, so it's a normal
          button click rather than a click nested inside an anchor. */}
      <div className="flex items-center justify-between border-t-2 border-paper/10 px-5 py-3">
        <div className="truncate pr-2 text-xs text-paper/40">
          <span className="text-paper/60">{popularItem.name}</span> · $
          {popularItem.price.toFixed(2)}
        </div>
        <button
          onClick={handleQuickAdd}
          className="font-mono shrink-0 border-2 border-paper/20 px-3 py-1.5 text-xs font-bold uppercase transition-colors hover:border-chili hover:bg-chili hover:text-bg"
        >
          + Add
        </button>
      </div>
    </div>
  );
}
