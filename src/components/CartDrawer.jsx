import React from "react";
import { X, Trash2, Plus, Minus, ShoppingBag, MessageCircle } from "lucide-react";
import { STORE_INFO } from "../data/boutiqueData";

export default function CartDrawer({
  isOpen,
  onClose,
  items,
  onUpdateQty,
  onRemove,
  onClear,
}) {
  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);
  const freeShippingThreshold = 999;
  const qualifiesForFreeShipping = subtotal >= freeShippingThreshold;

  const handleWhatsAppOrder = () => {
    const summary = items
      .map(
        (item) =>
          `• ${item.name} (${item.size}) x${item.qty} - ₹${(
            item.price * item.qty
          ).toLocaleString("en-IN")}`
      )
      .join("\n");
    const msg = encodeURIComponent(
      `Hello Myla Boutique, Madurai!\nI'd like to place an order:\n\n${summary}\n\nTotal: ₹${subtotal.toLocaleString(
        "en-IN"
      )}`
    );
    window.open(`${STORE_INFO.whatsappUrl}?text=${msg}`, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        className="fixed inset-0 bg-black/40 backdrop-blur-[2px] transition-opacity"
        onClick={onClose}
      />
      <aside className="relative z-10 flex h-full w-full max-w-md flex-col bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-rose-100 px-6 py-4 bg-[#FDF5F7]">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#D85A83]" />
            <h2 className="font-serif-display text-2xl font-semibold text-neutral-900">
              Your Shopping Bag
            </h2>
          </div>
          <button
            onClick={onClose}
            className="rounded-full p-1.5 text-neutral-500 hover:bg-white hover:text-neutral-800 transition"
            aria-label="Close bag"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Free shipping progress bar */}
        <div className="bg-[#FCEEF2] px-6 py-2.5 text-xs text-neutral-700 border-b border-rose-100">
          {qualifiesForFreeShipping ? (
            <span className="font-medium text-[#B93D66]">
              Yay! You&apos;ve unlocked FREE shipping across India.
            </span>
          ) : (
            <span>
              Add{" "}
              <strong className="text-[#D85A83]">
                ₹{(freeShippingThreshold - subtotal).toLocaleString("en-IN")}
              </strong>{" "}
              more for FREE shipping!
            </span>
          )}
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center py-12">
              <div className="w-16 h-16 rounded-full bg-[#FDF5F7] flex items-center justify-center mb-4">
                <ShoppingBag className="w-7 h-7 text-[#D85A83]" />
              </div>
              <p className="font-serif-display text-2xl text-neutral-800 mb-1">
                Your bag is empty
              </p>
              <p className="text-sm text-neutral-500 max-w-xs mb-6">
                Explore our Tussar silk sarees, crush drapes, and Madurai festive kurtis.
              </p>
              <button
                onClick={onClose}
                className="rounded-md bg-[#D85A83] px-6 py-2.5 text-xs font-semibold tracking-wider uppercase text-white hover:bg-[#C0436C] transition"
              >
                Continue Shopping
              </button>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={`${item.id}-${item.size}`}
                className="flex gap-4 border-b border-neutral-100 pb-4"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-24 w-20 rounded-lg object-cover bg-neutral-100 shrink-0"
                />
                <div className="flex flex-1 flex-col justify-between">
                  <div>
                    <div className="flex justify-between gap-2">
                      <h3 className="text-sm font-medium text-neutral-900 line-clamp-1">
                        {item.name}
                      </h3>
                      <button
                        onClick={() => onRemove(item.id, item.size)}
                        className="text-neutral-400 hover:text-rose-600 transition"
                        aria-label="Remove item"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <p className="text-xs text-neutral-500 mt-0.5">
                      Size: {item.size}
                    </p>
                  </div>
                  <div className="flex items-center justify-between mt-2">
                    <div className="inline-flex items-center rounded-md border border-neutral-200">
                      <button
                        onClick={() => onUpdateQty(item.id, item.size, -1)}
                        className="px-2 py-1 text-neutral-600 hover:bg-neutral-50"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="px-2.5 text-xs font-medium">
                        {item.qty}
                      </span>
                      <button
                        onClick={() => onUpdateQty(item.id, item.size, 1)}
                        className="px-2 py-1 text-neutral-600 hover:bg-neutral-50"
                        aria-label="Increase quantity"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <span className="text-sm font-semibold text-neutral-900">
                      ₹{(item.price * item.qty).toLocaleString("en-IN")}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-neutral-100 bg-[#FDF5F7]/60 px-6 py-5 space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-neutral-600">Subtotal</span>
              <span className="text-lg font-bold text-neutral-900">
                ₹{subtotal.toLocaleString("en-IN")}
              </span>
            </div>
            <button
              onClick={handleWhatsAppOrder}
              className="w-full flex items-center justify-center gap-2 rounded-md bg-[#D85A83] py-3 text-xs font-semibold tracking-wider uppercase text-white hover:bg-[#C0436C] transition shadow-sm"
            >
              <MessageCircle className="w-4 h-4" />
              Order via WhatsApp
            </button>
            <button
              onClick={onClear}
              className="w-full text-center text-xs text-neutral-500 hover:text-neutral-800 underline underline-offset-2"
            >
              Clear Bag
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
