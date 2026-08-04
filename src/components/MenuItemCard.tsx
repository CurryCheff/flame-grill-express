import { useState } from "react";
import type { MenuItem } from "../types";
import { formatPrice } from "../data/menu";
import { useCart } from "../context/CartContext";
import { DishImage } from "./DishImage";

export function MenuItemCard({ item }: { item: MenuItem }) {
  const { addItem } = useCart();
  const [justAdded, setJustAdded] = useState(false);

  function handleAdd() {
    addItem(item, 1);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1400);
  }

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-[var(--shadow-card)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-card-hover)]">
      <div className="relative">
        <DishImage
          src={item.image}
          alt={item.name}
          category={item.category}
          className="h-44 w-full object-cover"
        />
        {item.popular && (
          <span className="absolute left-3 top-3 rounded-full bg-mustard px-2.5 py-1 text-xs font-bold text-charcoal shadow">
            Popular
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-display text-base font-bold leading-snug text-charcoal">
            {item.name}
          </h3>
          <span className="whitespace-nowrap font-display text-base font-bold text-primary">
            {formatPrice(item.price)}
          </span>
        </div>
        <p className="mt-1.5 flex-1 text-sm leading-relaxed text-charcoal/70">
          {item.description}
        </p>

        <button
          type="button"
          onClick={handleAdd}
          className={`mt-4 w-full rounded-xl px-4 py-2.5 text-sm font-bold transition-colors ${
            justAdded
              ? "animate-added-pop bg-green-600 text-white"
              : "bg-primary text-white hover:bg-primary-dark"
          }`}
        >
          {justAdded ? "Added ✓" : "Add to order"}
        </button>
      </div>
    </article>
  );
}
