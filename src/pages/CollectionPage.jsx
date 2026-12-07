import React, { useState, useMemo, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import {
  ArrowLeft,
  Search,
  SlidersHorizontal,
  Star,
  ShoppingBag,
  Check,
  X,
  Package,
  ShieldCheck,
  ChevronLeft,
  ChevronRight,
  Eye,
} from "lucide-react";
import Footer from "../components/Footer";

const COLLECTION_META = {
  all: {
    category: "All Products",
    series: "Complete Archive",
    title: "All Collections",
    description:
      "Every piece across hardware, everyday carry, apparel, workspace tools, and editions.",
    banner:
      "https://images.unsplash.com/photo-1491933382434-500287f9b54b?auto=format&fit=crop&w=1400&q=85",
    fitClass: "object-cover object-center",
  },
  electronics: {
    category: "Electronics",
    series: "01 · Hardware",
    title: "Electronics",
    description:
      "Precision audio, GaN power delivery, and minimalist desk hardware built for daily reliability.",
    banner:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1400&q=85",
    fitClass: "object-cover object-center",
  },
  accessories: {
    category: "Accessories",
    series: "02 · Everyday Carry",
    title: "Accessories",
    description:
      "Minimalist timepieces, full-grain leather goods, and modular carry essentials.",
    banner:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1400&q=85",
    fitClass: "object-cover object-center",
  },
  clothing: {
    category: "Clothing",
    series: "03 · Apparel",
    title: "Clothing",
    description:
      "Heavyweight organic Supima cotton and temperature-regulating Australian merino basics.",
    banner:
      "https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?auto=format&fit=crop&w=1400&q=85",
    fitClass: "object-cover object-center",
  },
  "office-supplies": {
    category: "Office Supplies",
    series: "04 · Workspace",
    title: "Office Supplies",
    description:
      "CNC-machined aluminum tools, tactile mechanical keyboards, and focus-driven desk gear.",
    banner:
      "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=1400&q=85",
    fitClass: "object-cover object-center",
  },
  "books-media": {
    category: "Books & Media",
    series: "05 · Editions",
    title: "Books & Media",
    description:
      "Clothbound design monographs, architectural studies, and software engineering manuals.",
    banner:
      "https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=1400&q=85",
    fitClass: "object-cover object-center",
  },
};

const NAV_COLLECTIONS = [
  { slug: "all", label: "All Products" },
  { slug: "electronics", label: "Electronics" },
  { slug: "accessories", label: "Accessories" },
  { slug: "clothing", label: "Clothing" },
  { slug: "office-supplies", label: "Office Supplies" },
  { slug: "books-media", label: "Books & Media" },
];

export default function CollectionPage({
  products = [],
  searchQuery = "",
  onSearchChange,
  onAddToCart,
  onOpenCart,
}) {
  const { slug = "all" } = useParams();
  const navigate = useNavigate();

  const meta = COLLECTION_META[slug] || COLLECTION_META.all;

  const [sortBy, setSortBy] = useState("featured");
  const [inStockOnly, setInStockOnly] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [addedId, setAddedId] = useState(null);

  const itemsPerPage = 12;

  useEffect(() => {
    setCurrentPage(1);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [slug]);

  const filteredProducts = useMemo(() => {
    let result = [...products];

    if (meta.category !== "All Products") {
      result = result.filter((p) => p.category === meta.category);
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.sku.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
      );
    }

    if (inStockOnly) {
      result = result.filter((p) => p.stock > 0);
    }

    switch (sortBy) {
      case "price-asc":
        result.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        result.sort((a, b) => b.price - a.price);
        break;
      case "rating":
        result.sort((a, b) => b.rating - a.rating);
        break;
      default:
        break;
    }

    return result;
  }, [products, meta.category, searchQuery, inStockOnly, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / itemsPerPage));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedProducts = filteredProducts.slice(
    (safePage - 1) * itemsPerPage,
    safePage * itemsPerPage
  );

  const handleAdd = (e, product) => {
    if (e) e.stopPropagation();
    if (!product || product.stock === 0) return;
    if (onAddToCart) onAddToCart(product);
    setAddedId(product.id);
    setTimeout(() => setAddedId(null), 1200);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-zinc-950">
      <div className="flex-1 pb-24">
        <style>{`
          @keyframes slideFadeUp {
            from { opacity: 0; transform: translateY(14px); }
            to { opacity: 1; transform: translateY(0); }
          }
          @keyframes cardImageReveal {
            from { opacity: 0; transform: scale(1.04); }
            to { opacity: 1; transform: scale(1); }
          }
          @keyframes cardStagger {
            from { opacity: 0; transform: translateY(14px) scale(0.985); }
            to { opacity: 1; transform: translateY(0) scale(1); }
          }
          @keyframes modalPop {
            from { opacity: 0; transform: scale(0.96) translateY(8px); }
            to { opacity: 1; transform: scale(1) translateY(0); }
          }
          .anim-series { animation: slideFadeUp 0.5s cubic-bezier(0.16, 1, 0.3, 1) 0.05s both; }
          .anim-title  { animation: slideFadeUp 0.55s cubic-bezier(0.16, 1, 0.3, 1) 0.12s both; }
          .anim-desc   { animation: slideFadeUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) 0.2s both; }
          .anim-banner { animation: cardImageReveal 0.65s cubic-bezier(0.16, 1, 0.3, 1) 0.1s both; }
          .animate-card-enter {
            animation: cardStagger 0.45s cubic-bezier(0.16, 1, 0.3, 1) both;
          }
          .animate-modal-pop {
            animation: modalPop 0.28s cubic-bezier(0.16, 1, 0.3, 1) both;
          }
        `}</style>

        {/* ─── EDITORIAL COLLECTION HERO HEADER ──────────────────────────── */}
        <div className="bg-zinc-50/70 border-b border-zinc-200/70 pt-6 pb-8">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-6">
              <Link
                to="/"
                className="group inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-3.5 py-1.5 text-xs font-medium text-zinc-800 shadow-2xs transition-colors hover:border-zinc-950 hover:bg-zinc-950 hover:text-white"
              >
                <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" />
                <span>Storefront</span>
              </Link>

              <span className="text-xs font-medium text-zinc-400">
                Page {safePage} of {totalPages}
              </span>
            </div>

            <div
              key={slug}
              className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center"
            >
              {/* Left Column: Staggered Animated Typography */}
              <div className="lg:col-span-7 space-y-2.5">
                <p className="anim-series text-[11px] font-semibold uppercase tracking-[0.18em] text-zinc-400">
                  {meta.series}
                </p>
                <h1 className="anim-title text-3xl sm:text-5xl font-bold tracking-tight text-zinc-950">
                  {meta.title}
                </h1>
                <p className="anim-desc max-w-xl text-sm sm:text-base text-zinc-600 leading-relaxed">
                  {meta.description}
                </p>
              </div>

              {/* Right Column: Properly Proportioned 16:9 Studio Image Card */}
              <div className="lg:col-span-5">
                <div className="anim-banner relative aspect-[16/9] w-full overflow-hidden rounded-2xl bg-zinc-900 shadow-sm ring-1 ring-zinc-200/80">
                  <img
                    src={meta.banner}
                    alt={meta.title}
                    className={`h-full w-full ${meta.fitClass} transition-transform duration-700 hover:scale-105`}
                  />
                </div>
              </div>
            </div>

            {/* Collection Switcher Pills & Filter Controls */}
            <div className="mt-7 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex items-center gap-2 overflow-x-auto pb-1 md:pb-0">
                {NAV_COLLECTIONS.map((item) => {
                  const isActive = slug === item.slug;
                  return (
                    <button
                      key={item.slug}
                      type="button"
                      onClick={() => navigate(`/collections/${item.slug}`)}
                      className={`whitespace-nowrap rounded-full px-4 py-1.5 text-xs font-medium transition-all ${
                        isActive
                          ? "bg-zinc-950 text-white shadow-xs"
                          : "bg-white text-zinc-600 border border-zinc-200/80 hover:border-zinc-300 hover:text-zinc-950"
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    setInStockOnly(!inStockOnly);
                    setCurrentPage(1);
                  }}
                  className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                    inStockOnly
                      ? "border-zinc-950 bg-zinc-950 text-white"
                      : "border-zinc-200 bg-white text-zinc-700 hover:border-zinc-300"
                  }`}
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      inStockOnly ? "bg-emerald-400" : "bg-zinc-400"
                    }`}
                  />
                  <span>In Stock Only</span>
                </button>

                <div className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-3.5 py-1.5 hover:border-zinc-300">
                  <SlidersHorizontal className="h-3.5 w-3.5 text-zinc-500" />
                  <select
                    value={sortBy}
                    onChange={(e) => {
                      setSortBy(e.target.value);
                      setCurrentPage(1);
                    }}
                    aria-label="Sort products"
                    className="bg-transparent text-xs font-medium text-zinc-800 focus:outline-none cursor-pointer"
                  >
                    <option value="featured">Sort: Featured</option>
                    <option value="price-asc">Price: Low to High</option>
                    <option value="price-desc">Price: High to Low</option>
                    <option value="rating">Highest Rated</option>
                  </select>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ─── GALLERY PRODUCT GRID ──────────────────────────────────────── */}
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-8 sm:pt-10">
          {paginatedProducts.length === 0 ? (
            <div className="my-20 flex flex-col items-center justify-center text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-zinc-100 text-zinc-500 mb-4">
                <Search className="h-6 w-6" />
              </div>
              <h3 className="text-base font-semibold text-zinc-950">
                No matching products found
              </h3>
              <button
                type="button"
                onClick={() => {
                  if (onSearchChange) onSearchChange("");
                  setInStockOnly(false);
                  navigate("/collections/all");
                }}
                className="mt-5 rounded-full bg-zinc-950 px-5 py-2 text-xs font-medium text-white hover:bg-zinc-800"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div
              key={`${slug}-${safePage}-${sortBy}-${inStockOnly}`}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-9"
            >
              {paginatedProducts.map((product, idx) => {
                const isOutOfStock = product.stock === 0;
                const isLowStock = product.stock > 0 && product.stock <= 5;
                const isJustAdded = addedId === product.id;

                return (
                  <article
                    key={product.id}
                    style={{ animationDelay: `${(idx % 12) * 35}ms` }}
                    onClick={() => setQuickViewProduct(product)}
                    className="animate-card-enter group flex flex-col justify-between cursor-pointer"
                  >
                    <div>
                      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-zinc-100 p-3 ring-1 ring-zinc-200/60 transition-all duration-300 group-hover:ring-zinc-300 group-hover:shadow-lg group-hover:shadow-zinc-200/50">
                        <img
                          src={product.image}
                          alt={product.title}
                          loading="lazy"
                          className={`h-full w-full object-contain transition-transform duration-500 ease-out group-hover:scale-105 ${
                            isOutOfStock ? "opacity-45 grayscale" : ""
                          }`}
                        />

                        {isOutOfStock ? (
                          <span className="absolute top-3 left-3 rounded-full bg-zinc-950/90 px-2.5 py-0.5 text-[10px] font-semibold text-white">
                            Sold Out
                          </span>
                        ) : isLowStock ? (
                          <span className="absolute top-3 left-3 rounded-full bg-white/95 px-2.5 py-0.5 text-[10px] font-semibold text-zinc-900 shadow-2xs">
                            Limited Stock
                          </span>
                        ) : null}

                        <div className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-2 opacity-100 translate-y-0 sm:translate-y-2 sm:opacity-0 transition-all duration-300 ease-out sm:group-hover:translate-y-0 sm:group-hover:opacity-100">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setQuickViewProduct(product);
                            }}
                            className="inline-flex items-center gap-1.5 rounded-full bg-white/95 backdrop-blur-md px-3 py-1.5 text-[11px] font-medium text-zinc-900 shadow-sm hover:bg-white"
                          >
                            <Eye className="h-3.5 w-3.5" />
                            <span>Specs</span>
                          </button>

                          <button
                            type="button"
                            disabled={isOutOfStock}
                            onClick={(e) => handleAdd(e, product)}
                            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[11px] font-semibold shadow-sm transition-all active:scale-95 ${
                              isOutOfStock
                                ? "cursor-not-allowed bg-zinc-200 text-zinc-500"
                                : isJustAdded
                                ? "bg-emerald-600 text-white"
                                : "bg-zinc-950 text-white hover:bg-zinc-800"
                            }`}
                          >
                            {isJustAdded ? (
                              <>
                                <Check className="h-3.5 w-3.5" />
                                <span>Added</span>
                              </>
                            ) : (
                              <>
                                <ShoppingBag className="h-3.5 w-3.5" />
                                <span>{isOutOfStock ? "Sold Out" : "Quick Add"}</span>
                              </>
                            )}
                          </button>
                        </div>
                      </div>

                      <div className="mt-3.5 space-y-1 px-0.5">
                        <div className="flex items-center justify-between text-[11px] text-zinc-400">
                          <span className="font-mono">{product.sku}</span>
                          <span className="inline-flex items-center gap-1 text-zinc-600">
                            <Star className="h-3 w-3 fill-zinc-900 text-zinc-900" />
                            <span className="font-medium">{product.rating}</span>
                          </span>
                        </div>

                        <div className="flex items-start justify-between gap-3 pt-0.5">
                          <h3 className="text-sm font-semibold text-zinc-950 leading-snug line-clamp-1 group-hover:text-zinc-700 transition-colors">
                            {product.title}
                          </h3>
                          <span className="text-sm font-bold text-zinc-950 shrink-0">
                            ${product.price.toFixed(2)}
                          </span>
                        </div>

                        <p className="text-xs text-zinc-500 line-clamp-1">
                          {product.specs?.[0]}
                        </p>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}

          {/* ─── EDITORIAL PAGINATION FOOTER ─────────────────────────────── */}
          {totalPages > 1 && (
            <div className="mt-16 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-zinc-100 pt-6">
              <span className="text-xs text-zinc-500">
                Page <strong className="font-semibold text-zinc-950">{safePage}</strong>{" "}
                of <strong className="font-semibold text-zinc-950">{totalPages}</strong>
              </span>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  disabled={safePage === 1}
                  onClick={() => {
                    setCurrentPage((p) => Math.max(1, p - 1));
                    window.scrollTo({ top: 220, behavior: "smooth" });
                  }}
                  className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-white px-4 py-1.5 text-xs font-medium text-zinc-800 transition-colors hover:border-zinc-950 disabled:opacity-35"
                >
                  <ChevronLeft className="h-3.5 w-3.5" />
                  <span>Previous</span>
                </button>

                <div className="hidden sm:flex items-center gap-1">
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => (
                    <button
                      key={pageNum}
                      type="button"
                      onClick={() => {
                        setCurrentPage(pageNum);
                        window.scrollTo({ top: 220, behavior: "smooth" });
                      }}
                      className={`h-8 w-8 rounded-full text-xs font-medium transition-all ${
                        safePage === pageNum
                          ? "bg-zinc-950 text-white"
                          : "text-zinc-600 hover:bg-zinc-100"
                      }`}
                    >
                      {pageNum}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  disabled={safePage === totalPages}
                  onClick={() => {
                    setCurrentPage((p) => Math.min(totalPages, p + 1));
                    window.scrollTo({ top: 220, behavior: "smooth" });
                  }}
                  className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-white px-4 py-1.5 text-xs font-medium text-zinc-800 transition-colors hover:border-zinc-950 disabled:opacity-35"
                >
                  <span>Next</span>
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* ─── STUDIO QUICK-VIEW MODAL ───────────────────────────────────── */}
      {quickViewProduct && (
        <div
          onClick={() => setQuickViewProduct(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/60 backdrop-blur-xs p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="animate-modal-pop relative w-full max-w-2xl overflow-hidden rounded-3xl bg-white shadow-2xl ring-1 ring-zinc-200"
          >
            <button
              type="button"
              onClick={() => setQuickViewProduct(null)}
              aria-label="Close Modal"
              className="absolute top-4 right-4 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-zinc-600 shadow-xs transition-colors hover:bg-zinc-950 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="grid grid-cols-1 sm:grid-cols-2">
              <div className="aspect-square sm:aspect-auto bg-zinc-100 p-4 flex items-center justify-center">
                <img
                  src={quickViewProduct.image}
                  alt={quickViewProduct.title}
                  className="h-full w-full object-contain"
                />
              </div>

              <div className="p-6 sm:p-7 flex flex-col justify-between space-y-5">
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-[11px] font-medium text-zinc-400">
                    <span className="uppercase tracking-wider text-zinc-700">
                      {quickViewProduct.category}
                    </span>
                    <span>·</span>
                    <span className="font-mono">{quickViewProduct.sku}</span>
                  </div>

                  <h3 className="text-xl font-bold tracking-tight text-zinc-950 leading-snug">
                    {quickViewProduct.title}
                  </h3>

                  <div className="flex items-center gap-2.5">
                    <span className="text-2xl font-bold text-zinc-950">
                      ${quickViewProduct.price.toFixed(2)}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-zinc-100 px-2.5 py-0.5 text-xs font-medium text-zinc-800">
                      <Star className="h-3 w-3 fill-zinc-900 text-zinc-900" />
                      {quickViewProduct.rating}
                    </span>
                  </div>

                  <p className="text-xs text-zinc-600 leading-relaxed">
                    {quickViewProduct.description}
                  </p>

                  <div className="pt-2 space-y-2">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-zinc-400">
                      Technical Specifications
                    </p>
                    <ul className="space-y-1.5">
                      {quickViewProduct.specs.map((spec) => (
                        <li
                          key={spec}
                          className="flex items-center gap-2 text-xs text-zinc-700"
                        >
                          <Check className="h-3.5 w-3.5 text-zinc-950 shrink-0" />
                          <span>{spec}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="space-y-3 pt-3 border-t border-zinc-100">
                  <div className="flex items-center justify-between text-xs text-zinc-500">
                    <span className="inline-flex items-center gap-1.5">
                      <Package className="h-3.5 w-3.5 text-zinc-900" />
                      {quickViewProduct.stock > 0
                        ? "In Stock · Ships in 24h"
                        : "Currently Sold Out"}
                    </span>
                    <span className="inline-flex items-center gap-1 text-zinc-600">
                      <ShieldCheck className="h-3.5 w-3.5" /> 2-Yr Warranty
                    </span>
                  </div>

                  <button
                    type="button"
                    disabled={quickViewProduct.stock === 0}
                    onClick={(e) => {
                      handleAdd(e, quickViewProduct);
                      setQuickViewProduct(null);
                    }}
                    className="w-full flex items-center justify-center gap-2 rounded-full bg-zinc-950 py-2.5 text-sm font-medium text-white transition-all hover:bg-zinc-800 active:scale-[0.99] disabled:bg-zinc-200 disabled:text-zinc-400"
                  >
                    <ShoppingBag className="h-4 w-4" />
                    <span>
                      {quickViewProduct.stock === 0
                        ? "Sold Out"
                        : "Add to Bag"}
                    </span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <Footer onOpenCart={onOpenCart} />
    </div>
  );
}