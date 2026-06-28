"use client";

import { useCart } from "@/app/context/CartContext";
import { useToast } from "@/app/context/ToastContext";
import { MenuItem } from "@/app/data/restaurants";

const tagStyles: Record<string, string> = {
  veg: "bg-leaf/20 text-leaf",
  spicy: "bg-chili/20 text-chili",
  popular: "bg-turmeric/20 text-turmeric",
};

export default function MenuItemRow({
  item,
  restaurantId,
  restaurantName,
}: {
  item: MenuItem;
  restaurantId: string;
  restaurantName: string;
}) {
  const { addItem } = useCart();
  const { showToast } = useToast();

  function handleAdd() {
    addItem({
      restaurantId,
      restaurantName,
      itemId: item.id,
      name: item.name,
      price: item.price,
    });
    // CONCEPT: cross-context communication
    // This component calls two different contexts (cart + toast) from the
    // same click — the visible proof that the item was actually added,
    // rather than relying on a button label change alone.
    showToast(`Added ${item.name} to cart`);
  }

  return (
    <div className="flex items-center justify-between gap-4 border-b-2 border-paper/10 py-5 last:border-none">
      <div>
        <div className="flex items-center gap-2">
          <h4 className="font-medium">{item.name}</h4>
          {item.tag && (
            <span className={`eyebrow px-2 py-0.5 text-[0.6rem] ${tagStyles[item.tag]}`}>
              {item.tag}
            </span>
          )}
        </div>
        <p className="mt-1 text-sm text-paper/50">{item.description}</p>
        <p className="font-mono mt-2 text-sm text-paper/70">${item.price.toFixed(2)}</p>
      </div>
      <button
        onClick={handleAdd}
        className="font-mono shrink-0 border-2 border-paper/20 px-4 py-2 text-sm font-bold uppercase transition-colors hover:border-chili hover:bg-chili hover:text-bg"
      >
        Add
      </button>
    </div>
  );
}
