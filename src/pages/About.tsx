import { Reveal } from "../components/Reveal";

export function About() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 md:px-6">
      <Reveal>
        <h1 className="font-display text-3xl font-extrabold text-charcoal sm:text-4xl">
          Our Story
        </h1>
      </Reveal>

      <Reveal delay={100}>
        <div className="mt-6 space-y-5 text-lg leading-relaxed text-charcoal/80">
          <p>
            Flame Grill Express started in 2019 as a single charcoal grill on
            Robert Mugabe Road, run by a family who believed Harare deserved
            peri-peri chicken that actually tasted flame-grilled — not
            microwaved, not left under a heat lamp.
          </p>
          <p>
            Today we still fire every order fresh on the grill, from our
            signature quarter chicken to boerewors rolls and sadza served the
            way it's meant to be. What's changed is how easy it is to order:
            build your plate online and it's ready when you walk in.
          </p>
          <p>
            No call centre, no guesswork — just flame-grilled food, made to
            order, every time.
          </p>
        </div>
      </Reveal>
    </div>
  );
}
