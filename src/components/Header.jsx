import React, { useState, useRef, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  Search,
  ChevronDown,
  ShoppingBag,
  Check,
  Menu,
  X,
  Store,
  LogOut,
} from "lucide-react";

const CATEGORIES = [
  { label: "All Categories", value: "All Products" },
  { label: "Electronics", value: "Electronics" },
  { label: "Accessories", value: "Accessories" },
  { label: "Clothing", value: "Clothing" },
  { label: "Office Supplies", value: "Office Supplies" },
  { label: "Books & Media", value: "Books & Media" },
];

const PORTALS = [
  { id: "storefront", label: "Storefront", path: "/" },
  { id: "customer", label: "Customer Portal", path: "/customer" },
  { id: "admin", label: "Admin Portal", path: "/admin" },
];

export default function Header({
  onCategoryChange,
  onPortalChange,
  searchQuery = "",
  onSearchChange,
  cartCount = 0,
  onCartClick,
  currentUser = null,
  onLogout,
}) {
  const { pathname } = useLocation();
  const navigate = useNavigate();

  const [selectedCategory, setSelectedCategory] = useState("All Categories");
  const [isCategoryOpen, setIsCategoryOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [localSearch, setLocalSearch] = useState(searchQuery);

  const categoryRef = useRef(null);

  useEffect(() => {
    setLocalSearch(searchQuery);
  }, [searchQuery]);

  useEffect(() => {
    function handleClickOutside(e) {
      if (categoryRef.current && !categoryRef.current.contains(e.target)) {
        setIsCategoryOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSearchInput = (value) => {
    setLocalSearch(value);
    if (onSearchChange) {
      onSearchChange(value);
    }
  };

  const handleSelectCategory = (cat) => {
    setSelectedCategory(cat.label);
    setIsCategoryOpen(false);
    if (onCategoryChange) {
      onCategoryChange(cat.value);
    }
  };

  const handlePortalClick = (portalId) => {
    setIsMobileMenuOpen(false);
    if (onPortalChange) {
      onPortalChange(portalId);
    }
  };

  const handleAuthNav = (path) => {
    setIsMobileMenuOpen(false);
    navigate(path);
  };

  const handleLogoutClick = () => {
    setIsMobileMenuOpen(false);
    if (onLogout) {
      onLogout();
    }
    navigate("/");
  };

  const isPortalActive = (path) => {
    if (path === "/") return pathname === "/" || pathname.startsWith("/collections");
    return pathname.startsWith(path);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-zinc-200 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* ─── LEFT: BRAND LOGO & SEARCH BAR ─────────────────────────── */}
        <div className="flex flex-1 items-center gap-6">
          <Link
            to="/"
            onClick={() => handlePortalClick("storefront")}
            className="flex items-center gap-2 shrink-0 focus:outline-none"
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-md bg-zinc-900 text-white transition-transform duration-200 hover:scale-105">
              <Store className="h-4 w-4" />
            </div>
            <span className="text-lg font-semibold tracking-tight text-zinc-900">
              Vanguard
            </span>
          </Link>

          {/* Desktop & Tablet Search Bar */}
          <div className="hidden md:flex flex-1 max-w-md">
            <div className="relative flex h-9 w-full items-center rounded-md border border-zinc-200 bg-zinc-50 transition-colors focus-within:border-zinc-400 focus-within:bg-white">
              {/* Category Dropdown */}
              <div ref={categoryRef} className="relative flex h-full items-center">
                <button
                  type="button"
                  onClick={() => setIsCategoryOpen((prev) => !prev)}
                  className="flex h-full items-center gap-1.5 border-r border-zinc-200 px-3 text-xs font-medium text-zinc-600 hover:text-zinc-900 focus:outline-none"
                >
                  <span className="max-w-[95px] truncate">{selectedCategory}</span>
                  <ChevronDown
                    className={`h-3.5 w-3.5 text-zinc-400 transition-transform duration-150 ${
                      isCategoryOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {isCategoryOpen && (
                  <div className="absolute left-0 top-10 z-50 w-48 rounded-md border border-zinc-200 bg-white p-1 shadow-md">
                    {CATEGORIES.map((cat) => (
                      <button
                        key={cat.value}
                        type="button"
                        onClick={() => handleSelectCategory(cat)}
                        className={`flex w-full items-center justify-between rounded px-2.5 py-1.5 text-left text-xs transition-colors ${
                          selectedCategory === cat.label
                            ? "bg-zinc-100 font-medium text-zinc-900"
                            : "text-zinc-600 hover:bg-zinc-50 hover:text-zinc-900"
                        }`}
                      >
                        <span>{cat.label}</span>
                        {selectedCategory === cat.label && (
                          <Check className="h-3.5 w-3.5 text-zinc-900" />
                        )}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Search Input */}
              <input
                type="text"
                placeholder="Search products..."
                value={localSearch}
                onChange={(e) => handleSearchInput(e.target.value)}
                className="h-full w-full min-w-0 bg-transparent px-3 text-sm text-zinc-900 placeholder:text-zinc-400 focus:outline-none"
              />

              {/* Clear or Search Icon */}
              {localSearch ? (
                <button
                  type="button"
                  aria-label="Clear search"
                  onClick={() => handleSearchInput("")}
                  className="px-2.5 text-zinc-400 hover:text-zinc-900 focus:outline-none"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              ) : (
                <button
                  type="button"
                  aria-label="Search"
                  className="px-2.5 text-zinc-400 hover:text-zinc-900 focus:outline-none"
                >
                  <Search className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* ─── RIGHT: PORTAL LINKS, AUTH & LIVE CART ─────────────────── */}
        <div className="flex items-center gap-6">
          <nav className="hidden lg:flex items-center gap-6">
            {PORTALS.map((portal) => {
              const active = isPortalActive(portal.path);
              return (
                <button
                  key={portal.id}
                  type="button"
                  onClick={() => handlePortalClick(portal.id)}
                  className={`relative py-5 text-sm transition-colors focus:outline-none ${
                    active
                      ? "font-medium text-zinc-950"
                      : "font-normal text-zinc-500 hover:text-zinc-900"
                  }`}
                >
                  {portal.label}
                  {active && (
                    <span className="absolute inset-x-0 bottom-0 h-0.5 bg-zinc-900" />
                  )}
                </button>
              );
            })}
          </nav>

          <div className="hidden xl:block h-4 w-px bg-zinc-200" />

          {/* Desktop Auth Actions */}
          <div className="hidden sm:flex items-center gap-2">
            {currentUser ? (
              <>
                <span className="rounded-full bg-zinc-100 px-3 py-1 text-xs font-medium text-zinc-800">
                  {currentUser.name}
                </span>
                <button
                  type="button"
                  onClick={handleLogoutClick}
                  aria-label="Log out"
                  className="inline-flex items-center gap-1 rounded-md border border-zinc-200 px-2.5 py-1.5 text-xs font-medium text-zinc-600 hover:bg-zinc-50 hover:text-zinc-950 focus:outline-none"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  <span>Log out</span>
                </button>
              </>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => handleAuthNav("/login")}
                  className={`rounded-md px-3 py-1.5 text-sm font-medium focus:outline-none ${
                    pathname === "/login"
                      ? "bg-zinc-100 text-zinc-950"
                      : "text-zinc-600 hover:text-zinc-900"
                  }`}
                >
                  Log in
                </button>
                <button
                  type="button"
                  onClick={() => handleAuthNav("/signup")}
                  className="rounded-md bg-zinc-900 px-3.5 py-1.5 text-sm font-medium text-white hover:bg-zinc-800 focus:outline-none"
                >
                  Sign up
                </button>
              </>
            )}
          </div>

          {/* Live Cart Button Driven by App State */}
          <button
            type="button"
            onClick={() => onCartClick && onCartClick()}
            aria-label="View Cart"
            className="flex h-9 items-center gap-2 rounded-md border border-zinc-200 bg-white px-3 text-sm font-medium text-zinc-800 transition-all hover:bg-zinc-50 active:scale-95 focus:outline-none shrink-0"
          >
            <ShoppingBag className="h-4 w-4 text-zinc-600" />
            <span className="hidden sm:inline">Cart</span>
            <span
              key={cartCount}
              className={`ml-0.5 rounded px-1.5 py-0.5 text-xs font-semibold transition-transform duration-200 ${
                cartCount > 0
                  ? "bg-zinc-900 text-white scale-105"
                  : "bg-zinc-100 text-zinc-600"
              }`}
            >
              {cartCount}
            </span>
          </button>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle Menu"
            className="flex lg:hidden h-9 w-9 items-center justify-center rounded-md border border-zinc-200 text-zinc-600 hover:bg-zinc-50 focus:outline-none"
          >
            {isMobileMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* ─── MOBILE MENU DRAWER ──────────────────────────────────────── */}
      {isMobileMenuOpen && (
        <div className="border-t border-zinc-200 bg-white px-4 pt-3 pb-5 lg:hidden space-y-4">
          <div className="flex md:hidden items-center rounded-md border border-zinc-200 bg-zinc-50 px-3 h-9">
            <Search className="h-4 w-4 text-zinc-400 mr-2 shrink-0" />
            <input
              type="text"
              placeholder="Search products..."
              value={localSearch}
              onChange={(e) => handleSearchInput(e.target.value)}
              className="w-full bg-transparent text-sm text-zinc-900 placeholder:text-zinc-400 focus:outline-none"
            />
          </div>

          <div className="space-y-1">
            {PORTALS.map((portal) => {
              const active = isPortalActive(portal.path);
              return (
                <button
                  key={portal.id}
                  type="button"
                  onClick={() => handlePortalClick(portal.id)}
                  className={`block w-full rounded-md px-3 py-2 text-left text-sm ${
                    active
                      ? "bg-zinc-100 font-medium text-zinc-900"
                      : "text-zinc-600 hover:bg-zinc-50 hover:text-zinc-900"
                  }`}
                >
                  {portal.label}
                </button>
              );
            })}
          </div>

          {/* Mobile Auth */}
          <div className="pt-3 border-t border-zinc-100 sm:hidden">
            {currentUser ? (
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-medium text-zinc-800 truncate">
                  Signed in as {currentUser.name}
                </span>
                <button
                  type="button"
                  onClick={handleLogoutClick}
                  className="rounded-md border border-zinc-200 px-3 py-1.5 text-xs font-medium text-zinc-700 hover:bg-zinc-50"
                >
                  Log out
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => handleAuthNav("/login")}
                  className="w-full rounded-md border border-zinc-200 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-50"
                >
                  Log in
                </button>
                <button
                  type="button"
                  onClick={() => handleAuthNav("/signup")}
                  className="w-full rounded-md bg-zinc-900 py-2 text-sm font-medium text-white hover:bg-zinc-800"
                >
                  Sign up
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}