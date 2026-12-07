import React, { useState } from "react";
import { Routes, Route, useNavigate } from "react-router-dom";
import Header from "./components/Header";
import Section1 from "./components/Section1";
import CollectionPage from "./pages/CollectionPage";
import CustomerPortalPage from "./pages/CustomerPortalPage";
import AdminPortalPage from "./pages/AdminPortalPage";
import LoginPage from "./pages/LoginPage";
import SignupPage from "./pages/SignupPage";
import CartDrawer from "./pages/CartDrawer";
import { PRODUCTS } from "./data/mockData";

const CATEGORY_TO_SLUG = {
  "All Products": "all",
  Electronics: "electronics",
  Accessories: "accessories",
  Clothing: "clothing",
  "Office Supplies": "office-supplies",
  "Books & Media": "books-media",
};

const App = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);

  const handleOpenCollection = (categoryName = "All Products") => {
    const slug = CATEGORY_TO_SLUG[categoryName] || "all";
    navigate(`/collections/${slug}`);
  };

  const handleAddToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const handleUpdateQty = (productId, nextQty) => {
    if (nextQty <= 0) {
      setCart((prev) => prev.filter((item) => item.id !== productId));
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.id === productId ? { ...item, quantity: nextQty } : item
      )
    );
  };

  const handleRemoveItem = (productId) => {
    setCart((prev) => prev.filter((item) => item.id !== productId));
  };

  const handlePortalNavigate = (portalId) => {
    if (portalId === "customer") navigate("/customer");
    else if (portalId === "admin") navigate("/admin");
    else navigate("/");
  };

  return (
    <div className="min-h-screen bg-white text-zinc-950">
      <Header
        onCategoryChange={handleOpenCollection}
        onPortalChange={handlePortalNavigate}
        searchQuery={searchQuery}
        onSearchChange={(q) => {
          setSearchQuery(q);
          if (q.trim()) navigate("/collections/all");
        }}
        cartCount={cart.reduce((sum, item) => sum + item.quantity, 0)}
        onCartClick={() => setIsCartOpen(true)}
        currentUser={currentUser}
        onLogout={() => setCurrentUser(null)}
      />

      <Routes>
        {/* Main Storefront Landing Page */}
        <Route
          path="/"
          element={
            <Section1
              products={PRODUCTS}
              onOpenCollection={handleOpenCollection}
            />
          }
        />

        {/* Dedicated Collection Pages (/collections/electronics, /collections/clothing, etc.) */}
        <Route
          path="/collections/:slug"
          element={
            <CollectionPage
              products={PRODUCTS}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              onAddToCart={handleAddToCart}
            />
          }
        />

        {/* Customer & Admin Portals */}
        <Route
          path="/customer"
          element={<CustomerPortalPage currentUser={currentUser} />}
        />
        <Route
          path="/admin"
          element={
            <AdminPortalPage products={PRODUCTS} currentUser={currentUser} />
          }
        />

        {/* Authentication Pages */}
        <Route
          path="/login"
          element={<LoginPage onLogin={(user) => setCurrentUser(user)} />}
        />
        <Route
          path="/signup"
          element={<SignupPage onSignup={(user) => setCurrentUser(user)} />}
        />
      </Routes>

      {/* Slide-Over Shopping Bag Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={() => setCart([])}
      />
    </div>
  );
};

export default App;