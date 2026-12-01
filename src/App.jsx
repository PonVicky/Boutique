import React, { useState, useMemo, useRef, useEffect } from "react";
import {
  Search,
  User,
  Heart,
  ShoppingBag,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Truck,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Layers,
  Shirt,
  Feather,
  Crown,
  Gem,
  Sun,
  Star,
  Mail,
  Tag,
  Award,
  Headphones,
  Lock,
  Phone,
  MapPin,
  Instagram,
  Youtube,
  MessageCircle,
  Menu,
  X,
  CheckCircle2,
} from "lucide-react";
import MylaLogo from "./components/MylaLogo";
import CartDrawer from "./components/CartDrawer";
import ProductModal from "./components/ProductModal";
import AdminPanel from "./components/AdminPanel";
import {
  DEFAULT_BRAND_CONFIG,
  HERO_SLIDES,
  CATEGORIES,
  PROMO_BANNERS,
  PRODUCTS,
} from "./data/boutiqueData";

const CATEGORY_ICONS = {
  sparkles: Sparkles,
  layers: Layers,
  shirt: Shirt,
  feather: Feather,
  crown: Crown,
  gem: Gem,
  sun: Sun,
};

export default function App() {
  const [brandConfig, setBrandConfig] = useState(DEFAULT_BRAND_CONFIG);
  const [adminOpen, setAdminOpen] = useState(false);

  const [heroIdx, setHeroIdx] = useState(0);
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [wishlist, setWishlist] = useState([]);
  const [cart, setCart] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);
  const [toastMessage, setToastMessage] = useState("");

  const saleClickCountRef = useRef(0);
  const saleClickTimerRef = useRef(null);

  useEffect(() => {
    document.title = `${brandConfig.name} — ${brandConfig.tagline}`;
    const root = document.documentElement;
    root.style.setProperty("--brand-primary", brandConfig.primaryColor);
    root.style.setProperty("--brand-primary-dark", brandConfig.primaryDarkColor);
    root.style.setProperty("--brand-soft", brandConfig.softBgColor);
    root.style.setProperty("--brand-tint", brandConfig.tintBgColor);
    root.style.setProperty("--brand-tint-strong", brandConfig.tintStrongColor);
    root.style.setProperty("--brand-border", brandConfig.borderColor);
  }, [brandConfig]);

  useEffect(() => {
    return () => {
      if (saleClickTimerRef.current) clearTimeout(saleClickTimerRef.current);
    };
  }, []);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(""), 2400);
  };

  const resetSaleClicks = () => {
    saleClickCountRef.current = 0;
    if (saleClickTimerRef.current) {
      clearTimeout(saleClickTimerRef.current);
      saleClickTimerRef.current = null;
    }
  };

  // Secret 5-click continuous trigger on SALE (no scroll)
  const handleSaleClick = () => {
    if (saleClickTimerRef.current) clearTimeout(saleClickTimerRef.current);

    saleClickCountRef.current += 1;

    if (saleClickCountRef.current >= 5) {
      resetSaleClicks();
      setMobileMenuOpen(false);
      setAdminOpen(true);
      return;
    }

    saleClickTimerRef.current = setTimeout(() => {
      saleClickCountRef.current = 0;
    }, 2200);
  };

  const currentHero = HERO_SLIDES[heroIdx];

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((p) => {
      const matchesCategory =
        activeCategory === "All" || p.category === activeCategory;
      const matchesSearch =
        !searchQuery.trim() ||
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.category.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  const totalCartItems = cart.reduce((sum, item) => sum + item.qty, 0);

  const whatsappDigits = (brandConfig.whatsappNumber || "917092133099").replace(
    /\D/g,
    ""
  );
  const whatsappUrl = `https://wa.me/${whatsappDigits}`;

  const handleToggleWishlist = (productId) => {
    setWishlist((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  };

  const handleAddToCart = (product, size) => {
    const chosenSize = size || product.sizes?.[0] || "Free Size";
    setCart((prev) => {
      const existing = prev.find(
        (item) => item.id === product.id && item.size === chosenSize
      );
      if (existing) {
        return prev.map((item) =>
          item.id === product.id && item.size === chosenSize
            ? { ...item, qty: item.qty + 1 }
            : item
        );
      }
      return [...prev, { ...product, size: chosenSize, qty: 1 }];
    });
    showToast(`Added "${product.name}" to your bag`);
  };

  const handleUpdateQty = (id, size, delta) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id && item.size === size
            ? { ...item, qty: item.qty + delta }
            : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  const handleRemoveCartItem = (id, size) => {
    setCart((prev) =>
      prev.filter((item) => !(item.id === id && item.size === size))
    );
  };

  const selectCategoryAndScroll = (category) => {
    resetSaleClicks();
    setActiveCategory(category);
    const el = document.getElementById("best-sellers");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setNewsletterSubscribed(true);
    setNewsletterEmail("");
    showToast(`Welcome to ${brandConfig.name}! Check your inbox for 20% off.`);
  };

  const handleSaveBrandConfig = (nextConfig) => {
    setBrandConfig(nextConfig);
    showToast("Template updated for this session");
  };

  const handleResetBrandConfig = () => {
    setBrandConfig(DEFAULT_BRAND_CONFIG);
    showToast("Reset to default Myla Boutique settings");
  };

  return (
    <div id="home" className="min-h-screen flex flex-col bg-white">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-lg bg-neutral-900 px-4 py-3 text-xs font-medium text-white shadow-xl">
          <CheckCircle2 className="w-4 h-4 text-[var(--brand-tint-strong)]" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* 1. Top Announcement Bar */}
      <div className="bg-[var(--brand-tint)] border-b border-[var(--brand-border)] py-2 px-4 text-center">
        <p className="text-[11px] font-medium tracking-[0.12em] uppercase text-neutral-700 flex items-center justify-center gap-2">
          <Sparkles className="w-3.5 h-3.5 text-[var(--brand-primary)] shrink-0" />
          <span>{brandConfig.announcementText}</span>
        </p>
      </div>

      {/* 2. Main Header */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-neutral-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="lg:hidden p-2 rounded-md text-neutral-700 hover:bg-neutral-100"
              aria-label="Toggle navigation"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
            <MylaLogo config={brandConfig} />
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-6 text-xs font-semibold tracking-wider uppercase text-neutral-700">
            <a
              href="#home"
              onClick={resetSaleClicks}
              className="text-[var(--brand-primary)] border-b-2 border-[var(--brand-primary)] pb-1"
            >
              HOME
            </a>
            <button
              onClick={() => selectCategoryAndScroll("All")}
              className="inline-flex items-center gap-1 hover:text-[var(--brand-primary)] transition cursor-pointer"
            >
              SHOP <ChevronDown className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => selectCategoryAndScroll("Sarees")}
              className="inline-flex items-center gap-1 hover:text-[var(--brand-primary)] transition cursor-pointer"
            >
              SAREES <ChevronDown className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => selectCategoryAndScroll("Kurtis & Sets")}
              className="inline-flex items-center gap-1 hover:text-[var(--brand-primary)] transition cursor-pointer"
            >
              KURTIS &amp; SETS <ChevronDown className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => selectCategoryAndScroll("Festive")}
              className="hover:text-[var(--brand-primary)] transition cursor-pointer"
            >
              NEW ARRIVALS
            </button>
            <button
              type="button"
              onClick={handleSaleClick}
              onMouseDown={(e) => e.preventDefault()}
              className="hover:text-[var(--brand-primary)] transition cursor-pointer no-tap-select"
            >
              SALE
            </button>
            <a
              href="#about-madurai"
              onClick={resetSaleClicks}
              className="hover:text-[var(--brand-primary)] transition"
            >
              ABOUT US
            </a>
            <a
              href="#contact"
              onClick={resetSaleClicks}
              className="hover:text-[var(--brand-primary)] transition"
            >
              CONTACT US
            </a>
          </nav>

          {/* Header Utility Icons */}
          <div className="flex items-center gap-3 sm:gap-4 text-neutral-700">
            <button
              onClick={() => setSearchOpen((v) => !v)}
              className="p-1.5 hover:text-[var(--brand-primary)] transition"
              aria-label="Search products"
            >
              <Search className="w-5 h-5" />
            </button>
            <a
              href="#about-madurai"
              className="hidden sm:inline-flex p-1.5 hover:text-[var(--brand-primary)] transition"
              aria-label="Boutique info"
            >
              <User className="w-5 h-5" />
            </a>
            <button
              onClick={() => selectCategoryAndScroll("All")}
              className="relative p-1.5 hover:text-[var(--brand-primary)] transition"
              aria-label="Wishlist"
            >
              <Heart className="w-5 h-5" />
              <span className="absolute -top-0.5 -right-0.5 h-4 w-4 rounded-full bg-[var(--brand-primary)] text-[10px] font-bold text-white flex items-center justify-center">
                {wishlist.length}
              </span>
            </button>
            <button
              onClick={() => setCartOpen(true)}
              className="relative p-1.5 hover:text-[var(--brand-primary)] transition"
              aria-label="Open shopping bag"
            >
              <ShoppingBag className="w-5 h-5" />
              <span className="absolute -top-0.5 -right-0.5 h-4 w-4 rounded-full bg-[var(--brand-primary)] text-[10px] font-bold text-white flex items-center justify-center">
                {totalCartItems}
              </span>
            </button>
          </div>
        </div>

        {/* Expandable Search Bar */}
        {searchOpen && (
          <div className="border-t border-[var(--brand-border)] bg-[var(--brand-soft)] px-4 py-3">
            <div className="max-w-2xl mx-auto flex items-center gap-2 bg-white rounded-lg border border-[var(--brand-border)] px-3 py-2">
              <Search className="w-4 h-4 text-neutral-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  const el = document.getElementById("best-sellers");
                  if (el && e.target.value.length === 1) {
                    el.scrollIntoView({ behavior: "smooth" });
                  }
                }}
                placeholder="Search Tussar sarees, crush sarees, kurtis, festive wear..."
                className="w-full text-sm outline-none text-neutral-800 placeholder:text-neutral-400"
                autoFocus
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="text-xs text-neutral-500 hover:text-neutral-800"
                >
                  Clear
                </button>
              )}
            </div>
          </div>
        )}

        {/* Mobile Nav Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-neutral-100 bg-white px-6 py-4 space-y-2.5 text-xs font-semibold uppercase tracking-wider text-neutral-700">
            {[
              {
                label: "Home",
                action: () => {
                  resetSaleClicks();
                  setMobileMenuOpen(false);
                },
                href: "#home",
              },
              {
                label: "Shop All",
                action: () => {
                  selectCategoryAndScroll("All");
                  setMobileMenuOpen(false);
                },
              },
              {
                label: "Sarees",
                action: () => {
                  selectCategoryAndScroll("Sarees");
                  setMobileMenuOpen(false);
                },
              },
              {
                label: "Kurtis & Sets",
                action: () => {
                  selectCategoryAndScroll("Kurtis & Sets");
                  setMobileMenuOpen(false);
                },
              },
              {
                label: "Festive Edit",
                action: () => {
                  selectCategoryAndScroll("Festive");
                  setMobileMenuOpen(false);
                },
              },
              {
                label: "Sale",
                action: handleSaleClick,
              },
              {
                label: "About Store",
                action: () => {
                  resetSaleClicks();
                  setMobileMenuOpen(false);
                },
                href: "#about-madurai",
              },
              {
                label: "Contact Us",
                action: () => {
                  resetSaleClicks();
                  setMobileMenuOpen(false);
                },
                href: "#contact",
              },
            ].map((item) =>
              item.href ? (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={item.action}
                  className="block py-2 hover:text-[var(--brand-primary)]"
                >
                  {item.label}
                </a>
              ) : (
                <button
                  key={item.label}
                  type="button"
                  onClick={item.action}
                  onMouseDown={(e) => e.preventDefault()}
                  className="block w-full text-left py-2 hover:text-[var(--brand-primary)] no-tap-select"
                >
                  {item.label}
                </button>
              )
            )}
          </div>
        )}
      </header>

      <main className="flex-1">
        {/* 3. Hero Banner Section */}
        <section
          className="relative overflow-hidden"
          style={{
            background: `linear-gradient(to right, var(--brand-soft), var(--brand-tint), var(--brand-tint-strong))`,
          }}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-14 lg:px-16 py-12 lg:py-16 grid grid-cols-1 lg:grid-cols-12 items-center gap-8">
            {/* Left Copy */}
            <div className="lg:col-span-6 z-10 space-y-5">
              <div className="flex items-center gap-3">
                <span className="text-[11px] font-semibold tracking-[0.22em] uppercase text-[var(--brand-primary-dark)]">
                  {currentHero.eyebrow}
                </span>
                <span className="h-[1px] w-14 bg-[var(--brand-primary)] opacity-50" />
              </div>

              <h1 className="font-serif-display text-5xl sm:text-6xl lg:text-[64px] font-normal text-neutral-900 leading-[1.05]">
                {currentHero.titlePrefix}{" "}
                <span className="font-script-display text-6xl sm:text-7xl text-[var(--brand-primary)] font-normal inline-block ml-1">
                  {currentHero.titleScript}
                </span>
              </h1>

              <p className="text-sm sm:text-base text-neutral-600 max-w-md leading-relaxed">
                {currentHero.subtitle}
              </p>

              <div className="pt-1">
                <button
                  onClick={() =>
                    selectCategoryAndScroll(currentHero.filterCategory)
                  }
                  className="rounded-md bg-[var(--brand-primary)] hover:bg-[var(--brand-primary-dark)] text-white text-xs font-semibold tracking-[0.15em] uppercase px-7 py-3.5 shadow-sm transition cursor-pointer"
                >
                  SHOP NOW
                </button>
              </div>

              {/* Hero Trust Badges */}
              <div className="pt-6 flex flex-wrap items-center gap-6 sm:gap-8">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-full bg-white/80 flex items-center justify-center text-neutral-700 shadow-xs">
                    <Truck className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-neutral-800">
                      FREE SHIPPING
                    </p>
                    <p className="text-[11px] text-neutral-500">
                      On orders over ₹999
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-full bg-white/80 flex items-center justify-center text-neutral-700 shadow-xs">
                    <RotateCcw className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-neutral-800">
                      EASY RETURNS
                    </p>
                    <p className="text-[11px] text-neutral-500">
                      Hassle-free returns
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-full bg-white/80 flex items-center justify-center text-neutral-700 shadow-xs">
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-neutral-800">
                      SECURE PAYMENT
                    </p>
                    <p className="text-[11px] text-neutral-500">
                      100% secure checkout
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Featured Showcase Image */}
            <div className="lg:col-span-6 flex justify-center lg:justify-end relative">
              <div className="relative w-full max-w-md lg:max-w-lg aspect-[4/4.3] rounded-2xl overflow-hidden shadow-xl border-4 border-white/70 bg-[var(--brand-tint)]">
                <img
                  src={currentHero.image}
                  alt={currentHero.badge}
                  className="w-full h-full object-cover object-top transition-all duration-500"
                />
                <div className="absolute bottom-4 left-4 rounded-full bg-white/90 backdrop-blur px-4 py-1.5 text-xs font-semibold text-neutral-800 shadow">
                  {currentHero.badge}
                </div>
              </div>
            </div>
          </div>

          {/* Carousel Controls (positioned in outer section gutter so they never overlap text) */}
          <button
            onClick={() =>
              setHeroIdx((prev) =>
                prev === 0 ? HERO_SLIDES.length - 1 : prev - 1
              )
            }
            className="hidden sm:flex absolute left-3 xl:left-6 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-white/90 hover:bg-white text-neutral-700 items-center justify-center shadow-md transition cursor-pointer"
            aria-label="Previous slide"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            onClick={() =>
              setHeroIdx((prev) => (prev + 1) % HERO_SLIDES.length)
            }
            className="hidden sm:flex absolute right-3 xl:right-6 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-white/90 hover:bg-white text-neutral-700 items-center justify-center shadow-md transition cursor-pointer"
            aria-label="Next slide"
          >
            <ChevronRight className="w-4 h-4" />
          </button>

          {/* Pagination Dots */}
          <div className="pb-5 flex items-center justify-center gap-2">
            {HERO_SLIDES.map((slide, idx) => (
              <button
                key={slide.id}
                onClick={() => setHeroIdx(idx)}
                className={`h-2 rounded-full transition-all ${
                  idx === heroIdx
                    ? "w-6 bg-[var(--brand-primary)]"
                    : "w-2 bg-[var(--brand-primary)] opacity-35 hover:opacity-70"
                }`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>
        </section>

        {/* 4. Shop By Category ("Explore Our Top Picks") */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="text-center mb-9">
            <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[var(--brand-primary)]">
              SHOP BY CATEGORY
            </p>
            <h2 className="mt-1 font-serif-display text-3xl sm:text-4xl font-normal text-neutral-900">
              Explore Our Top Picks
            </h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3.5">
            {CATEGORIES.map((cat) => {
              const IconComp = CATEGORY_ICONS[cat.icon] || Sparkles;
              return (
                <button
                  key={cat.id}
                  onClick={() => selectCategoryAndScroll(cat.filter)}
                  className="group relative aspect-[3/4.2] rounded-xl overflow-hidden text-left shadow-sm hover:shadow-md transition cursor-pointer"
                >
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-3 text-white">
                    <IconComp className="w-5 h-5 mb-1.5 opacity-90" />
                    <p className="text-xs font-bold tracking-wider uppercase leading-tight">
                      {cat.name}
                    </p>
                    <p className="text-[11px] text-white/80 mt-0.5 group-hover:underline">
                      Shop Now
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* 5. Three Promotional Banners */}
        <section
          id="offers"
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-14"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {PROMO_BANNERS.map((banner, idx) => (
              <div
                key={banner.id}
                style={{
                  background:
                    idx === 1
                      ? "linear-gradient(to right, #fff8f2, var(--brand-tint))"
                      : "linear-gradient(to right, var(--brand-soft), var(--brand-tint-strong))",
                }}
                className="relative overflow-hidden rounded-2xl p-6 flex items-center justify-between min-h-[190px] shadow-xs border border-[var(--brand-border)]"
              >
                <div className="z-10 max-w-[60%] space-y-1.5">
                  <p className="text-[10px] font-bold tracking-[0.18em] uppercase text-[var(--brand-primary-dark)]">
                    {banner.eyebrow}
                  </p>
                  <h3 className="font-serif-display text-2xl sm:text-3xl font-semibold text-neutral-900 leading-tight">
                    {banner.title}
                  </h3>
                  <p className="text-xs text-neutral-600">{banner.subtitle}</p>
                  <div className="pt-2">
                    <button
                      onClick={() => selectCategoryAndScroll(banner.filter)}
                      className="rounded-md bg-[var(--brand-primary)] hover:bg-[var(--brand-primary-dark)] text-white text-[10px] font-semibold tracking-widest uppercase px-4 py-2 transition cursor-pointer"
                    >
                      {banner.cta}
                    </button>
                  </div>
                </div>
                <img
                  src={banner.image}
                  alt={banner.title}
                  className="w-28 sm:w-32 h-36 object-cover rounded-xl shadow-md rotate-2"
                />
              </div>
            ))}
          </div>
        </section>

        {/* 6. Best Sellers ("Our Most Loved Styles") */}
        <section
          id="best-sellers"
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16"
        >
          <div className="text-center mb-6">
            <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[var(--brand-primary)]">
              BEST SELLERS
            </p>
            <h2 className="mt-1 font-serif-display text-3xl sm:text-4xl font-normal text-neutral-900">
              Our Most Loved Styles
            </h2>

            {/* Category Filter Pills */}
            <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
              {["All", "Sarees", "Kurtis & Sets", "Festive"].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveCategory(tab)}
                  className={`rounded-full px-4 py-1.5 text-xs font-semibold transition cursor-pointer ${
                    activeCategory === tab
                      ? "bg-[var(--brand-primary)] text-white shadow-xs"
                      : "bg-[var(--brand-soft)] text-neutral-700 hover:bg-[var(--brand-tint)]"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          {filteredProducts.length === 0 ? (
            <div className="text-center py-12 bg-[var(--brand-soft)] rounded-2xl">
              <p className="font-serif-display text-2xl text-neutral-800">
                No styles matched your search
              </p>
              <button
                onClick={() => {
                  setActiveCategory("All");
                  setSearchQuery("");
                }}
                className="mt-3 text-xs font-semibold uppercase tracking-wider text-[var(--brand-primary)] underline"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-5">
              {filteredProducts.map((product) => {
                const wishlisted = wishlist.includes(product.id);
                return (
                  <div key={product.id} className="group flex flex-col">
                    <div className="relative aspect-[3/4] rounded-xl overflow-hidden bg-[#F6F4F5] mb-2.5">
                      <img
                        src={product.image}
                        alt={product.name}
                        onClick={() => setSelectedProduct(product)}
                        className="w-full h-full object-cover object-top cursor-pointer transition-transform duration-500 group-hover:scale-105"
                      />
                      {product.badge && (
                        <span className="absolute left-2.5 top-2.5 rounded-full bg-white/90 px-2.5 py-0.5 text-[10px] font-semibold text-[var(--brand-primary)] shadow-xs">
                          {product.badge}
                        </span>
                      )}
                      <button
                        onClick={() => handleToggleWishlist(product.id)}
                        className={`absolute right-2.5 top-2.5 w-7 h-7 rounded-full flex items-center justify-center shadow-xs transition ${
                          wishlisted
                            ? "bg-[var(--brand-primary)] text-white"
                            : "bg-white/90 text-neutral-600 hover:text-[var(--brand-primary)]"
                        }`}
                        aria-label="Add to wishlist"
                      >
                        <Heart
                          className={`w-3.5 h-3.5 ${
                            wishlisted ? "fill-current" : ""
                          }`}
                        />
                      </button>

                      {/* Quick Add Overlay */}
                      <button
                        onClick={() => handleAddToCart(product)}
                        className="absolute inset-x-2.5 bottom-2.5 rounded-md bg-white/95 hover:bg-[var(--brand-primary)] hover:text-white text-neutral-900 py-2 text-[11px] font-semibold uppercase tracking-wider shadow transition opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 cursor-pointer"
                      >
                        Quick Add
                      </button>
                    </div>

                    <h3
                      onClick={() => setSelectedProduct(product)}
                      className="text-xs sm:text-sm font-medium text-neutral-800 line-clamp-1 cursor-pointer hover:text-[var(--brand-primary)] transition"
                    >
                      {product.name}
                    </h3>

                    <div className="mt-1 flex items-center gap-1.5">
                      <span className="text-xs sm:text-sm font-bold text-[var(--brand-primary)]">
                        ₹{product.price.toLocaleString("en-IN")}
                      </span>
                      {product.originalPrice && (
                        <span className="text-[11px] text-neutral-400 line-through">
                          ₹{product.originalPrice.toLocaleString("en-IN")}
                        </span>
                      )}
                    </div>

                    <div className="mt-1 flex items-center gap-1 text-amber-400">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className="w-3 h-3 fill-current" />
                      ))}
                      <span className="text-[11px] text-neutral-400 ml-0.5">
                        ({product.reviews})
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        {/* 7. Newsletter Strip */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
          <div className="rounded-2xl bg-[var(--brand-tint)] border border-[var(--brand-border)] px-6 py-6 sm:px-8 flex flex-col lg:flex-row items-center justify-between gap-5">
            <div className="flex items-center gap-4">
              <div className="w-11 h-11 rounded-full bg-white flex items-center justify-center text-[var(--brand-primary)] shadow-xs shrink-0">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-neutral-900">
                  Join Our Newsletter
                </h3>
                <p className="text-xs text-neutral-600">
                  Get updates on new saree arrivals, festive drops, and
                  exclusive offers from {brandConfig.name}!
                </p>
              </div>
            </div>

            <form
              onSubmit={handleNewsletterSubmit}
              className="w-full lg:w-auto flex flex-col sm:flex-row gap-2.5 sm:min-w-[420px]"
            >
              <input
                type="email"
                required
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                placeholder={
                  newsletterSubscribed
                    ? "Subscribed! Thank you"
                    : "Enter your email address"
                }
                className="flex-1 rounded-md bg-white border border-[var(--brand-border)] px-4 py-2.5 text-xs text-neutral-800 outline-none focus:border-[var(--brand-primary)]"
              />
              <button
                type="submit"
                className="rounded-md bg-[var(--brand-primary)] hover:bg-[var(--brand-primary-dark)] text-white px-6 py-2.5 text-xs font-semibold uppercase tracking-wider transition cursor-pointer"
              >
                {newsletterSubscribed ? "JOINED" : "SUBSCRIBE"}
              </button>
            </form>
          </div>
        </section>

        {/* 8. Four-Column Service Highlights */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-14">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 border-t border-b border-neutral-100 py-8">
            <div className="flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-full bg-[var(--brand-soft)] text-[var(--brand-primary)] flex items-center justify-center shrink-0">
                <Tag className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-neutral-800">
                  EXCLUSIVE OFFERS
                </p>
                <p className="text-xs text-neutral-500">
                  Exciting festive discounts on your favorite styles
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-full bg-[var(--brand-soft)] text-[var(--brand-primary)] flex items-center justify-center shrink-0">
                <Award className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-neutral-800">
                  PREMIUM QUALITY
                </p>
                <p className="text-xs text-neutral-500">
                  Handpicked Tussar, raw silk &amp; pure cotton fabrics
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-full bg-[var(--brand-soft)] text-[var(--brand-primary)] flex items-center justify-center shrink-0">
                <Headphones className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-neutral-800">
                  BOUTIQUE STYLING SUPPORT
                </p>
                <p className="text-xs text-neutral-500">
                  Call or WhatsApp {brandConfig.phone} anytime
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-full bg-[var(--brand-soft)] text-[var(--brand-primary)] flex items-center justify-center shrink-0">
                <Lock className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-neutral-800">
                  SECURE SHOPPING
                </p>
                <p className="text-xs text-neutral-500">
                  Safe &amp; trusted payments across India
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 9. Boutique Showroom Spotlight */}
        <section
          id="about-madurai"
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16"
        >
          <div
            style={{
              background:
                "linear-gradient(to right, var(--brand-soft), var(--brand-tint))",
            }}
            className="rounded-2xl border border-[var(--brand-border)] p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
          >
            <div className="space-y-2 max-w-2xl">
              <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[var(--brand-primary)]">
                {brandConfig.showroomEyebrow}
              </p>
              <h3 className="font-serif-display text-2xl sm:text-3xl text-neutral-900">
                {brandConfig.showroomHeading}
              </h3>
              <p className="text-sm text-neutral-600 leading-relaxed">
                {brandConfig.showroomDescription}
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <a
                href={brandConfig.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md bg-white border border-[var(--brand-border)] px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-neutral-800 hover:border-[var(--brand-primary)] hover:text-[var(--brand-primary)] transition"
              >
                <MapPin className="w-4 h-4 text-[var(--brand-primary)]" />
                Get Directions
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md bg-[var(--brand-primary)] px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-white hover:bg-[var(--brand-primary-dark)] transition"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp Us
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* 10. Footer */}
      <footer
        id="contact"
        className="bg-[var(--brand-tint)] border-t border-[var(--brand-border)] pt-12 pb-6"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 pb-10 border-b border-[var(--brand-border)]">
            {/* Brand Column */}
            <div className="lg:col-span-1 space-y-4">
              <MylaLogo config={brandConfig} />
              <p className="text-xs text-neutral-600 leading-relaxed">
                {brandConfig.footerBio}
              </p>
              <div className="flex items-center gap-2.5">
                <a
                  href={brandConfig.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-full border border-[var(--brand-border)] bg-white flex items-center justify-center text-neutral-700 hover:text-[var(--brand-primary)] hover:border-[var(--brand-primary)] transition"
                  aria-label="Instagram"
                >
                  <Instagram className="w-4 h-4" />
                </a>
                <a
                  href={brandConfig.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-full border border-[var(--brand-border)] bg-white flex items-center justify-center text-neutral-700 hover:text-[var(--brand-primary)] hover:border-[var(--brand-primary)] transition"
                  aria-label="YouTube"
                >
                  <Youtube className="w-4 h-4" />
                </a>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-full border border-[var(--brand-border)] bg-white flex items-center justify-center text-neutral-700 hover:text-[var(--brand-primary)] hover:border-[var(--brand-primary)] transition"
                  aria-label="WhatsApp"
                >
                  <MessageCircle className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-900 mb-3.5">
                QUICK LINKS
              </h4>
              <ul className="space-y-2 text-xs text-neutral-600">
                <li>
                  <a
                    href="#home"
                    className="hover:text-[var(--brand-primary)]"
                  >
                    Home
                  </a>
                </li>
                <li>
                  <button
                    onClick={() => selectCategoryAndScroll("All")}
                    className="hover:text-[var(--brand-primary)]"
                  >
                    Shop All
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => selectCategoryAndScroll("Sarees")}
                    className="hover:text-[var(--brand-primary)]"
                  >
                    Silk &amp; Crush Sarees
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => selectCategoryAndScroll("Kurtis & Sets")}
                    className="hover:text-[var(--brand-primary)]"
                  >
                    Kurtis &amp; Sets
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => selectCategoryAndScroll("Festive")}
                    className="hover:text-[var(--brand-primary)]"
                  >
                    New Arrivals
                  </button>
                </li>
              </ul>
            </div>

            {/* Customer Service */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-900 mb-3.5">
                CUSTOMER SERVICE
              </h4>
              <ul className="space-y-2 text-xs text-neutral-600">
                <li>
                  <a
                    href="#about-madurai"
                    className="hover:text-[var(--brand-primary)]"
                  >
                    About Us
                  </a>
                </li>
                <li>
                  <a
                    href="#contact"
                    className="hover:text-[var(--brand-primary)]"
                  >
                    Contact Us
                  </a>
                </li>
                <li>
                  <a
                    href="#best-sellers"
                    className="hover:text-[var(--brand-primary)]"
                  >
                    Size Guide
                  </a>
                </li>
                <li>
                  <a
                    href="#offers"
                    className="hover:text-[var(--brand-primary)]"
                  >
                    Shipping Policy
                  </a>
                </li>
                <li>
                  <a
                    href="#offers"
                    className="hover:text-[var(--brand-primary)]"
                  >
                    Returns &amp; Exchanges
                  </a>
                </li>
              </ul>
            </div>

            {/* Help & Support */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-900 mb-3.5">
                HELP &amp; SUPPORT
              </h4>
              <ul className="space-y-2 text-xs text-neutral-600">
                <li>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[var(--brand-primary)]"
                  >
                    Track Order
                  </a>
                </li>
                <li>
                  <a
                    href={brandConfig.youtube}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[var(--brand-primary)]"
                  >
                    YouTube Lookbooks
                  </a>
                </li>
                <li>
                  <a
                    href={brandConfig.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[var(--brand-primary)]"
                  >
                    Instagram Drops
                  </a>
                </li>
                <li>
                  <a
                    href={brandConfig.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[var(--brand-primary)]"
                  >
                    Store Locator
                  </a>
                </li>
              </ul>
            </div>

            {/* Contact Us */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-900 mb-3.5">
                CONTACT US
              </h4>
              <ul className="space-y-3 text-xs text-neutral-600">
                <li className="flex items-start gap-2.5">
                  <Phone className="w-4 h-4 text-[var(--brand-primary)] shrink-0 mt-0.5" />
                  <a
                    href={`tel:${brandConfig.phone.replace(/\s+/g, "")}`}
                    className="hover:text-[var(--brand-primary)]"
                  >
                    {brandConfig.phone}
                  </a>
                </li>
                <li className="flex items-start gap-2.5">
                  <Mail className="w-4 h-4 text-[var(--brand-primary)] shrink-0 mt-0.5" />
                  <span>{brandConfig.email}</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[var(--brand-primary)] shrink-0 mt-0.5" />
                  <span>{brandConfig.address}</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-5 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-neutral-500">
            <p>&copy; 2026 {brandConfig.name}. All Rights Reserved.</p>
            <div className="flex items-center gap-2">
              {["VISA", "Mastercard", "UPI", "RuPay"].map((badge) => (
                <span
                  key={badge}
                  className="rounded border border-[var(--brand-border)] bg-white px-2 py-0.5 text-[10px] font-bold text-neutral-700"
                >
                  {badge}
                </span>
              ))}
            </div>
          </div>
        </div>
      </footer>

      {/* Interactive Cart Drawer, Quick View Modal & Secret Template Admin Panel */}
      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cart}
        onUpdateQty={handleUpdateQty}
        onRemove={handleRemoveCartItem}
        onClear={() => setCart([])}
        brandConfig={brandConfig}
      />

      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
        isWishlisted={
          selectedProduct ? wishlist.includes(selectedProduct.id) : false
        }
        onToggleWishlist={handleToggleWishlist}
      />

      <AdminPanel
        isOpen={adminOpen}
        onClose={() => setAdminOpen(false)}
        config={brandConfig}
        onSave={handleSaveBrandConfig}
        onReset={handleResetBrandConfig}
      />
    </div>
  );
}
