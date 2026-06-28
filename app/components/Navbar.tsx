"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCart } from "@/app/context/CartContext";

const links = [
  { href: "/", label: "Home" },
  { href: "/restaurants", label: "Restaurants" },
  { href: "/favorites", label: "Favorites" },
  { href: "/about", label: "About" },
];

export default function Navbar() {
  const pathname = usePathname();
  const { totalItems } = useCart();

  return (
    <header className="sticky top-0 z-50 border-b-2 border-paper/10 bg-bg/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="font-display text-2xl font-black tracking-tight">
          FOOD<span className="text-chili">LY</span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`eyebrow transition-colors ${
                  active ? "text-chili" : "text-paper/50 hover:text-paper"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <Link
          href="/cart"
          className="relative flex items-center gap-2 border-2 border-chili bg-chili px-5 py-2.5 font-mono text-sm font-bold uppercase text-bg transition-transform hover:-translate-y-0.5 hover:bg-paper"
        >
          Cart
          {totalItems > 0 && (
            <span className="flex h-6 min-w-6 items-center justify-center bg-bg px-1 text-xs font-bold text-chili">
              {totalItems}
            </span>
          )}
        </Link>
      </div>
    </header>
  );
}
