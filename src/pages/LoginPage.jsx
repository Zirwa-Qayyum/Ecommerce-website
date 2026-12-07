import React, { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { ArrowLeft, Lock, Mail, Eye, EyeOff, ArrowRight, Shield } from "lucide-react";
import { CUSTOMERS } from "../data/mockData";

const ADMIN_EMAIL = (
  import.meta.env.VITE_ADMIN_EMAIL || "admin@vanguard.studio"
).toLowerCase();
const ADMIN_PASSWORD =
  import.meta.env.VITE_ADMIN_PASSWORD || "AdminPass123!";

export default function LoginPage({ onLogin }) {
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from || "/";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("customer");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      setError("Please enter both your email address and password.");
      return;
    }

    if (role === "admin") {
      const cleanEmail = email.trim().toLowerCase();
      if (cleanEmail !== ADMIN_EMAIL || password !== ADMIN_PASSWORD) {
        setError("Invalid admin credentials for the selected Admin mode.");
        return;
      }
    }

    setError("");
    const matchedCustomer = CUSTOMERS.find(
      (c) => c.email.toLowerCase() === email.trim().toLowerCase()
    );

    const userPayload = {
      id: matchedCustomer?.id || (role === "admin" ? "admin-1" : "cust-guest"),
      name:
        matchedCustomer?.name ||
        (role === "admin" ? "Studio Administrator" : email.split("@")[0]),
      email: email.trim(),
      role,
    };

    if (onLogin) {
      onLogin(userPayload);
    }

    navigate(role === "admin" && from === "/" ? "/admin" : from, { replace: true });
  };

  const handleQuickDemo = (demoRole) => {
    setRole(demoRole);
    if (demoRole === "admin") {
      setEmail(ADMIN_EMAIL);
      setPassword(ADMIN_PASSWORD);
    } else {
      const sample = CUSTOMERS[0];
      setEmail(sample?.email || "claire.bennett@example.com");
      setPassword("CustomerPass123!");
    }
    setError("");
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-zinc-50/70 text-zinc-950 flex items-center justify-center px-4 py-12">
      <style>{`
        @keyframes authFadeUp {
          from { opacity: 0; transform: translateY(14px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-auth-card {
          animation: authFadeUp 0.45s cubic-bezier(0.16, 1, 0.3, 1) both;
        }
      `}</style>

      <div className="animate-auth-card w-full max-w-md space-y-6">
        <div className="flex items-center justify-between">
          <Link
            to="/"
            className="group inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-3.5 py-1.5 text-xs font-medium text-zinc-800 hover:border-zinc-950 hover:bg-zinc-950 hover:text-white transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" />
            <span>Storefront</span>
          </Link>

          <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-zinc-400">
            Account Access
          </span>
        </div>

        <div className="rounded-3xl border border-zinc-200/80 bg-white p-7 sm:p-8 shadow-xs space-y-6">
          <div className="space-y-1.5">
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-950">
              Welcome back
            </h1>
            <p className="text-xs sm:text-sm text-zinc-500">
              Sign in to track orders, manage returns, or access store controls.
            </p>
          </div>

          {/* Account Role Toggle */}
          <div className="grid grid-cols-2 rounded-full bg-zinc-100 p-1 text-xs font-medium">
            <button
              type="button"
              onClick={() => {
                setRole("customer");
                setError("");
              }}
              className={`rounded-full py-1.5 transition-all ${
                role === "customer"
                  ? "bg-zinc-950 text-white shadow-2xs"
                  : "text-zinc-600 hover:text-zinc-950"
              }`}
            >
              Customer
            </button>
            <button
              type="button"
              onClick={() => {
                setRole("admin");
                setError("");
              }}
              className={`inline-flex items-center justify-center gap-1.5 rounded-full py-1.5 transition-all ${
                role === "admin"
                  ? "bg-zinc-950 text-white shadow-2xs"
                  : "text-zinc-600 hover:text-zinc-950"
              }`}
            >
              <Shield className="h-3 w-3" />
              <span>Admin</span>
            </button>
          </div>

          {error && (
            <div className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <label htmlFor="login-email" className="block text-xs font-medium text-zinc-700">
                Email Address
              </label>
              <div className="relative">
                <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
                <input
                  id="login-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-zinc-200 bg-zinc-50/70 py-2.5 pl-10 pr-3.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-zinc-950 focus:bg-white focus:outline-none transition-colors"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label htmlFor="login-password" className="block text-xs font-medium text-zinc-700">
                  Password
                </label>
                <span className="text-[11px] text-zinc-400">Min. 6 characters</span>
              </div>
              <div className="relative">
                <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
                <input
                  id="login-password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full rounded-xl border border-zinc-200 bg-zinc-50/70 py-2.5 pl-10 pr-10 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-zinc-950 focus:bg-white focus:outline-none transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label="Toggle password visibility"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-700"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="mt-2 flex w-full items-center justify-center gap-2 rounded-full bg-zinc-950 py-2.5 text-sm font-semibold text-white hover:bg-zinc-800 active:scale-[0.99] transition-all"
            >
              <span>Log in</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>

          {/* Quick Demo Fill for Testing */}
          <div className="pt-3 border-t border-zinc-100 space-y-2">
            <p className="text-[11px] text-zinc-400 text-center">Quick fill demo credentials</p>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => handleQuickDemo("customer")}
                className="rounded-full border border-zinc-200 bg-white py-1.5 text-xs font-medium text-zinc-700 hover:border-zinc-950 hover:text-zinc-950 transition-colors"
              >
                Demo Customer
              </button>
              <button
                type="button"
                onClick={() => handleQuickDemo("admin")}
                className="rounded-full border border-zinc-200 bg-white py-1.5 text-xs font-medium text-zinc-700 hover:border-zinc-950 hover:text-zinc-950 transition-colors"
              >
                Demo Admin
              </button>
            </div>
          </div>

          <p className="text-center text-xs text-zinc-500">
            Don&apos;t have an account?{" "}
            <Link to="/signup" className="font-semibold text-zinc-950 underline underline-offset-4">
              Create one
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}