import { useEffect, useRef, useState } from "react";
import { NavLink } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { Logo } from "./Logo";

const navItems = [
  { to: "/", label: "Home" },
  { to: "/menu", label: "Menu" },
  { to: "/locations", label: "Locations & Hours" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const { itemCount } = useCart();
  const [bump, setBump] = useState(false);
  const prevCount = useRef(itemCount);

  useEffect(() => {
    if (itemCount !== prevCount.current) {
      prevCount.current = itemCount;
      setBump(true);
      const t = setTimeout(() => setBump(false), 350);
      return () => clearTimeout(t);
    }
  }, [itemCount]);

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `text-sm font-medium transition-colors hover:text-primary ${
      isActive ? "text-primary" : "text-charcoal"
    }`;

  return (
    <header className="sticky top-0 z-50 bg-cream/95 backdrop-blur border-b border-black/5">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 md:px-6">
        <NavLink
          to="/"
          className="flex items-center gap-2 font-display text-lg font-extrabold tracking-tight text-charcoal"
          onClick={() => setOpen(false)}
        >
          <Logo className="h-7 w-7 flex-shrink-0" />
          Flame Grill <span className="text-primary">Express</span>
        </NavLink>

        <nav className="hidden items-center gap-6 md:flex">
          {navItems.map((item) => (
            <NavLink key={item.to} to={item.to} className={linkClass} end={item.to === "/"}>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <NavLink
            to="/cart"
            aria-label={`View cart, ${itemCount} item${itemCount === 1 ? "" : "s"}`}
            className="relative flex items-center gap-2 rounded-full bg-charcoal px-4 py-2 text-sm font-semibold text-white transition-transform hover:scale-105"
          >
            🛒 <span className="hidden sm:inline">Cart</span>
            {itemCount > 0 && (
              <span
                className={`absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-mustard text-xs font-bold text-charcoal ${
                  bump ? "animate-badge-bump" : ""
                }`}
              >
                {itemCount}
              </span>
            )}
          </NavLink>

          <button
            type="button"
            className="rounded-md p-2 text-charcoal md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" d="M6 6l12 12M18 6l-12 12" />
              </svg>
            ) : (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {open && (
        <nav className="animate-nav-slide-down flex flex-col gap-1 border-t border-black/5 bg-cream px-4 py-3 md:hidden">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `rounded-md px-3 py-2 text-base font-medium ${
                  isActive ? "bg-primary/10 text-primary" : "text-charcoal"
                }`
              }
              end={item.to === "/"}
              onClick={() => setOpen(false)}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      )}
    </header>
  );
}
