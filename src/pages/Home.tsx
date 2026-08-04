import { Link } from "react-router-dom";
import { menu } from "../data/menu";
import { MenuItemCard } from "../components/MenuItemCard";
import { Reveal } from "../components/Reveal";
import { restaurant } from "../data/restaurant";
import { useParallax } from "../hooks/useParallax";

const featured = menu.filter((item) => item.popular);

export function Home() {
  const { containerRef, layerRef } = useParallax<HTMLElement, HTMLDivElement>(0.3);

  return (
    <div>
      {/* Hero */}
      <section ref={containerRef} className="relative overflow-hidden bg-charcoal">
        <div
          ref={layerRef}
          data-parallax-layer
          className="absolute -inset-y-[15%] inset-x-0 will-change-transform"
        >
          <img
            src="/images/hero.jpg"
            alt="Flame-grilled Zambezi burger with melted cheddar and golden chips, Flame Grill Express signature dish"
            className="h-full w-full object-cover object-[75%_50%] opacity-60"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal via-charcoal/80 to-transparent" />

        <div className="relative mx-auto flex min-h-[520px] max-w-6xl flex-col justify-center px-4 py-20 md:px-6">
          <span className="mb-4 inline-block w-fit animate-[page-fade-in_0.6s_ease_both] rounded-full bg-mustard px-4 py-1.5 text-xs font-bold uppercase tracking-wide text-charcoal">
            Now open for online orders
          </span>
          <h1 className="max-w-xl animate-[page-fade-in_0.7s_ease_both] font-display text-4xl font-extrabold leading-tight text-white sm:text-5xl md:text-6xl">
            Flame-grilled.
            <br />
            <span className="text-primary">Fired fresh,</span> not fried slow.
          </h1>
          <p className="mt-5 max-w-md animate-[page-fade-in_0.8s_ease_both] text-lg text-white/80">
            {restaurant.name} brings you peri-peri chicken, boerewors and
            Zimbabwean favourites — ordered online, ready when you arrive.
          </p>
          <div className="mt-8 flex animate-[page-fade-in_0.9s_ease_both] flex-wrap gap-3">
            <Link
              to="/menu"
              className="rounded-full bg-primary px-8 py-3.5 text-base font-bold text-white shadow-lg transition-transform hover:scale-105 hover:bg-primary-dark"
            >
              Order Now
            </Link>
            <Link
              to="/locations"
              className="rounded-full border-2 border-white/30 px-8 py-3.5 text-base font-bold text-white transition-colors hover:bg-white/10"
            >
              Find Our Store
            </Link>
          </div>
        </div>
      </section>

      {/* Why us */}
      <section className="mx-auto max-w-6xl px-4 py-14 md:px-6">
        <div className="grid gap-6 sm:grid-cols-3">
          {[
            { icon: "🔥", title: "Flame-Grilled Daily", text: "Every piece of chicken hits the flame grill fresh, never sitting in a warmer." },
            { icon: "⚡", title: "Order Online, Skip the Queue", text: "Build your order, send it straight to us on WhatsApp, and collect on your time." },
            { icon: "🇿🇼", title: "Proudly Zimbabwean", text: "Peri-peri, sadza, boerewors and Mazoe — the flavours you grew up on." },
          ].map((f, i) => (
            <Reveal key={f.title} delay={i * 100}>
              <div className="h-full rounded-2xl bg-white p-6 text-center shadow-[var(--shadow-card)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-card-hover)]">
                <div className="text-4xl">{f.icon}</div>
                <h3 className="mt-3 font-display text-lg font-bold text-charcoal">{f.title}</h3>
                <p className="mt-2 text-sm text-charcoal/70">{f.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Featured items */}
      <section className="bg-white py-14">
        <div className="mx-auto max-w-6xl px-4 md:px-6">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <h2 className="font-display text-2xl font-extrabold text-charcoal sm:text-3xl">
                  Crowd Favourites
                </h2>
                <p className="mt-1 text-charcoal/60">
                  The dishes our regulars order again and again.
                </p>
              </div>
              <Link to="/menu" className="text-sm font-bold text-primary hover:underline">
                View full menu →
              </Link>
            </div>
          </Reveal>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((item, i) => (
              <Reveal key={item.id} className="h-full" delay={i * 80}>
                <MenuItemCard item={item} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA strip */}
      <section className="bg-primary">
        <Reveal>
          <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-4 py-12 text-center md:px-6">
            <h2 className="font-display text-2xl font-extrabold text-white sm:text-3xl">
              Hungry right now?
            </h2>
            <p className="max-w-md text-white/90">
              Browse the full menu, build your order, and send it to us in two taps.
            </p>
            <Link
              to="/menu"
              className="rounded-full bg-charcoal px-8 py-3.5 text-base font-bold text-white shadow-lg transition-transform hover:scale-105"
            >
              Start Your Order
            </Link>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
