import React, { useState, useMemo } from "react";
import {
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
  ArrowUpRight,
  ArrowLeft,
  Eye,
} from "lucide-react";

const CURATED_COLLECTIONS = [
  {
    category: "Electronics",
    series: "01 · Hardware",
    tagline: "Precision audio, power & desk tech",
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=85",
  },
  {
    category: "Accessories",
    series: "02 · Everyday Carry",
    tagline: "Minimalist timepieces & modular gear",
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=85",
  },
  {
    category: "Clothing",
    series: "03 · Apparel",
    tagline: "Heavyweight organic & merino essentials",
    image:
      "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=900&q=85",
  },
  {
    category: "Office Supplies",
    series: "04 · Workspace",
    tagline: "Tactile tools engineered for focus",
    image:
      "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=900&q=85",
  },
  {
    category: "Books & Media",
    series: "05 · Editions",
    tagline: "Design, architecture & systems monographs",
    image:
      "https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=900&q=85",
  },
];

export default function ProductGrid({
  products = [],
  viewMode = "landing", // "landing" | "catalog"
  selectedCategory = "All Products",
  onOpenDepartment,
  onBackToLanding,
  searchQuery = "",
  onSearchChange,
  onAddToCart,
}) {
  const [sortBy, setSortBy] = useState("featured");
  const [inStockOnly, setInStockOnly] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [addedId, setAddedId] = useState(null);

  const itemsPerPage = 12;

  const categories = [
    "All Products",
    "Electronics",
    "Accessories",
    "Clothing",
    "Office Supplies",
    "Books & Media",
  ];

  // Full filtered list for Dedicated Collection / Catalog Page
  const filteredProducts = useMemo(() => {
    let result = [...products];

    if (selectedCategory && selectedCategory !== "All Products") {
      result = result.filter((p) => p.category === selectedCategory);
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
  }, [products, selectedCategory, searchQuery, inStockOnly, sortBy]);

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
    setTimeout(() => setAddedId(null), 1100);
  };

  // ─── VIEW A: EDITORIAL COLLECTION SHOWCASE (LANDING PAGE) ────────────────
  if (viewMode === "landing" && !searchQuery.trim()) {
    return (
      <section id="catalog-grid" className="bg-white pt-6 pb-20">
        <style>{`
          @keyframes fadeSlideUp {
            from { opacity: 0; transform: translateY(16px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-stagger-card {
            animation: fadeSlideUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) both;
          }
        `}</style>

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Editorial Section Header — No raw item counts */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-7">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-zinc-400">
                The 2026 Edit
              </p>
              <h2 className="mt-1 text-2xl sm:text-3xl font-bold tracking-tight text-zinc-950">
                Curated Collections
              </h2>
            </div>

            <button
              type="button"
              onClick={() => onOpenDepartment && onOpenDepartment("All Products")}
              className="group inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-zinc-600 hover:text-zinc-950 transition-colors"
            >
              <span>Browse Complete Catalog</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>

          {/* 5 Clean Collection Cards (No numeric clutter) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {CURATED_COLLECTIONS.map((col, index) => (
              <div
                key={col.category}
                style={{ animationDelay: `${index * 85}ms` }}
                onClick={() =>
                  onOpenDepartment && onOpenDepartment(col.category)
                }
                className="animate-stagger-card group relative cursor-pointer overflow-hidden rounded-2xl bg-zinc-100 aspect-[4/5] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl"
              >
                <img
                  src={col.image}
                  alt={col.category}
                  className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                />

                {/* Refined Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/10" />

                {/* Top Minimal Series Label */}
                <div className="absolute top-3.5 left-3.5">
                  <span className="rounded-full bg-white/90 backdrop-blur-xs px-2.5 py-0.5 text-[10px] font-semibold tracking-wider uppercase text-zinc-900">
                    {col.series}
                  </span>
                </div>

                {/* Bottom Title & Editorial Tagline */}
                <div className="absolute bottom-4 inset-x-4 text-white">
                  <div className="flex items-end justify-between gap-2">
                    <div>
                      <h3 className="text-base font-bold tracking-tight">
                        {col.category}
                      </h3>
                      <p className="text-xs text-zinc-300 mt-0.5 line-clamp-1">
                        {col.tagline}
                      </p>
                    </div>
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-zinc-950 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  // ─── VIEW B: DEDICATED COLLECTION PAGE (ALL RELATED PRODUCTS) ─────────────
  return (
    <section id="catalog-grid" className="bg-white pt-6 pb-20 min-h-[75vh]">
      <style>{`
        @keyframes fadeSlideUp {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-product-card {
          animation: fadeSlideUp 0.4s ease-out both;
        }
      `}</style>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Back Navigation */}
        <div className="flex flex-col gap-4 pb-6">
          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={() => {
                setCurrentPage(1);
                if (onBackToLanding) onBackToLanding();
              }}
              className="group inline-flex items-center gap-2 rounded-lg bg-zinc-100 px-3.5 py-1.5 text-xs font-medium text-zinc-800 transition-colors hover:bg-zinc-950 hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" />
              <span>Back to Storefront</span>
            </button>

            <span className="text-xs font-medium text-zinc-400">
              Page {safePage} of {totalPages}
            </span>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pt-1">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-zinc-400">
                Collection
              </p>
              <h1 className="mt-0.5 text-2xl sm:text-3xl font-bold tracking-tight text-zinc-950">
                {selectedCategory}
              </h1>
            </div>

            {/* Filter & Sort Controls */}
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => {
                  setInStockOnly(!inStockOnly);
                  setCurrentPage(1);
                }}
                className={`inline-flex items-center gap-2 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                  inStockOnly
                    ? "bg-zinc-950 text-white"
                    : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200/70"
                }`}
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    inStockOnly ? "bg-emerald-400" : "bg-zinc-400"
                  }`}
                />
                <span>In Stock Only</span>
              </button>

              <div className="flex items-center gap-2 rounded-lg bg-zinc-100 px-3 py-1.5">
                <SlidersHorizontal className="h-3.5 w-3.5 text-zinc-500" />
                <select
                  value={sortBy}
                  onChange={(e) => {
                    setSortBy(e.target.value);
                    setCurrentPage(1);
                  }}
                  aria-label="Sort products"
                  className="bg-transparent text-xs font-medium text-zinc-800 focus:outline-none"
                >
                  <option value="featured">Sort: Featured</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="rating">Highest Rated</option>
                </select>
              </div>
            </div>
          </div>

          {/* Collection Switcher Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pt-1">
            {categories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setCurrentPage(1);
                    if (onOpenDepartment) onOpenDepartment(cat);
                  }}
                  className={`whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs font-medium transition-all ${
                    active
                      ? "bg-zinc-950 text-white"
                      : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200/70 hover:text-zinc-950"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Product Cards Grid */}
        {paginatedProducts.length === 0 ? (
          <div className="my-16 flex flex-col items-center justify-center text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-zinc-100 text-zinc-500 mb-3">
              <Search className="h-5 w-5" />
            </div>
            <h3 className="text-sm font-semibold text-zinc-900">
              No matching products found
            </h3>
            <button
              type="button"
              onClick={() => {
                if (onOpenDepartment) onOpenDepartment("All Products");
                if (onSearchChange) onSearchChange("");
                setInStockOnly(false);
              }}
              className="mt-4 rounded-lg bg-zinc-950 px-4 py-2 text-xs font-medium text-white hover:bg-zinc-800"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {paginatedProducts.map((product, idx) => {
              const isOutOfStock = product.stock === 0;
              const isLowStock = product.stock > 0 && product.stock <= 5;
              const isJustAdded = addedId === product.id;

              return (
                <div
                  key={product.id}
                  style={{ animationDelay: `${(idx % 12) * 35}ms` }}
                  onClick={() => setQuickViewProduct(product)}
                  className="animate-product-card group flex flex-col justify-between rounded-xl bg-zinc-50/70 p-3 transition-all duration-200 hover:-translate-y-1 hover:bg-white hover:shadow-md cursor-pointer"
                >
                  <div>
                    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg bg-zinc-100">
                      <img
                        src={product.image}
                        alt={product.title}
                        loading="lazy"
                        className={`h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105 ${
                          isOutOfStock ? "opacity-50 grayscale" : ""
                        }`}
                      />

                      {isOutOfStock ? (
                        <span className="absolute top-2.5 left-2.5 rounded-md bg-zinc-900/90 px-2 py-0.5 text-[10px] font-semibold text-white">
                          Out of Stock
                        </span>
                      ) : isLowStock ? (
                        <span className="absolute top-2.5 left-2.5 rounded-md bg-amber-50 px-2 py-0.5 text-[10px] font-semibold text-amber-800">
                          Low Stock
                        </span>
                      ) : null}

                      <button
                        type="button"
                        aria-label="Quick view"
                        onClick={(e) => {
                          e.stopPropagation();
                          setQuickViewProduct(product);
                        }}
                        className="absolute bottom-2.5 right-2.5 flex h-8 w-8 items-center justify-center rounded-full bg-white/95 text-zinc-800 shadow-xs opacity-0 transition-opacity duration-200 group-hover:opacity-100 hover:bg-zinc-950 hover:text-white"
                      >
                        <Eye className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    <div className="mt-3 px-0.5">
                      <div className="flex items-center justify-between text-[11px] text-zinc-400">
                        <span>{product.category}</span>
                        <span className="font-mono">{product.sku}</span>
                      </div>

                      <h3 className="mt-1 text-sm font-semibold text-zinc-950 line-clamp-1">
                        {product.title}
                      </h3>

                      <div className="mt-1 flex items-center gap-1 text-xs text-zinc-600">
                        <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                        <span className="font-medium text-zinc-900">
                          {product.rating}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 pt-2 flex items-center justify-between px-0.5">
                    <span className="text-base font-bold text-zinc-950">
                      ${product.price.toFixed(2)}
                    </span>

                    <button
                      type="button"
                      disabled={isOutOfStock}
                      onClick={(e) => handleAdd(e, product)}
                      className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-all active:scale-95 ${
                        isOutOfStock
                          ? "cursor-not-allowed bg-zinc-200/70 text-zinc-400"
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
                          <span>{isOutOfStock ? "Sold Out" : "Add"}</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="mt-10 flex items-center justify-between pt-4">
            <span className="text-xs text-zinc-500">
              Page <strong className="text-zinc-900">{safePage}</strong> of{" "}
              <strong className="text-zinc-900">{totalPages}</strong>
            </span>

            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={safePage === 1}
                onClick={() => {
                  setCurrentPage((p) => Math.max(1, p - 1));
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className="inline-flex items-center gap-1 rounded-lg bg-zinc-100 px-3 py-1.5 text-xs font-medium text-zinc-700 hover:bg-zinc-200 disabled:opacity-40"
              >
                <ChevronLeft className="h-3.5 w-3.5" />
                <span>Previous</span>
              </button>
              <button
                type="button"
                disabled={safePage === totalPages}
                onClick={() => {
                  setCurrentPage((p) => Math.min(totalPages, p + 1));
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className="inline-flex items-center gap-1 rounded-lg bg-zinc-100 px-3 py-1.5 text-xs font-medium text-zinc-700 hover:bg-zinc-200 disabled:opacity-40"
              >
                <span>Next</span>
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Product Quick-View Modal */}
      {quickViewProduct && (
        <div
          onClick={() => setQuickViewProduct(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl overflow-hidden rounded-2xl bg-white shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setQuickViewProduct(null)}
              aria-label="Close Modal"
              className="absolute top-3.5 right-3.5 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-zinc-600 shadow-xs hover:bg-zinc-100 hover:text-zinc-950"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="grid grid-cols-1 sm:grid-cols-2">
              <div className="aspect-square sm:aspect-auto bg-zinc-100">
                <img
                  src={quickViewProduct.image}
                  alt={quickViewProduct.title}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="p-6 flex flex-col justify-between space-y-5">
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-xs text-zinc-500">
                    <span className="font-medium text-zinc-800">
                      {quickViewProduct.category}
                    </span>
                    <span>·</span>
                    <span className="font-mono">{quickViewProduct.sku}</span>
                  </div>

                  <h3 className="text-xl font-bold text-zinc-950 leading-snug">
                    {quickViewProduct.title}
                  </h3>

                  <div className="flex items-center gap-2">
                    <span className="text-2xl font-bold text-zinc-950">
                      ${quickViewProduct.price.toFixed(2)}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-zinc-100 px-2.5 py-0.5 text-xs font-medium text-zinc-800">
                      <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                      {quickViewProduct.rating}
                    </span>
                  </div>

                  <p className="text-xs text-zinc-600 leading-relaxed">
                    {quickViewProduct.description}
                  </p>

                  <div className="pt-2 space-y-1.5">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
                      Specifications
                    </p>
                    <ul className="space-y-1">
                      {quickViewProduct.specs.map((spec) => (
                        <li
                          key={spec}
                          className="flex items-center gap-2 text-xs text-zinc-700"
                        >
                          <Check className="h-3.5 w-3.5 text-zinc-900 shrink-0" />
                          <span>{spec}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="space-y-3 pt-3">
                  <div className="flex items-center justify-between text-xs text-zinc-500">
                    <span className="inline-flex items-center gap-1.5">
                      <Package className="h-3.5 w-3.5 text-zinc-800" />
                      {quickViewProduct.stock > 0
                        ? "In Stock · Ready to Ship"
                        : "Currently Out of Stock"}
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
                    className="w-full flex items-center justify-center gap-2 rounded-lg bg-zinc-950 py-2.5 text-sm font-medium text-white transition-colors hover:bg-zinc-800 disabled:bg-zinc-200 disabled:text-zinc-400"
                  >
                    <ShoppingBag className="h-4 w-4" />
                    <span>
                      {quickViewProduct.stock === 0
                        ? "Out of Stock"
                        : "Add to Cart"}
                    </span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}