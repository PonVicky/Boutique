import React, { useState } from "react";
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

  if (!product) return null;

  const handleAdd = () => {
    onAddToCart(product, selectedSize);
    setAdded(true);
    setTimeout(() => setAdded(false), 1400);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-[2px]"
        onClick={onClose}
      />
      <div className="relative z-10 w-full max-w-2xl overflow-hidden rounded-2xl bg-white shadow-2xl grid grid-cols-1 md:grid-cols-2">
        <button
          onClick={onClose}
          className="absolute right-3 top-3 z-20 rounded-full bg-white/90 p-2 text-neutral-600 shadow hover:text-neutral-900 transition"
          aria-label="Close modal"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="relative bg-[#FDF5F7] aspect-[3/4] md:aspect-auto">
          <img
            src={product.image}
            alt={product.name}
            className="h-full w-full object-cover"
          />
          {product.badge && (
            <span className="absolute left-3 top-3 rounded-full bg-[#D85A83] px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-white">
              {product.badge}
            </span>
          )}
        </div>

        <div className="flex flex-col justify-between p-6">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-widest text-[#D85A83]">
              {product.category}
            </p>
            <h2 className="mt-1 font-serif-display text-2xl font-semibold text-neutral-900">
              {product.name}
            </h2>

            <div className="mt-2 flex items-center gap-2">
              <div className="flex items-center text-amber-400">
                {Array.from({ length: 5 }).map((_, idx) => (
                  <Star key={idx} className="w-3.5 h-3.5 fill-current" />
                ))}
              </div>
              <span className="text-xs text-neutral-500">
                {product.rating} ({product.reviews} reviews)
              </span>
            </div>

            <div className="mt-4 flex items-baseline gap-2.5">
              <span className="text-2xl font-bold text-neutral-900">
                ₹{product.price.toLocaleString("en-IN")}
              </span>
              {product.originalPrice && (
                <span className="text-sm text-neutral-400 line-through">
                  ₹{product.originalPrice.toLocaleString("en-IN")}
                </span>
              )}
            </div>

            <p className="mt-4 text-sm leading-relaxed text-neutral-600">
              {product.description}
            </p>

            <div className="mt-5">
              <span className="text-xs font-semibold uppercase tracking-wider text-neutral-700">
                Select Size
              </span>
              <div className="mt-2 flex flex-wrap gap-2">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`rounded-md px-3.5 py-1.5 text-xs font-medium border transition ${
                      selectedSize === size
                        ? "border-[#D85A83] bg-[#FDF5F7] text-[#D85A83]"
                        : "border-neutral-200 text-neutral-700 hover:border-neutral-400"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-6 flex gap-2.5">
            <button
              onClick={handleAdd}
              className="flex-1 flex items-center justify-center gap-2 rounded-md bg-[#D85A83] py-3 text-xs font-semibold uppercase tracking-wider text-white hover:bg-[#C0436C] transition"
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
              onClick={() => onToggleWishlist(product.id)}
              className={`rounded-md border px-3.5 transition ${
                isWishlisted
                  ? "border-[#D85A83] bg-[#FDF5F7] text-[#D85A83]"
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
