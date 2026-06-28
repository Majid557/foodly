"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { categories } from "@/app/data/restaurants";

export default function CategoryFilter() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const active = searchParams.get("category") ?? "All";

  function selectCategory(category: string) {
    const params = new URLSearchParams(searchParams.toString());
    if (category === "All") {
      params.delete("category");
    } else {
      params.set("category", category);
    }
    router.push(`/restaurants?${params.toString()}`);
  }

  return (
    <div className="flex flex-wrap gap-2">
      {categories.map((category) => (
        <button
          key={category}
          onClick={() => selectCategory(category)}
          className={`eyebrow border-2 px-4 py-2 transition-colors ${
            active === category
              ? "border-chili bg-chili text-bg"
              : "border-paper/15 text-paper/50 hover:border-paper/40 hover:text-paper"
          }`}
        >
          {category}
        </button>
      ))}
    </div>
  );
}
