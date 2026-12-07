import React, { useState, useMemo } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Boxes,
  DollarSign,
  ShoppingBag,
  AlertTriangle,
  ShieldAlert,
  Lock,
} from "lucide-react";
import { INITIAL_ORDERS, CUSTOMERS } from "../data/mockData";
import Footer from "../components/Footer";

export default function AdminPortalPage({
  products = [],
  currentUser = null,
  onOpenCart,
}) {
  const navigate = useNavigate();
  const [orders, setOrders] = useState(INITIAL_ORDERS);
  const [statusFilter, setStatusFilter] = useState("All");

  const isAdmin = currentUser?.role === "admin";

  const stats = useMemo(() => {
    const revenue = orders.reduce((sum, o) => sum + o.total, 0);
    const lowStockCount = products.filter((p) => p.stock > 0 && p.stock <= 5).length;
    const outOfStockCount = products.filter((p) => p.stock === 0).length;
    return {
      totalProducts: products.length,
      totalOrders: orders.length,
      totalCustomers: CUSTOMERS.length,
      revenue,
      lowStockCount,
      outOfStockCount,
    };
  }, [products, orders]);

  const visibleOrders = useMemo(() => {
    if (statusFilter === "All") return orders.slice(0, 25);
    return orders.filter((o) => o.status === statusFilter).slice(0, 25);
  }, [orders, statusFilter]);

  const updateOrderStatus = (orderId, nextStatus) => {
    if (!isAdmin) return;
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status: nextStatus } : o))
    );
  };

  if (!isAdmin) {
    return (
      <div className="min-h-screen flex flex-col bg-zinc-50/70 text-zinc-950">
        <div className="flex-1 flex items-center justify-center px-4 py-12">
          <div className="w-full max-w-md rounded-3xl border border-zinc-200/80 bg-white p-7 sm:p-8 shadow-xs text-center space-y-5">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-zinc-100 text-zinc-900">
              <ShieldAlert className="h-6 w-6" />
            </div>

            <div className="space-y-1.5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-zinc-400">
                Restricted Area
              </p>
              <h1 className="text-xl font-bold tracking-tight text-zinc-950">
                Admin authentication required
              </h1>
              <p className="text-xs sm:text-sm text-zinc-500 leading-relaxed">
                {currentUser
                  ? `Signed in as ${currentUser.name} (${currentUser.role}). Switch to an Admin account to manage orders and stock.`
                  : "Sign in with an Admin account to access inventory metrics and order fulfillment."}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => navigate("/login", { state: { from: "/admin" } })}
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-zinc-950 py-2.5 px-4 text-xs font-semibold text-white hover:bg-zinc-800 transition-colors"
              >
                <Lock className="h-3.5 w-3.5" />
                <span>Log in as Admin</span>
              </button>

              <Link
                to="/"
                className="inline-flex items-center justify-center gap-1.5 rounded-full border border-zinc-200 bg-white py-2.5 px-4 text-xs font-medium text-zinc-800 hover:border-zinc-950 transition-colors"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>Storefront</span>
              </Link>
            </div>
          </div>
        </div>
        <Footer onOpenCart={onOpenCart} />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-zinc-50/60 text-zinc-950">
      <div className="flex-1 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 pt-7 pb-14">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div className="flex items-center gap-3">
            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-3.5 py-1.5 text-xs font-medium text-zinc-800 hover:border-zinc-950 hover:bg-zinc-950 hover:text-white transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Storefront</span>
            </Link>
            <div>
              <h1 className="text-xl font-bold tracking-tight text-zinc-950">Admin Portal</h1>
              <p className="text-xs text-zinc-500">
                Signed in as {currentUser.name} · Inventory & order fulfillment
              </p>
            </div>
          </div>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="rounded-2xl border border-zinc-200/80 bg-white p-5">
            <div className="flex items-center justify-between text-xs text-zinc-500">
              <span>Catalog SKUs</span>
              <Boxes className="h-4 w-4 text-zinc-700" />
            </div>
            <p className="mt-2 text-2xl font-bold text-zinc-950">{stats.totalProducts}</p>
          </div>

          <div className="rounded-2xl border border-zinc-200/80 bg-white p-5">
            <div className="flex items-center justify-between text-xs text-zinc-500">
              <span>Total Orders</span>
              <ShoppingBag className="h-4 w-4 text-zinc-700" />
            </div>
            <p className="mt-2 text-2xl font-bold text-zinc-950">{stats.totalOrders}</p>
          </div>

          <div className="rounded-2xl border border-zinc-200/80 bg-white p-5">
            <div className="flex items-center justify-between text-xs text-zinc-500">
              <span>Gross Volume</span>
              <DollarSign className="h-4 w-4 text-zinc-700" />
            </div>
            <p className="mt-2 text-2xl font-bold text-zinc-950">
              ${stats.revenue.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </p>
          </div>

          <div className="rounded-2xl border border-zinc-200/80 bg-white p-5">
            <div className="flex items-center justify-between text-xs text-zinc-500">
              <span>Stock Alerts</span>
              <AlertTriangle className="h-4 w-4 text-amber-600" />
            </div>
            <p className="mt-2 text-2xl font-bold text-zinc-950">
              {stats.lowStockCount + stats.outOfStockCount}
            </p>
            <p className="text-[11px] text-zinc-400 mt-0.5">
              {stats.lowStockCount} low · {stats.outOfStockCount} sold out
            </p>
          </div>
        </div>

        {/* Order Fulfillment Table */}
        <div className="rounded-2xl border border-zinc-200/80 bg-white overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-200/80 px-6 py-4">
            <h2 className="text-sm font-bold text-zinc-950">Recent Orders</h2>
            <div className="flex flex-wrap items-center gap-1.5">
              {["All", "Processing", "Shipped", "Delivered", "Return Requested", "Returned"].map(
                (st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setStatusFilter(st)}
                    className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                      statusFilter === st
                        ? "bg-zinc-950 text-white"
                        : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200"
                    }`}
                  >
                    {st}
                  </button>
                )
              )}
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-zinc-100 bg-zinc-50/60 text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
                  <th className="py-3 px-6">Order ID</th>
                  <th className="py-3 px-4">Customer</th>
                  <th className="py-3 px-4">Date</th>
                  <th className="py-3 px-4">Total</th>
                  <th className="py-3 px-6">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-100 text-xs">
                {visibleOrders.map((order) => (
                  <tr key={order.id} className="hover:bg-zinc-50/70">
                    <td className="py-3.5 px-6 font-mono font-semibold text-zinc-950">
                      {order.id}
                    </td>
                    <td className="py-3.5 px-4 text-zinc-800">{order.customerName}</td>
                    <td className="py-3.5 px-4 text-zinc-500">{order.date}</td>
                    <td className="py-3.5 px-4 font-semibold text-zinc-950">
                      ${order.total.toFixed(2)}
                    </td>
                    <td className="py-3.5 px-6">
                      <select
                        value={order.status}
                        onChange={(e) => updateOrderStatus(order.id, e.target.value)}
                        className="rounded-full border border-zinc-200 bg-white px-2.5 py-1 text-xs font-medium text-zinc-800 focus:outline-none"
                      >
                        {["Processing", "Shipped", "Delivered", "Return Requested", "Returned"].map(
                          (option) => (
                            <option key={option} value={option}>
                              {option}
                            </option>
                          )
                        )}
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <Footer onOpenCart={onOpenCart} />
    </div>
  );
}