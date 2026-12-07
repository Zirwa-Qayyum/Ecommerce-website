import React from "react";
import { Link } from "react-router-dom";
import { Store } from "lucide-react";

const COLLECTION_LINKS = [
  { label: "All Products", to: "/collections/all" },
  { label: "Electronics", to: "/collections/electronics" },
  { label: "Accessories", to: "/collections/accessories" },
  { label: "Clothing", to: "/collections/clothing" },
  { label: "Office Supplies", to: "/collections/office-supplies" },
  { label: "Books & Media", to: "/collections/books-media" },
];

export default function Footer({ onOpenCart }) {
  const year = new Date().getFullYear();

  const scrollTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="mt-10 border-t border-b border-zinc-950 bg-zinc-50/90 text-zinc-950 pt-10 pb-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 space-y-3">
            <Link
              to="/"
              onClick={scrollTop}
              className="inline-flex items-center gap-2"
            >
              <div className="flex h-8 w-8 items-center justify-center rounded-md bg-zinc-950 text-white">
                <Store className="h-4 w-4" />
              </div>
              <span className="text-lg font-semibold tracking-tight text-zinc-950">
                Vanguard
              </span>
            </Link>
            <p className="max-w-sm text-xs sm:text-sm leading-relaxed text-zinc-500">
              Editorial storefront and fulfillment workspace for curated daily
              essentials, hardware, and apparel.
            </p>
          </div>

          <div className="lg:col-span-3 space-y-2.5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-zinc-400">
              Collections
            </p>
            <ul className="space-y-2 text-xs sm:text-sm text-zinc-600">
              {COLLECTION_LINKS.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    onClick={scrollTop}
                    className="inline-block py-0.5 hover:text-zinc-950 hover:underline underline-offset-4 transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4 space-y-2.5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-zinc-400">
              Portals &amp; Account
            </p>
            <ul className="space-y-2 text-xs sm:text-sm text-zinc-600">
              <li>
                <Link
                  to="/customer"
                  onClick={scrollTop}
                  className="inline-block py-0.5 hover:text-zinc-950 hover:underline underline-offset-4 transition-colors"
                >
                  Customer Portal
                </Link>
              </li>
              <li>
                <Link
                  to="/admin"
                  onClick={scrollTop}
                  className="inline-block py-0.5 hover:text-zinc-950 hover:underline underline-offset-4 transition-colors"
                >
                  Admin Portal
                </Link>
              </li>
              <li>
                <Link
                  to="/login"
                  onClick={scrollTop}
                  className="inline-block py-0.5 hover:text-zinc-950 hover:underline underline-offset-4 transition-colors"
                >
                  Log in
                </Link>
              </li>
              <li>
                <Link
                  to="/signup"
                  onClick={scrollTop}
                  className="inline-block py-0.5 hover:text-zinc-950 hover:underline underline-offset-4 transition-colors"
                >
                  Sign up
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenCart && onOpenCart()}
                  className="inline-block py-0.5 text-left hover:text-zinc-950 hover:underline underline-offset-4 transition-colors cursor-pointer"
                >
                  Open Shopping Bag
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-400">
          <p>&copy; {year} Vanguard Storefront. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link
              to="/collections/all"
              onClick={scrollTop}
              className="hover:text-zinc-700 transition-colors"
            >
              Catalog
            </Link>
            <Link
              to="/customer"
              onClick={scrollTop}
              className="hover:text-zinc-700 transition-colors"
            >
              Returns
            </Link>
            <button
              type="button"
              onClick={scrollTop}
              className="hover:text-zinc-700 transition-colors cursor-pointer"
            >
              Back to Top
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}