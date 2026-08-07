import { Link } from "react-router-dom";
import { Logo } from "./Logo";
import { restaurant } from "../data/restaurant";
import { buildInquiryMailtoUrl, buildInquiryWhatsAppUrl } from "../utils/inquiry";

export function Footer() {
  return (
    <footer className="bg-charcoal text-white">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 md:grid-cols-3 md:px-6">
        <div>
          <p className="flex items-center gap-2 font-display text-xl font-extrabold">
            <Logo className="h-7 w-7 flex-shrink-0" />
            Flame Grill <span className="text-mustard">Express</span>
          </p>
          <p className="mt-3 max-w-xs text-sm text-white/70">
            Flame-grilled peri-peri chicken and Zimbabwean favourites, fired
            fresh and ready fast — order online, skip the queue.
          </p>
        </div>

        <div>
          <p className="font-display text-sm font-semibold uppercase tracking-wide text-mustard">
            Quick Links
          </p>
          <ul className="mt-3 space-y-2 text-sm text-white/80">
            <li><Link to="/menu" className="hover:text-white">Order Now</Link></li>
            <li><Link to="/locations" className="hover:text-white">Locations & Hours</Link></li>
            <li><Link to="/about" className="hover:text-white">About Us</Link></li>
            <li><Link to="/contact" className="hover:text-white">Contact</Link></li>
          </ul>
        </div>

        <div>
          <p className="font-display text-sm font-semibold uppercase tracking-wide text-mustard">
            Get In Touch
          </p>
          <ul className="mt-3 space-y-2 text-sm text-white/80">
            <li>
              <a href={`tel:${restaurant.phoneE164}`} className="hover:text-white">
                📞 {restaurant.phoneDisplay}
              </a>
            </li>
            <li>
              <a
                href={buildInquiryWhatsAppUrl()}
                target="_blank"
                rel="noreferrer"
                className="hover:text-white"
              >
                💬 WhatsApp Us
              </a>
            </li>
            <li>
              <a href={buildInquiryMailtoUrl()} className="hover:text-white">
                ✉️ {restaurant.email}
              </a>
            </li>
            <li className="text-white/60">📍 {restaurant.address}</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 px-4 py-4 text-center text-xs text-white/50">
        © {new Date().getFullYear()} {restaurant.name}. All rights reserved.
      </div>
    </footer>
  );
}
