import Link from "next/link";
import { restaurants } from "@/app/data/restaurants";
import RestaurantCard from "@/app/components/RestaurantCard";

export default function Home() {
  const featured = restaurants.slice(0, 3);

  return (
    <div>
      {/* Hero */}
      <section className="relative mx-auto max-w-6xl px-6 pt-16 pb-16 md:pt-24">
        <p className="eyebrow text-chili">06 kitchens · open now</p>
        <h1 className="font-display mt-4 max-w-4xl text-6xl leading-[0.95] md:text-8xl">
          Hungry?
          <br />
          <span className="text-chili">Good.</span>
        </h1>
        <p className="mt-6 max-w-xl text-lg text-paper/60">
          Six kitchens, zero compromises — slow curries, wood-fired grills,
          hand-pulled noodles, and a street cart that's been parked on the
          same corner since 1994. Ordered in seconds, on your table in thirty
          minutes.
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <Link
            href="/restaurants"
            className="font-mono border-2 border-chili bg-chili px-7 py-3.5 text-sm font-bold uppercase text-bg transition-transform hover:-translate-y-0.5"
          >
            Order now →
          </Link>
          <Link
            href="/about"
            className="font-mono border-2 border-paper/15 px-7 py-3.5 text-sm font-bold uppercase text-paper/70 transition-colors hover:border-paper/40 hover:text-paper"
          >
            How it's built
          </Link>
        </div>
      </section>

      <div className="hazard-rule" />

      {/* Featured */}
      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <p className="eyebrow text-paper/40">Featured today</p>
            <h2 className="font-display mt-2 text-4xl">Worth the wait</h2>
          </div>
          <Link href="/restaurants" className="eyebrow shrink-0 text-chili">
            See all →
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((restaurant) => (
            <RestaurantCard key={restaurant.id} restaurant={restaurant} />
          ))}
        </div>
      </section>
    </div>
  );
}
