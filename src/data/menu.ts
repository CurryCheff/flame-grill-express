import type { Category, MenuItem } from "../types";

export const categories: { id: Category; label: string }[] = [
  { id: "starters", label: "Starters" },
  { id: "mains", label: "Mains" },
  { id: "sides", label: "Sides" },
  { id: "drinks", label: "Drinks" },
];

export const menu: MenuItem[] = [
  // Starters
  {
    id: "peri-peri-wings",
    name: "Peri-Peri Chicken Wings (6pc)",
    category: "starters",
    price: 4.5,
    description:
      "Flame-grilled wings tossed in our house peri-peri sauce, served with a spicy dip on the side.",
  },
  {
    id: "beef-samosas",
    name: "Beef Samosas (3pc)",
    category: "starters",
    price: 2.5,
    description:
      "Crispy golden pastry parcels packed with spiced beef mince and onion, served with chutney.",
  },
  {
    id: "chicken-gizzards",
    name: "Chicken Gizzards & Chips",
    category: "starters",
    price: 4.0,
    description:
      "Peri-peri grilled gizzards, tender and smoky, served with a side of hand-cut chips.",
    image: "/images/menu/chicken-gizzards.jpg",
    popular: true,
  },

  // Mains
  {
    id: "quarter-chicken",
    name: "Flame-Grilled Quarter Chicken",
    category: "mains",
    price: 5.5,
    description:
      "Our signature peri-peri marinated quarter chicken, flame-grilled to order, served with chips and coleslaw.",
    popular: true,
  },
  {
    id: "half-chicken-combo",
    name: "Half Chicken Combo",
    category: "mains",
    price: 9.0,
    description:
      "Half a flame-grilled peri-peri chicken with chips, coleslaw and a 500ml soft drink.",
  },
  {
    id: "boerewors-roll",
    name: "Beef Boerewors Roll",
    category: "mains",
    price: 3.5,
    description:
      "Grilled boerewors in a fresh roll with tomato relish and grilled onions.",
  },
  {
    id: "zambezi-burger",
    name: "Zambezi Flame Burger",
    category: "mains",
    price: 4.8,
    description:
      "Flame-grilled beef patty, melted cheddar, lettuce, tomato and house peri-peri mayo in a toasted bun.",
    image: "/images/menu/zambezi-burger.jpg",
    popular: true,
  },
  {
    id: "sadza-chicken-stew",
    name: "Sadza & Chicken Stew",
    category: "mains",
    price: 5.0,
    description:
      "Soft white sadza served with a rich tomato-and-onion chicken stew, Zimbabwean style.",
  },

  // Sides
  {
    id: "chips",
    name: "Hand-Cut Chips",
    category: "sides",
    price: 2.0,
    description: "Golden, crispy hand-cut potato chips, salted to order.",
    image: "/images/menu/chips.jpg",
  },
  {
    id: "coleslaw",
    name: "Creamy Coleslaw",
    category: "sides",
    price: 1.5,
    description: "Fresh cabbage and carrot slaw in a light creamy dressing.",
  },
  {
    id: "muriwo",
    name: "Sautéed Muriwo",
    category: "sides",
    price: 1.8,
    description:
      "Traditional leafy greens sautéed with onion and tomato, Zimbabwean home-style.",
    image: "/images/menu/muriwo.jpg",
  },

  // Drinks
  {
    id: "mazoe",
    name: "Mazoe Orange Crush",
    category: "drinks",
    price: 1.2,
    description: "Ice-cold Zimbabwe's favourite orange cordial, served chilled.",
    image: "/images/menu/mazoe.jpg",
    popular: true,
  },
  {
    id: "soft-drink",
    name: "Coke / Sprite / Fanta (500ml)",
    category: "drinks",
    price: 1.0,
    description: "Ice-cold soft drink — pick your favourite.",
  },
  {
    id: "water",
    name: "Still Water (500ml)",
    category: "drinks",
    price: 0.8,
    description: "Chilled still water.",
  },
];

export function formatPrice(price: number): string {
  return `$${price.toFixed(2)}`;
}
