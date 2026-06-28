// app/data/restaurants.ts
//
// This file is our "database" for the tutorial — a plain array of objects.
// In a real app this would come from a real database (Postgres, MongoDB, etc.)
// via an API route or a server action. Keeping it here lets you focus on
// Next.js concepts (routing, components, data fetching) without needing a
// real backend yet.

export type MenuItem = {
  id: string;
  name: string;
  description: string;
  price: number;
  tag?: "veg" | "spicy" | "popular";
};

export type Restaurant = {
  id: string;
  name: string;
  cuisine: string;
  category: "Curry" | "Grill" | "Bakery" | "Noodles" | "Street Food";
  rating: number;
  deliveryTime: string;
  priceLevel: "$" | "$$" | "$$$";
  accent: string; // hex used for this restaurant's card accent
  blurb: string;
  menu: MenuItem[];
};

export const restaurants: Restaurant[] = [
  {
    id: "spice-route",
    name: "Spice Route",
    cuisine: "Pakistani · North Indian",
    category: "Curry",
    rating: 4.8,
    deliveryTime: "25–35 min",
    priceLevel: "$$",
    accent: "#c8482a",
    blurb: "Slow-cooked curries and tandoor classics from a family kitchen running since 1994.",
    menu: [
      { id: "m1", name: "Chicken Karahi", description: "Tomato-onion gravy, ginger, green chili", price: 11.5, tag: "popular" },
      { id: "m2", name: "Dal Makhani", description: "Black lentils, butter, slow-simmered overnight", price: 7.0, tag: "veg" },
      { id: "m3", name: "Seekh Kebab", description: "Charcoal-grilled minced lamb skewers", price: 9.0, tag: "spicy" },
      { id: "m4", name: "Garlic Naan", description: "Tandoor flatbread, roasted garlic, butter", price: 3.0 },
    ],
  },
  {
    id: "ember-grill",
    name: "Ember & Smoke",
    cuisine: "BBQ · Grill",
    category: "Grill",
    rating: 4.6,
    deliveryTime: "30–40 min",
    priceLevel: "$$$",
    accent: "#9c3520",
    blurb: "Wood-fired grill house — bone-in cuts, smoked low and slow, finished over open flame.",
    menu: [
      { id: "m1", name: "Smoked Brisket Plate", description: "12-hour smoke, pickles, house sauce", price: 16.0, tag: "popular" },
      { id: "m2", name: "Charred Corn", description: "Lime, chili butter, cotija", price: 5.5, tag: "veg" },
      { id: "m3", name: "Lamb Chops", description: "Rosemary marinade, char-grilled", price: 18.0, tag: "spicy" },
    ],
  },
  {
    id: "noodle-bar",
    name: "Canton Noodle Bar",
    cuisine: "Chinese · Noodles",
    category: "Noodles",
    rating: 4.5,
    deliveryTime: "20–30 min",
    priceLevel: "$",
    accent: "#d9a22b",
    blurb: "Hand-pulled noodles, made fresh every morning, served in broths simmered for 18 hours.",
    menu: [
      { id: "m1", name: "Beef Brisket Noodle Soup", description: "Hand-pulled noodles, 18-hr broth", price: 10.0, tag: "popular" },
      { id: "m2", name: "Veg Dan Dan Noodles", description: "Sesame-chili sauce, peanuts, scallion", price: 8.5, tag: "veg" },
      { id: "m3", name: "Mapo Tofu Rice", description: "Sichuan peppercorn, silken tofu", price: 9.0, tag: "spicy" },
    ],
  },
  {
    id: "daily-loaf",
    name: "Daily Loaf",
    cuisine: "Bakery · Cafe",
    category: "Bakery",
    rating: 4.7,
    deliveryTime: "15–25 min",
    priceLevel: "$",
    accent: "#4b6b3f",
    blurb: "Sourdough proofed for 24 hours, baked in small batches twice a day.",
    menu: [
      { id: "m1", name: "Sourdough Loaf", description: "24-hr proof, crackling crust", price: 6.0, tag: "veg" },
      { id: "m2", name: "Almond Croissant", description: "Laminated butter dough, toasted almond", price: 4.5, tag: "popular" },
      { id: "m3", name: "Spinach & Feta Bake", description: "Filo pastry, baked to order", price: 5.5, tag: "veg" },
    ],
  },
  {
    id: "street-cart",
    name: "Lahori Street Cart",
    cuisine: "Street Food",
    category: "Street Food",
    rating: 4.9,
    deliveryTime: "20–30 min",
    priceLevel: "$",
    accent: "#c8482a",
    blurb: "The chaat, the rolls, the fried things — straight off a cart recipe passed down two generations.",
    menu: [
      { id: "m1", name: "Chicken Bun Kebab", description: "Spiced patty, mint chutney, soft bun", price: 4.5, tag: "popular" },
      { id: "m2", name: "Aloo Chaat", description: "Crisp potato, tamarind, yogurt, sev", price: 3.5, tag: "veg" },
      { id: "m3", name: "Behari Roll", description: "Marinated beef, paratha-wrapped, chili sauce", price: 5.0, tag: "spicy" },
    ],
  },
  {
    id: "saffron-table",
    name: "Saffron Table",
    cuisine: "Persian · Curry",
    category: "Curry",
    rating: 4.6,
    deliveryTime: "30–40 min",
    priceLevel: "$$",
    accent: "#d9a22b",
    blurb: "Saffron rice, slow-braised stews, and herb-heavy plates built for sharing.",
    menu: [
      { id: "m1", name: "Saffron Chicken Tahchin", description: "Crisp rice cake, saffron, yogurt", price: 13.0, tag: "popular" },
      { id: "m2", name: "Ghormeh Sabzi", description: "Herb stew, kidney beans, dried lime", price: 12.0, tag: "veg" },
      { id: "m3", name: "Lamb Koobideh", description: "Charcoal-grilled minced lamb skewer", price: 14.5, tag: "spicy" },
    ],
  },
];

export function getRestaurantById(id: string): Restaurant | undefined {
  return restaurants.find((r) => r.id === id);
}

export const categories = [
  "All",
  "Curry",
  "Grill",
  "Noodles",
  "Bakery",
  "Street Food",
] as const;
