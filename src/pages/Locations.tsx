import { Reveal } from "../components/Reveal";
import { restaurant } from "../data/restaurant";

export function Locations() {
  const mapQuery = encodeURIComponent(restaurant.mapsQuery);
  const directionsUrl = `https://www.google.com/maps/search/?api=1&query=${mapQuery}`;
  const embedUrl = `https://www.google.com/maps?q=${mapQuery}&output=embed`;

  return (
    <div className="mx-auto max-w-5xl px-4 py-14 md:px-6">
      <h1 className="font-display text-3xl font-extrabold text-charcoal sm:text-4xl">
        Locations & Hours
      </h1>
      <p className="mt-2 max-w-xl text-charcoal/70">
        One store, always fired up. Come through, or order ahead and skip the queue.
      </p>

      <div className="mt-8 grid gap-8 lg:grid-cols-2">
        <Reveal>
          <div className="overflow-hidden rounded-2xl shadow-[var(--shadow-card)]">
            <iframe
              title={`Map showing ${restaurant.name} location`}
              src={embedUrl}
              className="h-80 w-full border-0 lg:h-full lg:min-h-[360px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </Reveal>

        <div className="flex flex-col gap-6">
          <Reveal delay={100}>
            <div className="rounded-2xl bg-white p-6 shadow-[var(--shadow-card)]">
              <h2 className="font-display text-lg font-bold text-charcoal">
                📍 Harare CBD
              </h2>
              <p className="mt-2 text-sm text-charcoal/70">{restaurant.address}</p>
              <div className="mt-4 flex flex-wrap gap-3">
                <a
                  href={directionsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full bg-primary px-5 py-2.5 text-sm font-bold text-white transition-transform hover:scale-105 hover:bg-primary-dark"
                >
                  Get Directions
                </a>
                <a
                  href={`tel:${restaurant.phoneE164}`}
                  className="rounded-full border-2 border-charcoal/15 px-5 py-2.5 text-sm font-bold text-charcoal transition-colors hover:border-primary hover:text-primary"
                >
                  Call the Store
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal delay={200}>
            <div className="rounded-2xl bg-white p-6 shadow-[var(--shadow-card)]">
              <h2 className="font-display text-lg font-bold text-charcoal">
                🕒 Opening Hours
              </h2>
              <table className="mt-3 w-full text-sm">
                <tbody>
                  {restaurant.hours.map((h) => (
                    <tr key={h.day} className="border-t border-black/5 first:border-t-0">
                      <td className="py-2.5 font-semibold text-charcoal">{h.day}</td>
                      <td className="py-2.5 text-right text-charcoal/70">{h.time}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>
        </div>
      </div>
    </div>
  );
}
