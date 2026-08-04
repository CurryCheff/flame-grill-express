import { useState } from "react";
import type { Category } from "../types";

const categoryIcon: Record<Category, string> = {
  starters: "🍢",
  mains: "🍗",
  sides: "🍟",
  drinks: "🥤",
};

const categoryGradient: Record<Category, string> = {
  starters: "from-primary to-primary-dark",
  mains: "from-primary-dark to-charcoal",
  sides: "from-mustard to-primary",
  drinks: "from-charcoal to-primary-dark",
};

interface DishImageProps {
  src?: string;
  alt: string;
  category: Category;
  className?: string;
}

export function DishImage({ src, alt, category, className = "" }: DishImageProps) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className={`flex items-center justify-center bg-gradient-to-br ${categoryGradient[category]} ${className}`}
        role="img"
        aria-label={alt}
      >
        <span className="text-5xl drop-shadow-md" aria-hidden="true">
          {categoryIcon[category]}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      className={className}
      onError={() => setFailed(true)}
    />
  );
}
