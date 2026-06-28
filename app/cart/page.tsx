"use client";

import Link from "next/link";
import { useCart } from "@/app/context/CartContext";

export default function CartPage() {
  const { lines, removeItem, updateQuantity, subtotal } = useCart();

  if (lines.length === 0) {
    return (
      <div className="mx-auto max-w-2xl px-6 py-24 text-center">
        <p className="font-display text-7xl text-chili">0</p>
        <h1 className="font-display mt-6 text-4xl">Cart's empty.</h1>
        <p className="mt-3 text-paper/50">Add a dish or two and it'll show up here.</p>
        <Link
          href="/restaurants"
          className="font-mono mt-8 inline-block border-2 border-chili bg-chili px-7 py-3.5 text-sm font-bold uppercase text-bg"
        >
          Browse restaurants
        </Link>
      </div>
    );
  }

  const delivery = 2.99;
  const total = subtotal + delivery;

  return (
    <div className="mx-auto max-w-3xl px-6 py-12">
      <p className="eyebrow text-chili">Your order</p>
      <h1 className="font-display mt-2 text-5xl">Cart</h1>

      <div className="mt-8 divide-y-2 divide-paper/10 border-2 border-paper/10 bg-bg-raised">
        {lines.map((line) => (
          <div key={line.key} className="flex items-center justify-between gap-4 p-5">
            <div>
              <p className="font-medium">{line.name}</p>
              <p className="text-sm text-paper/40">{line.restaurantName}</p>
              <p className="font-mono mt-1 text-sm text-paper/70">${line.price.toFixed(2)}</p>
            </div>
            <div className="flex items-center gap-3">
              <div className="font-mono flex items-center border-2 border-paper/15">
                <button
                  onClick={() => updateQuantity(line.key, line.quantity - 1)}
                  className="px-3 py-1.5 text-paper/70 hover:text-chili"
                  aria-label={`Decrease ${line.name} quantity`}
                >
                  −
                </button>
                <span className="w-6 text-center text-sm">{line.quantity}</span>
                <button
                  onClick={() => updateQuantity(line.key, line.quantity + 1)}
                  className="px-3 py-1.5 text-paper/70 hover:text-chili"
                  aria-label={`Increase ${line.name} quantity`}
                >
                  +
                </button>
              </div>
              <button
                onClick={() => removeItem(line.key)}
                className="font-mono text-sm text-paper/30 hover:text-chili"
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 space-y-2 border-2 border-paper/10 bg-bg-raised p-6">
        <div className="font-mono flex justify-between text-sm text-paper/60">
          <span>Subtotal</span>
          <span>${subtotal.toFixed(2)}</span>
        </div>
        <div className="font-mono flex justify-between text-sm text-paper/60">
          <span>Delivery</span>
          <span>${delivery.toFixed(2)}</span>
        </div>
        <div className="hairline my-3" />
        <div className="font-display flex justify-between text-2xl">
          <span>Total</span>
          <span className="text-chili">${total.toFixed(2)}</span>
        </div>
      </div>

      <Link
        href="/checkout"
        className="font-mono mt-6 block border-2 border-chili bg-chili py-4 text-center text-sm font-bold uppercase text-bg transition-transform hover:-translate-y-0.5"
      >
        Go to checkout
      </Link>
    </div>
  );
}
