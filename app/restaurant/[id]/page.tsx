import { notFound } from "next/navigation";
import { getRestaurantById } from "@/app/data/restaurants";
import MenuItemRow from "@/app/components/MenuItemRow";

export default async function RestaurantPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const restaurant = getRestaurantById(id);

  if (!restaurant) {
    notFound();
  }

  return (
    <div>
      <section
        className="border-b-2 border-paper/10 px-6 py-16"
        style={{
          background: `linear-gradient(160deg, ${restaurant.accent}33, transparent 70%)`,
        }}
      >
        <div className="mx-auto max-w-4xl">
          <span
            className="eyebrow inline-block border-2 border-bg px-3 py-1 text-bg"
            style={{ backgroundColor: restaurant.accent }}
          >
            {restaurant.category}
          </span>
          <h1 className="font-display mt-4 text-5xl md:text-6xl">
            {restaurant.name}
          </h1>
          <p className="mt-3 max-w-xl text-paper/60">{restaurant.blurb}</p>
          <div className="font-mono mt-6 flex flex-wrap gap-6 text-sm text-paper/70">
            <span>★ {restaurant.rating}</span>
            <span>{restaurant.deliveryTime}</span>
            <span>{restaurant.priceLevel}</span>
            <span>{restaurant.cuisine}</span>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-6 py-12">
        <h2 className="font-display text-3xl">Menu</h2>
        <div className="mt-4">
          {restaurant.menu.map((item) => (
            <MenuItemRow
              key={item.id}
              item={item}
              restaurantId={restaurant.id}
              restaurantName={restaurant.name}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
