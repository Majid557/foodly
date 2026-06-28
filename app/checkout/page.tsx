"use client";

import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "@/app/context/CartContext";

function generateOrderId() {
  return `FD-${Math.floor(100000 + Math.random() * 900000)}`;
}

export default function CheckoutPage() {
  const { lines, subtotal, clearCart } = useCart();
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({ name: "", address: "", phone: "" });

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    const orderId = generateOrderId();
    // CONCEPT: passing data forward without a database
    // We stash the confirmed order in sessionStorage so the confirmation
    // page can read it after redirect, without needing a real backend yet.
    setTimeout(() => {
      window.sessionStorage.setItem(
        "foodly:lastOrder",
        JSON.stringify({ orderId, name: form.name, address: form.address, total: subtotal + 2.99 })
      );
      clearCart();
      router.push(`/order-confirmed?id=${orderId}`);
    }, 900);
  }

  if (lines.length === 0 && !submitting) {
    return (
      <div className="mx-auto max-w-xl px-6 py-24 text-center">
        <h1 className="font-display text-4xl">Nothing to check out.</h1>
        <p className="mt-3 text-paper/50">Add something to your cart first.</p>
      </div>
    );
  }

  const total = subtotal + 2.99;

  return (
    <div className="mx-auto max-w-2xl px-6 py-12">
      <p className="eyebrow text-chili">Last step</p>
      <h1 className="font-display mt-2 text-5xl">Checkout</h1>

      <form onSubmit={handleSubmit} className="mt-8 space-y-5">
        <div>
          <label htmlFor="name" className="eyebrow block text-paper/40">
            Full name
          </label>
          <input
            id="name"
            name="name"
            required
            value={form.name}
            onChange={handleChange}
            className="font-mono mt-2 w-full border-2 border-paper/15 bg-bg-raised px-4 py-3 text-paper outline-none focus:border-chili"
            placeholder="Ayesha Khan"
          />
        </div>
        <div>
          <label htmlFor="address" className="eyebrow block text-paper/40">
            Delivery address
          </label>
          <input
            id="address"
            name="address"
            required
            value={form.address}
            onChange={handleChange}
            className="font-mono mt-2 w-full border-2 border-paper/15 bg-bg-raised px-4 py-3 text-paper outline-none focus:border-chili"
            placeholder="Street, area, city"
          />
        </div>
        <div>
          <label htmlFor="phone" className="eyebrow block text-paper/40">
            Phone number
          </label>
          <input
            id="phone"
            name="phone"
            required
            value={form.phone}
            onChange={handleChange}
            className="font-mono mt-2 w-full border-2 border-paper/15 bg-bg-raised px-4 py-3 text-paper outline-none focus:border-chili"
            placeholder="03xx-xxxxxxx"
          />
        </div>

        <div className="border-2 border-paper/10 bg-bg-raised p-5">
          <div className="font-display flex justify-between text-xl">
            <span>Total due</span>
            <span className="text-chili">${total.toFixed(2)}</span>
          </div>
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="font-mono w-full border-2 border-chili bg-chili py-4 text-sm font-bold uppercase text-bg transition-transform hover:-translate-y-0.5 disabled:opacity-60"
        >
          {submitting ? "Placing order…" : "Place order"}
        </button>
      </form>
    </div>
  );
}
