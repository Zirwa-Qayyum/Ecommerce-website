import React, { useState, useEffect } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  Star,
} from "lucide-react";

export default function HeroSection({ onExploreClick }) {
  const [activeSlide, setActiveSlide] = useState(0);
  const [mounted, setMounted] = useState(false);

  const featuredProducts = [
    {
      tag: "Featured Drop",
      category: "Accessories · Series 04",
      title: "Chrono Minimalist Watch",
      specs: "316L stainless steel · Sapphire glass",
      price: "$149.00",
      rating: "4.9",
      image:
        "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=85",
    },
    {
      tag: "Best Seller",
      category: "Electronics · Audio",
      title: "Studio ANC Wireless Headphones",
      specs: "40h battery · Adaptive noise cancelling",
      price: "$279.00",
      rating: "4.8",
      image:
        "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=85",
    },
    {
      tag: "Workspace Pick",
      category: "Office · Desk Setup",
      title: "Tactile Mechanical Keyboard 75%",
      specs: "Hot-swappable · CNC aluminum body",
      price: "$165.00",
      rating: "4.9",
      image:
        "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=900&q=85",
    },
  ];

  useEffect(() => {
    setMounted(true);
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % featuredProducts.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [featuredProducts.length]);

  const currentProduct = featuredProducts[activeSlide];

  return (
    <section className="relative overflow-hidden bg-white">
      <style>{`
        @keyframes subtleFloat {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-4px); }
        }
        @keyframes softZoom {
          0% { transform: scale(1); }
          100% { transform: scale(1.04); }
        }
        .animate-card-float {
          animation: subtleFloat 5.5s ease-in-out infinite;
        }
        .animate-img-zoom {
          animation: softZoom 5s ease-out forwards;
        }
      `}</style>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-8 pb-6 sm:pt-10 sm:pb-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Column (6 cols) */}
          <div className="lg:col-span-6 space-y-4">
            <div
              className={`inline-flex items-center gap-2 rounded-full bg-zinc-100 px-3.5 py-1.5 text-xs font-medium text-zinc-700 transition-all duration-700 ${
                mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3"
              }`}
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span>2026 Catalog · US Direct</span>
            </div>

            <h1
              className={`text-4xl sm:text-5xl lg:text-[56px] font-bold tracking-tight text-zinc-950 leading-[1.06] transition-all duration-700 delay-100 ${
                mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
            >
              Everyday essentials,{" "}
              <span className="text-zinc-400">engineered to last.</span>
            </h1>

            <p
              className={`max-w-lg text-base sm:text-[17px] text-zinc-600 leading-relaxed transition-all duration-700 delay-200 ${
                mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
            >
              Curated electronics, daily carry, apparel, and workspace gear with
              transparent pricing and instant AI shopping support.
            </p>

            <div
              className={`pt-2 flex flex-wrap items-center gap-4 transition-all duration-700 delay-300 ${
                mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
            >
              <button
                type="button"
                onClick={onExploreClick}
                className="group inline-flex items-center gap-2 rounded-lg bg-zinc-950 px-5 py-2.5 text-sm font-medium text-white transition-all hover:bg-zinc-800 active:scale-[0.98]"
              >
                <span>Explore Full Catalog</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </button>

              <span className="text-xs sm:text-sm font-medium text-zinc-400">
                Free US shipping · 30-day returns
              </span>
            </div>
          </div>

          {/* Right Column: Showcase Card (6 cols) */}
          <div
            className={`lg:col-span-6 w-full max-w-xl mx-auto lg:max-w-none transition-all duration-700 delay-200 ${
              mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
            }`}
          >
            <div className="animate-card-float rounded-2xl bg-zinc-50 p-3.5 shadow-sm">
              <div
                onClick={onExploreClick}
                className="group relative aspect-[16/9] w-full cursor-pointer overflow-hidden rounded-xl bg-zinc-100"
              >
                <img
                  key={currentProduct.image}
                  src={currentProduct.image}
                  alt={currentProduct.title}
                  className="animate-img-zoom h-full w-full object-cover object-center"
                />

                <div className="absolute top-2.5 inset-x-2.5 flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/95 backdrop-blur-xs px-2.5 py-1 text-[11px] font-semibold text-zinc-900">
                    <Sparkles className="h-3 w-3 text-zinc-900" />
                    {currentProduct.tag}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-zinc-950/85 backdrop-blur-xs px-2 py-0.5 text-[11px] font-medium text-white">
                    <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                    {currentProduct.rating}
                  </span>
                </div>

                <div className="absolute inset-x-2.5 top-1/2 -translate-y-1/2 flex items-center justify-between opacity-90 sm:opacity-0 transition-opacity duration-200 sm:group-hover:opacity-100">
                  <button
                    type="button"
                    aria-label="Previous Product"
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveSlide(
                        (prev) =>
                          (prev - 1 + featuredProducts.length) %
                          featuredProducts.length
                      );
                    }}
                    className="flex h-7 w-7 items-center justify-center rounded-full bg-white/90 text-zinc-900 transition-transform hover:scale-105 hover:bg-white"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next Product"
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveSlide(
                        (prev) => (prev + 1) % featuredProducts.length
                      );
                    }}
                    className="flex h-7 w-7 items-center justify-center rounded-full bg-white/90 text-zinc-900 transition-transform hover:scale-105 hover:bg-white"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="mt-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 px-1">
                <div className="min-w-0">
                  <p className="text-[11px] font-medium text-zinc-400">
                    {currentProduct.category}
                  </p>
                  <h2 className="text-sm sm:text-base font-bold text-zinc-950 truncate">
                    {currentProduct.title}
                  </h2>
                  <p className="text-xs text-zinc-500 truncate">
                    {currentProduct.specs}
                  </p>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0">
                  <div className="flex items-center gap-1.5">
                    {featuredProducts.map((item, idx) => (
                      <button
                        key={item.title}
                        type="button"
                        onClick={() => setActiveSlide(idx)}
                        aria-label={`Select ${item.title}`}
                        className={`relative h-8 w-8 overflow-hidden rounded-lg transition-all duration-200 ${
                          activeSlide === idx
                            ? "ring-2 ring-zinc-950 scale-105"
                            : "opacity-60 hover:opacity-100"
                        }`}
                      >
                        <img
                          src={item.image}
                          alt={item.title}
                          className="h-full w-full object-cover"
                        />
                      </button>
                    ))}
                  </div>

                  <div className="flex items-center gap-2 pl-1">
                    <span className="text-sm font-bold text-zinc-950">
                      {currentProduct.price}
                    </span>
                    <button
                      type="button"
                      onClick={onExploreClick}
                      aria-label="Open Product"
                      className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-zinc-900 transition-colors hover:bg-zinc-950 hover:text-white"
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}