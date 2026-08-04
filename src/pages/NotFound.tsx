import { Link } from "react-router-dom";

export function NotFound() {
  return (
    <div className="mx-auto flex max-w-lg flex-col items-center px-4 py-24 text-center">
      <div className="text-6xl">🔥</div>
      <h1 className="mt-4 font-display text-2xl font-extrabold text-charcoal">
        Page not found
      </h1>
      <p className="mt-2 text-charcoal/70">
        This page got left off the grill. Let's get you back on track.
      </p>
      <Link
        to="/"
        className="mt-6 rounded-full bg-primary px-6 py-3 text-sm font-bold text-white hover:bg-primary-dark"
      >
        Back to Home
      </Link>
    </div>
  );
}
