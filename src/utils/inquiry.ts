import { restaurant } from "../data/restaurant";

const INQUIRY_MESSAGE =
  "Hi! I came across the Flame Grill Express demo site and I'd like to enquire about getting a website like this built for my own business.";

export function buildInquiryWhatsAppUrl(): string {
  return `https://wa.me/${restaurant.whatsappNumber}?text=${encodeURIComponent(INQUIRY_MESSAGE)}`;
}

export function buildInquiryMailtoUrl(): string {
  const subject = encodeURIComponent("Website enquiry — inspired by your Flame Grill Express demo");
  const body = encodeURIComponent(INQUIRY_MESSAGE);
  return `mailto:${restaurant.email}?subject=${subject}&body=${body}`;
}
