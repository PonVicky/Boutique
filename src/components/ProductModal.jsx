import React, { useState, useEffect } from "react";
import { X, Star, Heart, ShoppingBag, Check } from "lucide-react";

export default function ProductModal({
  product,
  onClose,
  onAddToCart,
  isWishlisted,
  onToggleWishlist,
}) {
  const [selectedSize, setSelectedSize] = useState(
    product?.sizes?.[0] || "Free Size"
  );
  const [added, setAdded] = useState(false);

  useEffect(() => {
    setSelectedSize(product?.sizes?.[0] || "Free Size");
    setAdded(false);
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [product]);

  if (!product) return null;

  const handleAdd = () => {
    onAddToCart(product, selectedSize);
    setAdded(true);
    setTimeout(() => setAdded(false), 1400);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4">
      <div
        className="fixed inset-0 bg-black/55 backdrop-blur-[2px]"
        onClick={onClose}
      />
      <div className="relative z-10 w-full max-w-2xl max-h-[85dvh] sm:max-h-[90dvh] flex flex-col md:grid md:grid-cols-2 rounded-2xl bg-white shadow-2xl overflow-hidden">
        {/* Always-pinned close button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute right-3 top-3 z-30 rounded-full bg-white/95 p-2 text-neutral-700 shadow-md hover:bg-white hover:text-neutral-900 transition cursor-pointer"
          aria-label="Close modal"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Image pane: compact fixed height on mobile so details & CTA remain visible */}
        <div className="relative bg-[var(--brand-soft)] h-52 sm:h-64 md:h-full md:min-h-[380px] shrink-0 overflow-hidden">
          <img
            src={product.image}
            alt={product.name}
            className="h-full w-full object-cover object-top"
          />
          {product.badge && (
            <span className="absolute left-3 top-3 rounded-full bg-[var(--brand-primary)] px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-white shadow-xs">
              {product.badge}
            </span>
          )}
        </div>

        {/* Scrollable details pane */}
        <div className="flex-1 overflow-y-auto flex flex-col justify-between p-4 sm:p-6">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-widest text-[var(--brand-primary)]">
              {product.category}
            </p>
            <h2 className="mt-1 font-serif-display text-xl sm:text-2xl font-semibold text-neutral-900 pr-6">
              {product.name}
            </h2>

            <div className="mt-1.5 flex items-center gap-2">
              <div className="flex items-center text-amber-400">
                {Array.from({ length: 5 }).map((_, idx) => (
                  <Star key={idx} className="w-3.5 h-3.5 fill-current" />
                ))}
              </div>
              <span className="text-xs text-neutral-500">
                {product.rating} ({product.reviews} reviews)
              </span>
            </div>

            <div className="mt-3 flex items-baseline gap-2.5">
              <span className="text-xl sm:text-2xl font-bold text-neutral-900">
                ₹{product.price.toLocaleString("en-IN")}
              </span>
              {product.originalPrice && (
                <span className="text-sm text-neutral-400 line-through">
                  ₹{product.originalPrice.toLocaleString("en-IN")}
                </span>
              )}
            </div>

            <p className="mt-3 text-xs sm:text-sm leading-relaxed text-neutral-600">
              {product.description}
            </p>

            <div className="mt-4">
              <span className="text-xs font-semibold uppercase tracking-wider text-neutral-700">
                Select Size
              </span>
              <div className="mt-2 flex flex-wrap gap-2">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    className={`rounded-md px-3.5 py-1.5 text-xs font-medium border transition cursor-pointer ${
                      selectedSize === size
                        ? "border-[var(--brand-primary)] bg-[var(--brand-soft)] text-[var(--brand-primary)]"
                        : "border-neutral-200 text-neutral-700 hover:border-neutral-400"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-5 pt-3 border-t border-neutral-100 flex gap-2.5">
            <button
              type="button"
              onClick={handleAdd}
              className="flex-1 flex items-center justify-center gap-2 rounded-md bg-[var(--brand-primary)] py-3 text-xs font-semibold uppercase tracking-wider text-white hover:bg-[var(--brand-primary-dark)] transition cursor-pointer"
            >
              {added ? (
                <>
                  <Check className="w-4 h-4" /> Added to Bag
                </>
              ) : (
                <>
                  <ShoppingBag className="w-4 h-4" /> Add to Bag
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() => onToggleWishlist(product.id)}
              className={`rounded-md border px-3.5 transition cursor-pointer ${
                isWishlisted
                  ? "border-[var(--brand-primary)] bg-[var(--brand-soft)] text-[var(--brand-primary)]"
                  : "border-neutral-200 text-neutral-600 hover:border-neutral-400"
              }`}
              aria-label="Toggle wishlist"
            >
              <Heart
                className={`w-4 h-4 ${isWishlisted ? "fill-current" : ""}`}
              />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
