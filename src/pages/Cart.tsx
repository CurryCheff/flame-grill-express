import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { formatPrice } from "../data/menu";
import { DishImage } from "../components/DishImage";
import {
  buildMailtoUrl,
  buildOrderSummary,
  buildWhatsAppUrl,
  type CustomerInfo,
} from "../utils/order";

type Fulfillment = "pickup" | "delivery";

export function Cart() {
  const { lines, setQuantity, removeItem, subtotal, clearCart } = useCart();

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [fulfillment, setFulfillment] = useState<Fulfillment>("pickup");
  const [address, setAddress] = useState("");
  const [notes, setNotes] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sentOrderNumber, setSentOrderNumber] = useState<string | null>(null);

  const customer: CustomerInfo = useMemo(
    () => ({ name: name.trim(), phone: phone.trim(), fulfillment, address: address.trim(), notes: notes.trim() }),
    [name, phone, fulfillment, address, notes],
  );

  function validate(): boolean {
    const next: Record<string, string> = {};
    if (!customer.name) next.name = "Please enter your name.";
    if (!customer.phone) next.phone = "Please enter a phone number.";
    if (customer.fulfillment === "delivery" && !customer.address) {
      next.address = "Please enter a delivery address.";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function handleCheckout(channel: "whatsapp" | "email") {
    if (!validate()) return;
    const message = buildOrderSummary(lines, subtotal, customer);
    if (channel === "whatsapp") {
      window.open(buildWhatsAppUrl(message), "_blank", "noopener,noreferrer");
    } else {
      window.location.href = buildMailtoUrl(message);
    }

    const orderNumber = `FGE-${Date.now().toString().slice(-6)}`;
    setSentOrderNumber(orderNumber);
    clearCart();
  }

  if (sentOrderNumber) {
    return (
      <div className="mx-auto flex max-w-lg flex-col items-center px-4 py-24 text-center">
        <div className="text-6xl">🎉</div>
        <h1 className="mt-4 font-display text-2xl font-extrabold text-charcoal">
          Order sent!
        </h1>
        <p className="mt-2 text-charcoal/70">
          Your order <span className="font-bold text-primary">#{sentOrderNumber}</span> has
          been prepared as a message — finish sending it in the app that just opened, and
          we'll get cooking as soon as it lands.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            to="/menu"
            className="rounded-full bg-primary px-6 py-3 text-sm font-bold text-white hover:bg-primary-dark"
          >
            Place Another Order
          </Link>
          <Link
            to="/"
            className="rounded-full border-2 border-charcoal/15 px-6 py-3 text-sm font-bold text-charcoal hover:border-primary hover:text-primary"
          >
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  if (lines.length === 0) {
    return (
      <div className="mx-auto flex max-w-lg flex-col items-center px-4 py-24 text-center">
        <div className="text-6xl">🛒</div>
        <h1 className="mt-4 font-display text-2xl font-extrabold text-charcoal">
          Your cart is empty
        </h1>
        <p className="mt-2 text-charcoal/70">
          Add something flame-grilled to get started.
        </p>
        <Link
          to="/menu"
          className="mt-6 rounded-full bg-primary px-6 py-3 text-sm font-bold text-white hover:bg-primary-dark"
        >
          Browse the Menu
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 md:px-6">
      <h1 className="font-display text-2xl font-extrabold text-charcoal sm:text-3xl">
        Your Order
      </h1>

      <ul className="mt-6 divide-y divide-black/5 rounded-2xl bg-white shadow-[var(--shadow-card)]">
        {lines.map(({ item, quantity }) => (
          <li key={item.id} className="flex items-center gap-4 p-4">
            <DishImage
              src={item.image}
              alt={item.name}
              category={item.category}
              className="h-16 w-16 flex-shrink-0 rounded-xl object-cover"
            />
            <div className="min-w-0 flex-1">
              <p className="truncate font-display text-sm font-bold text-charcoal">
                {item.name}
              </p>
              <p className="text-sm text-charcoal/60">{formatPrice(item.price)} each</p>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label={`Decrease quantity of ${item.name}`}
                onClick={() => setQuantity(item.id, quantity - 1)}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-charcoal/20 text-charcoal hover:border-primary hover:text-primary"
              >
                −
              </button>
              <span className="w-6 text-center text-sm font-bold" aria-live="polite">
                {quantity}
              </span>
              <button
                type="button"
                aria-label={`Increase quantity of ${item.name}`}
                onClick={() => setQuantity(item.id, quantity + 1)}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-charcoal/20 text-charcoal hover:border-primary hover:text-primary"
              >
                +
              </button>
            </div>

            <p className="w-16 text-right font-display text-sm font-bold text-charcoal">
              {formatPrice(item.price * quantity)}
            </p>

            <button
              type="button"
              aria-label={`Remove ${item.name} from cart`}
              onClick={() => removeItem(item.id)}
              className="text-charcoal/40 hover:text-primary"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </li>
        ))}
      </ul>

      <div className="mt-4 flex items-center justify-between rounded-2xl bg-white p-4 shadow-[var(--shadow-card)]">
        <span className="font-display text-lg font-bold text-charcoal">Subtotal</span>
        <span className="font-display text-xl font-extrabold text-primary">
          {formatPrice(subtotal)}
        </span>
      </div>

      {/* Customer details */}
      <div className="mt-8 rounded-2xl bg-white p-6 shadow-[var(--shadow-card)]">
        <h2 className="font-display text-lg font-bold text-charcoal">Your Details</h2>

        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="name" className="text-sm font-semibold text-charcoal">
              Full name
            </label>
            <input
              id="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Tendai Moyo"
              className="mt-1 w-full rounded-lg border border-charcoal/15 px-3 py-2.5 text-sm focus:border-primary"
            />
            {errors.name && <p className="mt-1 text-xs text-primary">{errors.name}</p>}
          </div>

          <div>
            <label htmlFor="phone" className="text-sm font-semibold text-charcoal">
              Phone number
            </label>
            <input
              id="phone"
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="077 123 4567"
              className="mt-1 w-full rounded-lg border border-charcoal/15 px-3 py-2.5 text-sm focus:border-primary"
            />
            {errors.phone && <p className="mt-1 text-xs text-primary">{errors.phone}</p>}
          </div>
        </div>

        <fieldset className="mt-4">
          <legend className="text-sm font-semibold text-charcoal">Fulfillment</legend>
          <div className="mt-2 flex gap-3">
            {(["pickup", "delivery"] as Fulfillment[]).map((option) => (
              <label
                key={option}
                className={`flex-1 cursor-pointer rounded-lg border px-4 py-2.5 text-center text-sm font-semibold capitalize transition-colors ${
                  fulfillment === option
                    ? "border-primary bg-primary/10 text-primary"
                    : "border-charcoal/15 text-charcoal/70"
                }`}
              >
                <input
                  type="radio"
                  name="fulfillment"
                  value={option}
                  checked={fulfillment === option}
                  onChange={() => setFulfillment(option)}
                  className="sr-only"
                />
                {option === "pickup" ? "Pickup in-store" : "Delivery"}
              </label>
            ))}
          </div>
        </fieldset>

        {fulfillment === "delivery" && (
          <div className="mt-4">
            <label htmlFor="address" className="text-sm font-semibold text-charcoal">
              Delivery address
            </label>
            <input
              id="address"
              type="text"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="House number, street, suburb"
              className="mt-1 w-full rounded-lg border border-charcoal/15 px-3 py-2.5 text-sm focus:border-primary"
            />
            {errors.address && <p className="mt-1 text-xs text-primary">{errors.address}</p>}
          </div>
        )}

        <div className="mt-4">
          <label htmlFor="notes" className="text-sm font-semibold text-charcoal">
            Notes (optional)
          </label>
          <textarea
            id="notes"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="E.g. no onions, extra spicy"
            rows={2}
            className="mt-1 w-full rounded-lg border border-charcoal/15 px-3 py-2.5 text-sm focus:border-primary"
          />
        </div>
      </div>

      {/* Checkout actions */}
      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <button
          type="button"
          onClick={() => handleCheckout("whatsapp")}
          className="flex-1 rounded-full bg-primary px-6 py-3.5 text-base font-bold text-white shadow-lg transition-transform hover:scale-[1.02] hover:bg-primary-dark"
        >
          💬 Send Order via WhatsApp
        </button>
        <button
          type="button"
          onClick={() => handleCheckout("email")}
          className="flex-1 rounded-full border-2 border-charcoal/15 px-6 py-3.5 text-base font-bold text-charcoal transition-colors hover:border-primary hover:text-primary"
        >
          ✉️ Send Order via Email
        </button>
      </div>
      <p className="mt-3 text-center text-xs text-charcoal/50">
        We'll open WhatsApp or your email app with your order pre-filled — just hit send.
      </p>
    </div>
  );
}
