import { useState, type FormEvent } from "react";
import { Reveal } from "../components/Reveal";
import { restaurant } from "../data/restaurant";
import { buildInquiryMailtoUrl, buildInquiryWhatsAppUrl } from "../utils/inquiry";

export function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError("Please fill in every field so we can get back to you.");
      return;
    }
    setError("");

    const subject = encodeURIComponent(`Website enquiry from ${name.trim()}`);
    const body = encodeURIComponent(
      `${message.trim()}\n\n— ${name.trim()} (${email.trim()})`,
    );
    window.location.href = `mailto:${restaurant.email}?subject=${subject}&body=${body}`;
    setSent(true);
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-14 md:px-6">
      <h1 className="font-display text-3xl font-extrabold text-charcoal sm:text-4xl">
        Get In Touch
      </h1>
      <p className="mt-2 max-w-xl text-charcoal/70">
        Questions, catering enquiries, or feedback — we'd love to hear from you.
      </p>

      <div className="mt-8 grid gap-8 lg:grid-cols-5">
        <Reveal className="lg:col-span-2">
          <div className="flex flex-col gap-4">
            <a
              href={`tel:${restaurant.phoneE164}`}
              className="flex items-center gap-4 rounded-2xl bg-white p-5 shadow-[var(--shadow-card)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-card-hover)]"
            >
              <span className="text-2xl">📞</span>
              <div>
                <p className="font-display font-bold text-charcoal">Call Us</p>
                <p className="text-sm text-charcoal/70">{restaurant.phoneDisplay}</p>
              </div>
            </a>

            <a
              href={buildInquiryWhatsAppUrl()}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-4 rounded-2xl bg-white p-5 shadow-[var(--shadow-card)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-card-hover)]"
            >
              <span className="text-2xl">💬</span>
              <div>
                <p className="font-display font-bold text-charcoal">WhatsApp</p>
                <p className="text-sm text-charcoal/70">Chat with the store directly</p>
              </div>
            </a>

            <a
              href={buildInquiryMailtoUrl()}
              className="flex items-center gap-4 rounded-2xl bg-white p-5 shadow-[var(--shadow-card)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-card-hover)]"
            >
              <span className="text-2xl">✉️</span>
              <div>
                <p className="font-display font-bold text-charcoal">Email</p>
                <p className="text-sm text-charcoal/70">{restaurant.email}</p>
              </div>
            </a>
          </div>
        </Reveal>

        <Reveal className="lg:col-span-3" delay={100}>
          {sent ? (
            <div className="flex h-full flex-col items-center justify-center rounded-2xl bg-white p-8 text-center shadow-[var(--shadow-card)]">
              <div className="text-5xl">✅</div>
              <h2 className="mt-4 font-display text-xl font-bold text-charcoal">
                Your email app should be open
              </h2>
              <p className="mt-2 text-sm text-charcoal/70">
                Just hit send over there and we'll reply as soon as we can.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSent(false);
                  setName("");
                  setEmail("");
                  setMessage("");
                }}
                className="mt-6 rounded-full bg-primary px-6 py-2.5 text-sm font-bold text-white hover:bg-primary-dark"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl bg-white p-6 shadow-[var(--shadow-card)]"
              noValidate
            >
              <div>
                <label htmlFor="contact-name" className="text-sm font-semibold text-charcoal">
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-charcoal/15 px-3 py-2.5 text-sm focus:border-primary"
                  placeholder="Your name"
                />
              </div>

              <div className="mt-4">
                <label htmlFor="contact-email" className="text-sm font-semibold text-charcoal">
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-charcoal/15 px-3 py-2.5 text-sm focus:border-primary"
                  placeholder="you@example.com"
                />
              </div>

              <div className="mt-4">
                <label htmlFor="contact-message" className="text-sm font-semibold text-charcoal">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  rows={5}
                  className="mt-1 w-full rounded-lg border border-charcoal/15 px-3 py-2.5 text-sm focus:border-primary"
                  placeholder="How can we help?"
                />
              </div>

              {error && <p className="mt-3 text-sm text-primary">{error}</p>}

              <button
                type="submit"
                className="mt-5 w-full rounded-full bg-primary px-6 py-3 text-sm font-bold text-white hover:bg-primary-dark"
              >
                Send Message
              </button>
            </form>
          )}
        </Reveal>
      </div>
    </div>
  );
}
