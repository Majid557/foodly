"use client";

import {
  createContext,
  useContext,
  useState,
  useMemo,
  useEffect,
  ReactNode,
} from "react";

export type CartLine = {
  key: string;
  restaurantId: string;
  restaurantName: string;
  itemId: string;
  name: string;
  price: number;
  quantity: number;
};

type CartContextType = {
  lines: CartLine[];
  addItem: (line: Omit<CartLine, "quantity" | "key">) => void;
  removeItem: (key: string) => void;
  updateQuantity: (key: string, quantity: number) => void;
  clearCart: () => void;
  totalItems: number;
  subtotal: number;
};

const CartContext = createContext<CartContextType | undefined>(undefined);

const STORAGE_KEY = "foodly:cart";

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [hydrated, setHydrated] = useState(false);

  // Load cart from localStorage
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);

      if (raw) {
        const parsed = JSON.parse(raw);
        console.log("Loaded cart from localStorage:", parsed);
        setLines(parsed);
      }
    } catch (err) {
      console.error("Failed to load cart:", err);
    }

    setHydrated(true);
  }, []);

  // Save cart to localStorage
  useEffect(() => {
    if (!hydrated) return;

    console.log("Saving cart:", lines);

    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
  }, [lines, hydrated]);

  // Debug every cart update
  useEffect(() => {
    console.log("================================");
    console.log("Cart State Changed");
    console.table(lines);
    console.log("Total Items:", totalItems);
    console.log("Subtotal:", subtotal);
    console.log("================================");
  }, [lines]);

  function addItem(line: Omit<CartLine, "quantity" | "key">) {
    console.log("============== ADD ITEM ==============");
    console.log("Incoming Item:", line);

    const key = `${line.restaurantId}:${line.itemId}`;

    setLines((prev) => {
      console.log("Previous Cart:", prev);

      const existing = prev.find((l) => l.key === key);

      let updated: CartLine[];

      if (existing) {
        console.log("Item already exists. Increasing quantity.");

        updated = prev.map((l) =>
          l.key === key
            ? { ...l, quantity: l.quantity + 1 }
            : l
        );
      } else {
        console.log("Adding new item.");

        updated = [...prev, { ...line, key, quantity: 1 }];
      }

      console.log("Updated Cart:", updated);

      return updated;
    });
  }

  function removeItem(key: string) {
    console.log("Removing:", key);

    setLines((prev) => prev.filter((l) => l.key !== key));
  }

  function updateQuantity(key: string, quantity: number) {
    console.log("Updating Quantity:", key, quantity);

    if (quantity <= 0) {
      removeItem(key);
      return;
    }

    setLines((prev) =>
      prev.map((l) =>
        l.key === key
          ? { ...l, quantity }
          : l
      )
    );
  }

  function clearCart() {
    console.log("Clearing cart");
    setLines([]);
  }

  const totalItems = useMemo(
    () => lines.reduce((sum, l) => sum + l.quantity, 0),
    [lines]
  );

  const subtotal = useMemo(
    () => lines.reduce((sum, l) => sum + l.price * l.quantity, 0),
    [lines]
  );

  return (
    <CartContext.Provider
      value={{
        lines,
        addItem,
        removeItem,
        updateQuantity,
        clearCart,
        totalItems,
        subtotal,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);

  if (!ctx) {
    throw new Error("useCart must be used inside a <CartProvider>");
  }

  return ctx;
}