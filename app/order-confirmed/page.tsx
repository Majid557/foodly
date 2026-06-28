"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type Order = { orderId: string; name: string; address: string; total: number };

// CONCEPT: Reading sessionStorage on mount
// This page is a Client Component because sessionStorage only exists in
// the browser, not on the server. We read it once after mount.
export default function OrderConfirmedPage() {
  const [order, setOrder] = useState<Order | null>(null);

  useEffect(() => {
    const raw = window.sessionStorage.getItem("foodly:lastOrder");
    if (raw) setOrder(JSON.parse(raw));
  }, []);

  if (!order) {
    return (
      <div className="mx-auto max-w-xl px-6 py-24 text-center">
        <h1 className="font-display text-4xl">No recent order found.</h1>
        <Link
          href="/restaurants"
          className="font-mono mt-8 inline-block border-2 border-chili bg-chili px-7 py-3.5 text-sm font-bold uppercase text-bg"
        >
          Browse restaurants
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-xl px-6 py-24 text-center">
      <p className="font-display text-7xl text-leaf">✓</p>
      <h1 className="font-display mt-6 text-4xl">Order placed.</h1>
      <p className="font-mono mt-3 text-paper/60">
        Confirmation <span className="text-chili">#{order.orderId}</span>
      </p>

      <div className="mt-8 border-2 border-paper/10 bg-bg-raised p-6 text-left">
        <div className="flex justify-between text-sm text-paper/60">
          <span>Name</span>
          <span className="text-paper">{order.name}</span>
        </div>
        <div className="mt-2 flex justify-between text-sm text-paper/60">
          <span>Delivering to</span>
          <span className="text-paper">{order.address}</span>
        </div>
        <div className="hairline my-4" />
        <div className="font-display flex justify-between text-xl">
          <span>Total paid</span>
          <span className="text-chili">${order.total.toFixed(2)}</span>
        </div>
      </div>

      <p className="mt-6 text-sm text-paper/40">
        Estimated delivery: 25–35 minutes.
      </p>

      <Link
        href="/restaurants"
        className="font-mono mt-8 inline-block border-2 border-paper/15 px-7 py-3.5 text-sm font-bold uppercase text-paper/70 hover:border-paper/40 hover:text-paper"
      >
        Order something else
      </Link>
    </div>
  );
}
