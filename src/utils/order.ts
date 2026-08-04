import type { CartLine } from "../types";
import { formatPrice } from "../data/menu";
import { restaurant } from "../data/restaurant";

export interface CustomerInfo {
  name: string;
  phone: string;
  fulfillment: "pickup" | "delivery";
  address?: string;
  notes?: string;
}

export function buildOrderSummary(
  lines: CartLine[],
  subtotal: number,
  customer: CustomerInfo,
): string {
  const rows = lines.map(
    (l) =>
      `• ${l.quantity} x ${l.item.name} — ${formatPrice(l.item.price * l.quantity)}`,
  );

  const parts = [
    `New order — ${restaurant.name}`,
    "",
    ...rows,
    "",
    `Subtotal: ${formatPrice(subtotal)}`,
    "",
    `Customer: ${customer.name}`,
    `Phone: ${customer.phone}`,
    `Fulfillment: ${customer.fulfillment === "pickup" ? "Pickup in-store" : "Delivery"}`,
  ];

  if (customer.fulfillment === "delivery" && customer.address) {
    parts.push(`Delivery address: ${customer.address}`);
  }
  if (customer.notes) {
    parts.push(`Notes: ${customer.notes}`);
  }

  return parts.join("\n");
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${restaurant.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function buildMailtoUrl(message: string): string {
  const subject = encodeURIComponent(`New order — ${restaurant.name}`);
  const body = encodeURIComponent(message);
  return `mailto:${restaurant.email}?subject=${subject}&body=${body}`;
}
