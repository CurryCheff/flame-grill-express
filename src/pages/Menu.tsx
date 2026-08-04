import { categories, menu } from "../data/menu";
import { MenuItemCard } from "../components/MenuItemCard";
import { Reveal } from "../components/Reveal";

export function Menu() {
  return (
    <div>
      <section className="bg-charcoal py-12 text-center text-white">
        <div className="mx-auto max-w-3xl px-4">
          <h1 className="font-display text-3xl font-extrabold sm:text-4xl">
            Our Menu
          </h1>
          <p className="mt-2 text-white/70">
            Flame-grilled favourites, sides and drinks — add what you're
            craving, checkout takes seconds.
          </p>
        </div>
      </section>

      <nav
        aria-label="Menu categories"
        className="sticky top-[57px] z-40 border-b border-black/5 bg-cream/95 backdrop-blur"
      >
        <div className="mx-auto flex max-w-6xl gap-2 overflow-x-auto px-4 py-3 md:px-6">
          {categories.map((cat) => (
            <a
              key={cat.id}
              href={`#${cat.id}`}
              className="whitespace-nowrap rounded-full border border-charcoal/15 px-4 py-1.5 text-sm font-semibold text-charcoal transition-colors hover:border-primary hover:text-primary"
            >
              {cat.label}
            </a>
          ))}
        </div>
      </nav>

      <div className="mx-auto max-w-6xl px-4 py-10 md:px-6">
        {categories.map((cat) => {
          const items = menu.filter((item) => item.category === cat.id);
          return (
            <section key={cat.id} id={cat.id} className="scroll-mt-32 py-6">
              <Reveal>
                <h2 className="font-display text-2xl font-extrabold text-charcoal">
                  {cat.label}
                </h2>
              </Reveal>
              <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {items.map((item, i) => (
                  <Reveal key={item.id} className="h-full" delay={(i % 3) * 80}>
                    <MenuItemCard item={item} />
                  </Reveal>
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
