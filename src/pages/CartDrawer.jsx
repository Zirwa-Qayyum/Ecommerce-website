import React, { useEffect, useState } from "react";
import { X, Plus, Minus, Trash2, ShoppingBag, ArrowRight, CheckCircle2 } from "lucide-react";

export default function CartDrawer({
  isOpen,
  onClose,
  cart = [],
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}) {
  const [checkedOut, setCheckedOut] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleEsc = (e) => {
      if (e.key === "Escape") onClose && onClose();
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const freeShippingThreshold = 150;
  const remainingForFreeShipping = Math.max(0, freeShippingThreshold - subtotal);

  const handleCheckout = () => {
    setCheckedOut(true);
    setTimeout(() => {
      if (onClearCart) onClearCart();
      setCheckedOut(false);
      onClose && onClose();
    }, 1800);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-zinc-950/50 backdrop-blur-xs transition-opacity"
      />

      {/* Slide-Over Panel */}
      <aside className="relative z-10 flex h-full w-full max-w-md flex-col bg-white shadow-2xl border-l border-zinc-200">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-zinc-200 px-5 py-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-4 w-4 text-zinc-900" />
            <h2 className="text-sm font-semibold text-zinc-950">Shopping Bag</h2>
            <span className="rounded-full bg-zinc-100 px-2 py-0.5 text-xs font-medium text-zinc-700">
              {cart.reduce((s, i) => s + i.quantity, 0)}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Cart"
            className="flex h-8 w-8 items-center justify-center rounded-full text-zinc-500 hover:bg-zinc-100 hover:text-zinc-950 transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Shipping Bar */}
        {cart.length > 0 && !checkedOut && (
          <div className="bg-zinc-50 px-5 py-2.5 border-b border-zinc-100">
            <p className="text-[11px] text-zinc-600">
              {remainingForFreeShipping === 0 ? (
                <span className="font-medium text-emerald-700">
                  ✓ Unlocked complimentary US express shipping
                </span>
              ) : (
                <>
                  Add <strong className="text-zinc-950">${remainingForFreeShipping.toFixed(2)}</strong> more for free express shipping
                </>
              )}
            </p>
            <div className="mt-1.5 h-1 w-full overflow-hidden rounded-full bg-zinc-200">
              <div
                className="h-full bg-zinc-950 transition-all duration-300"
                style={{ width: `${Math.min(100, (subtotal / freeShippingThreshold) * 100)}%` }}
              />
            </div>
          </div>
        )}

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
          {checkedOut ? (
            <div className="flex h-full flex-col items-center justify-center text-center py-12 space-y-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                <CheckCircle2 className="h-6 w-6" />
              </div>
              <h3 className="text-base font-semibold text-zinc-950">Order Confirmed</h3>
              <p className="max-w-xs text-xs text-zinc-500">
                Your order has been added to the order queue and is being prepared for dispatch.
              </p>
            </div>
          ) : cart.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center py-12 space-y-2">
              <ShoppingBag className="h-8 w-8 text-zinc-300" />
              <p className="text-sm font-medium text-zinc-900">Your bag is empty</p>
              <p className="text-xs text-zinc-500 max-w-xs">
                Browse collections and tap Quick Add to build your order.
              </p>
            </div>
          ) : (
            cart.map((item) => (
              <div
                key={item.id}
                className="flex gap-3.5 rounded-xl border border-zinc-200/80 p-3 bg-white"
              >
                <div className="h-20 w-20 shrink-0 rounded-lg bg-zinc-100 p-1.5 flex items-center justify-center overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-contain"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="text-[10px] font-mono text-zinc-400">{item.sku}</p>
                      <h4 className="text-xs font-semibold text-zinc-950 truncate">
                        {item.title}
                      </h4>
                    </div>
                    <button
                      type="button"
                      onClick={() => onRemoveItem && onRemoveItem(item.id)}
                      aria-label={`Remove ${item.title}`}
                      className="text-zinc-400 hover:text-red-600 transition-colors"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <div className="mt-2 flex items-center justify-between">
                    <div className="inline-flex items-center rounded-full border border-zinc-200">
                      <button
                        type="button"
                        onClick={() => onUpdateQty && onUpdateQty(item.id, item.quantity - 1)}
                        className="flex h-6 w-6 items-center justify-center text-zinc-600 hover:text-zinc-950"
                      >
                        <Minus className="h-3 w-3" />
                      </button>
                      <span className="px-2 text-xs font-semibold text-zinc-900">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => onUpdateQty && onUpdateQty(item.id, item.quantity + 1)}
                        className="flex h-6 w-6 items-center justify-center text-zinc-600 hover:text-zinc-950"
                      >
                        <Plus className="h-3 w-3" />
                      </button>
                    </div>

                    <span className="text-xs font-bold text-zinc-950">
                      ${(item.price * item.quantity).toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && !checkedOut && (
          <div className="border-t border-zinc-200 bg-zinc-50/70 p-5 space-y-4">
            <div className="space-y-1.5 text-xs">
              <div className="flex justify-between text-zinc-500">
                <span>Shipping</span>
                <span>{remainingForFreeShipping === 0 ? "Free" : "$12.00"}</span>
              </div>
              <div className="flex justify-between text-sm font-bold text-zinc-950 pt-1.5 border-t border-zinc-200/80">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleCheckout}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-zinc-950 py-2.5 text-xs font-semibold text-white hover:bg-zinc-800 transition-all active:scale-[0.99]"
            >
              <span>Complete Order</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}