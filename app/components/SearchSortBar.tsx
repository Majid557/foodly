"use client";

// CONCEPT: Multiple URL params working together
// Search text, category, and sort order all live in the URL at once
// (?q=...&category=...&sort=...). That's how most real listing pages work —
// the whole filter state is shareable/bookmarkable, and the back button
// just works because it's real browser history, not component state.

import { useRouter, useSearchParams } from "next/navigation";
import { useState, useEffect } from "react";

const sortOptions = [
  { value: "rating", label: "Top rated" },
  { value: "delivery", label: "Fastest delivery" },
  { value: "name", label: "A–Z" },
];

export default function SearchSortBar() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [query, setQuery] = useState(searchParams.get("q") ?? "");

  // Debounce: wait 300ms after typing stops before updating the URL,
  // so we're not pushing a new history entry on every keystroke.
  useEffect(() => {
    const timeout = setTimeout(() => {
      const params = new URLSearchParams(searchParams.toString());
      if (query) {
        params.set("q", query);
      } else {
        params.delete("q");
      }
      router.replace(`/restaurants?${params.toString()}`);
    }, 300);
    return () => clearTimeout(timeout);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query]);

  function setSort(value: string) {
    const params = new URLSearchParams(searchParams.toString());
    if (value === "rating") {
      params.delete("sort");
    } else {
      params.set("sort", value);
    }
    router.push(`/restaurants?${params.toString()}`);
  }

  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search restaurants or cuisine…"
        className="font-mono w-full max-w-sm border-2 border-paper/15 bg-bg-raised px-4 py-3 text-sm text-paper outline-none placeholder:text-paper/30 focus:border-chili"
      />
      <select
        defaultValue={searchParams.get("sort") ?? "rating"}
        onChange={(e) => setSort(e.target.value)}
        className="font-mono border-2 border-paper/15 bg-bg-raised px-4 py-3 text-sm text-paper outline-none focus:border-chili"
      >
        {sortOptions.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
}
