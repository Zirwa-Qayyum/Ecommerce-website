import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

const PILLARS = [
  {
    stat: "500 Items",
    label: "Curated Catalog",
    description:
      "Balanced across electronics, accessories, clothing, office supplies, and books & media.",
  },
  {
    stat: "Studio Grade",
    label: "Intentional Design",
    description:
      "Dependable everyday essentials chosen for durability, clarity, and clean form.",
  },
  {
    stat: "Seamless Flow",
    label: "Orders & Returns",
    description:
      "Track shipments and request returns in Customer Portal, or manage fulfillment in Admin.",
  },
];

export default function AboutSection({ onOpenCollection }) {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(node);
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="bg-white text-zinc-950 pt-3 sm:pt-4 pb-6 sm:pb-8 overflow-hidden"
    >
      <style>{`
        @keyframes vanguardRise {
          0% {
            opacity: 0;
            transform: translateY(18px) scale(0.985);
          }
          100% {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
        .vanguard-reveal {
          opacity: 0;
          transform: translateY(18px) scale(0.985);
        }
        .vanguard-reveal.is-visible {
          animation: vanguardRise 0.65s cubic-bezier(0.22, 1, 0.36, 1) var(--delay, 0ms) forwards;
        }
      `}</style>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-5">
        {/* Centered Header Block */}
        <div
          style={{ "--delay": "0ms" }}
          className={`vanguard-reveal ${
            isVisible ? "is-visible" : ""
          } mx-auto max-w-3xl text-center space-y-2.5`}
        >
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-zinc-400">
            About Vanguard
          </p>
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-zinc-950 leading-[1.1]">
            Quiet objects built for daily focus.
          </h2>
          <p className="mx-auto max-w-2xl text-base sm:text-lg leading-relaxed text-zinc-500">
            Everyday hardware, apparel, desk tools, and media in one storefront
            connected to Customer and Admin portals.
          </p>

          <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() =>
                onOpenCollection ? onOpenCollection("All Products") : null
              }
              className="group inline-flex items-center gap-1.5 rounded-full bg-zinc-950 px-5 py-2.5 text-xs sm:text-sm font-semibold text-white hover:bg-zinc-800 active:scale-[0.98] transition-all cursor-pointer"
            >
              <span>Explore All Products</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>

            <Link
              to="/customer"
              className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-white px-5 py-2.5 text-xs sm:text-sm font-medium text-zinc-800 hover:border-zinc-950 active:scale-[0.98] transition-all"
            >
              <span>Customer Portal</span>
            </Link>
          </div>
        </div>

        {/* 3 Animated Borderless Cards Below */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {PILLARS.map((pillar, index) => (
            <div
              key={pillar.label}
              style={{ "--delay": `${140 + index * 110}ms` }}
              className={`vanguard-reveal ${
                isVisible ? "is-visible" : ""
              } group rounded-2xl bg-zinc-50/90 p-5 sm:p-6 space-y-1.5 transition-all duration-300 hover:-translate-y-1 hover:bg-zinc-100/90 hover:shadow-sm`}
            >
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-zinc-400 transition-colors group-hover:text-zinc-600">
                {pillar.label}
              </p>
              <p className="text-2xl font-bold tracking-tight text-zinc-950">
                {pillar.stat}
              </p>
              <p className="text-xs sm:text-sm leading-relaxed text-zinc-500">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}