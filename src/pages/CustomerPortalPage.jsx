import React, { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, RotateCcw, Search, Truck, CheckCircle2 } from "lucide-react";
import { CUSTOMERS, INITIAL_ORDERS } from "../data/mockData";
import Footer from "../components/Footer";

export default function CustomerPortalPage({ currentUser = null, onOpenCart }) {
  const [orders, setOrders] = useState(INITIAL_ORDERS);
  const [orderSearch, setOrderSearch] = useState("");

  const activeCustomer = useMemo(() => {
    if (currentUser?.email) {
      const found = CUSTOMERS.find(
        (c) => c.email?.toLowerCase() === currentUser.email.toLowerCase()
      );
      if (found) return found;

      return {
        id: currentUser.id || currentUser.email,
        name: currentUser.name || "Customer",
        email: currentUser.email,
        phone: currentUser.phone || "",
        address: currentUser.address || "",
      };
    }

    return CUSTOMERS[0];
  }, [currentUser]);

  const customerOrders = useMemo(() => {
    return orders.filter((o) => {
      const matchesUser = currentUser?.email
        ? o.customerEmail?.toLowerCase() === currentUser.email.toLowerCase() ||
          o.customerId === activeCustomer.id
        : o.customerId === activeCustomer.id;

      if (!matchesUser) return false;
      if (!orderSearch.trim()) return true;

      const q = orderSearch.toLowerCase();
      return (
        o.id.toLowerCase().includes(q) ||
        o.status.toLowerCase().includes(q) ||
        o.items.some((item) => item.title.toLowerCase().includes(q))
      );
    });
  }, [orders, currentUser, activeCustomer.id, orderSearch]);

  const handleRequestReturn = (orderId) => {
    setOrders((prev) =>
      prev.map((o) =>
        o.id === orderId
          ? { ...o, status: "Return Requested", returnReason: "Requested via Customer Portal" }
          : o
      )
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-zinc-50/60 text-zinc-950">
      <div className="flex-1 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 pt-7 pb-14">
        {/* Top Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-3.5 py-1.5 text-xs font-medium text-zinc-800 hover:border-zinc-950 hover:bg-zinc-950 hover:text-white transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Storefront</span>
          </Link>

          {currentUser && (
            <p className="text-xs text-zinc-500">
              Account: <span className="font-semibold text-zinc-900">{activeCustomer.email}</span>
            </p>
          )}
        </div>

        {/* Profile & Search */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-8">
          <div className="lg:col-span-4 rounded-2xl border border-zinc-200/80 bg-white p-6 space-y-2">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
              Customer Profile
            </p>
            <h1 className="text-xl font-bold text-zinc-950">{activeCustomer.name}</h1>
            <p className="text-xs text-zinc-600">{activeCustomer.email}</p>
            {activeCustomer.phone && (
              <p className="text-xs text-zinc-600">{activeCustomer.phone}</p>
            )}
            {activeCustomer.address && (
              <p className="text-xs text-zinc-500 pt-1">{activeCustomer.address}</p>
            )}
          </div>

          <div className="lg:col-span-8 rounded-2xl border border-zinc-200/80 bg-white p-6 flex flex-col justify-between gap-4">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
                Order History &amp; Returns
              </p>
              <h2 className="text-lg font-bold text-zinc-950 mt-0.5">
                {customerOrders.length} {customerOrders.length === 1 ? "Order" : "Orders"} Found
              </h2>
            </div>

            <div className="relative">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
              <input
                type="text"
                value={orderSearch}
                onChange={(e) => setOrderSearch(e.target.value)}
                placeholder="Filter by order ID, status, or item name..."
                className="w-full rounded-full border border-zinc-200 bg-zinc-50 py-2 pl-10 pr-4 text-xs text-zinc-900 focus:border-zinc-950 focus:bg-white focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Orders List */}
        <div className="space-y-4">
          {customerOrders.length === 0 ? (
            <div className="rounded-2xl border border-zinc-200/80 bg-white p-8 text-center space-y-2">
              <p className="text-sm font-semibold text-zinc-950">No orders found</p>
              <p className="text-xs text-zinc-500">
                Orders placed for this account will appear here.
              </p>
            </div>
          ) : (
            customerOrders.map((order) => (
              <div
                key={order.id}
                className="rounded-2xl border border-zinc-200/80 bg-white p-5 sm:p-6 space-y-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-100 pb-4">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs font-bold text-zinc-950">{order.id}</span>
                    <span className="text-xs text-zinc-400">·</span>
                    <span className="text-xs text-zinc-500">{order.date}</span>
                    <span className="rounded-full bg-zinc-100 px-3 py-0.5 text-[11px] font-semibold text-zinc-800">
                      {order.status}
                    </span>
                  </div>

                  <div className="flex items-center gap-4">
                    {order.trackingNumber && (
                      <span className="inline-flex items-center gap-1.5 text-xs text-zinc-600">
                        <Truck className="h-3.5 w-3.5" />
                        <span className="font-mono">{order.trackingNumber}</span>
                      </span>
                    )}
                    <span className="text-sm font-bold text-zinc-950">
                      ${order.total.toFixed(2)}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {order.items.map((item, idx) => (
                    <div
                      key={`${order.id}-${item.productId}-${idx}`}
                      className="flex items-center gap-3 rounded-xl bg-zinc-50 p-2.5"
                    >
                      <img
                        src={item.image}
                        alt={item.title}
                        className="h-12 w-12 rounded-md object-contain bg-white p-1"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-semibold text-zinc-900 truncate">
                          {item.title}
                        </p>
                        <p className="text-[11px] text-zinc-500">
                          Qty {item.quantity} · ${item.price.toFixed(2)}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex items-center justify-between pt-2">
                  <p className="text-xs text-zinc-500">
                    Ships to: <span className="text-zinc-700">{order.shippingAddress}</span>
                  </p>

                  {order.status === "Delivered" && (
                    <button
                      type="button"
                      onClick={() => handleRequestReturn(order.id)}
                      className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-white px-3.5 py-1.5 text-xs font-medium text-zinc-800 hover:border-zinc-950 hover:bg-zinc-950 hover:text-white transition-colors cursor-pointer"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      <span>Request Return</span>
                    </button>
                  )}

                  {order.status === "Return Requested" && (
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-amber-700">
                      <CheckCircle2 className="h-3.5 w-3.5" /> Return request submitted
                    </span>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      <Footer onOpenCart={onOpenCart} />
    </div>
  );
}