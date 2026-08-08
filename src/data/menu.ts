import type { Category, MenuItem } from "../types";

export const categories: { id: Category; label: string }[] = [
  { id: "starters", label: "Starters" },
  { id: "mains", label: "Mains" },
  { id: "sides", label: "Sides" },
  { id: "drinks", label: "Drinks" },
];

interface MenuItemContent {
  name: string;
  category: Category;
  price: number;
  description: string;
  image?: string;
  popular?: boolean;
  order?: number;
}

const modules = import.meta.glob("../content/menu/*.json", {
  eager: true,
}) as Record<string, { default: MenuItemContent }>;

export const menu: MenuItem[] = Object.entries(modules)
  .map(([path, mod]) => {
    const data = mod.default;
    const id = path.split("/").pop()!.replace(/\.json$/, "");
    const item: MenuItem = {
      id,
      name: data.name,
      category: data.category,
      price: data.price,
      description: data.description,
      image: data.image || undefined,
      popular: data.popular || undefined,
    };
    return { item, order: data.order ?? 100 };
  })
  .sort((a, b) => a.order - b.order)
  .map((entry) => entry.item);

export function formatPrice(price: number): string {
  return `$${price.toFixed(2)}`;
}
