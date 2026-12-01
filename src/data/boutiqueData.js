export const DEFAULT_BRAND_CONFIG = {
  // Brand & Logo
  logoText: "Myla",
  logoSubtitle: "BOUTIQUE • MADURAI",
  logoImage: "",
  showButterfly: true,
  announcementText:
    "FREE SHIPPING ON ORDERS OVER ₹999  |  EASY RETURNS & EXCHANGES  |  MADURAI'S FINEST ETHNIC BOUTIQUE",

  // Theme
  themePresetId: "blush-rose",
  primaryColor: "#d85a83",
  primaryDarkColor: "#c0436c",
  softBgColor: "#fdf5f7",
  tintBgColor: "#fceef2",
  tintStrongColor: "#f3d2df",
  borderColor: "#f6dce5",

  // Contact & Store Info
  name: "Myla Boutique",
  tagline: "Women's Ethnic & Contemporary Fashion",
  city: "Madurai, Tamil Nadu",
  address:
    "70 Feet Road, S.B.O. Second Colony, Ellis Nagar, Madurai, Tamil Nadu 625016",
  phone: "+91 70921 33099",
  email: "orders@mylaboutique.in",
  whatsappNumber: "917092133099",
  instagram: "https://www.instagram.com/myla_boutique__/",
  youtube: "https://www.youtube.com/@mylaboutique692",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Myla+boutique+70+Feet+Road+Ellis+Nagar+Madurai",
  showroomEyebrow: "VISIT OUR MADURAI BOUTIQUE",
  showroomHeading: "Myla Boutique — Ellis Nagar, Madurai",
  showroomDescription:
    "Located on 70 Feet Road opposite PSA Fish Market in S.B.O. Second Colony, Ellis Nagar, Myla Boutique brings Madurai women curated Tussar silk sarees, crush sarees, designer kurtis, and festive collections — both in-store and online.",
  footerBio:
    "Myla Boutique is Madurai's destination for curated Tussar silk sarees, designer kurtis, and graceful ethnic wear. Shop your style, your way.",
};

export const THEME_PRESETS = [
  {
    id: "blush-rose",
    name: "Blush Rose",
    primaryColor: "#d85a83",
    primaryDarkColor: "#c0436c",
    softBgColor: "#fdf5f7",
    tintBgColor: "#fceef2",
    tintStrongColor: "#f3d2df",
    borderColor: "#f6dce5",
  },
  {
    id: "royal-plum",
    name: "Royal Plum",
    primaryColor: "#8b3a8b",
    primaryDarkColor: "#6f296f",
    softBgColor: "#faf5fb",
    tintBgColor: "#f4eaf6",
    tintStrongColor: "#e6cde9",
    borderColor: "#ebd7ee",
  },
  {
    id: "emerald-silk",
    name: "Emerald Silk",
    primaryColor: "#0f766e",
    primaryDarkColor: "#115e59",
    softBgColor: "#f2fbf9",
    tintBgColor: "#e4f6f2",
    tintStrongColor: "#c4eae2",
    borderColor: "#cdeee6",
  },
  {
    id: "saffron-gold",
    name: "Saffron Gold",
    primaryColor: "#b85d19",
    primaryDarkColor: "#96480f",
    softBgColor: "#fdf8f3",
    tintBgColor: "#faefe4",
    tintStrongColor: "#f3d8bf",
    borderColor: "#f5dec9",
  },
  {
    id: "crimson-bridal",
    name: "Crimson Bridal",
    primaryColor: "#be123c",
    primaryDarkColor: "#9f1239",
    softBgColor: "#fff5f7",
    tintBgColor: "#ffe8ee",
    tintStrongColor: "#fbcad7",
    borderColor: "#fcd5df",
  },
  {
    id: "midnight-indigo",
    name: "Midnight Indigo",
    primaryColor: "#3730a3",
    primaryDarkColor: "#312e81",
    softBgColor: "#f5f6fe",
    tintBgColor: "#eaecfc",
    tintStrongColor: "#cfd4f8",
    borderColor: "#d8dcf9",
  },
];

function clampByte(n) {
  return Math.max(0, Math.min(255, Math.round(n)));
}

function hexToRgb(hex) {
  const clean = hex.replace("#", "").trim();
  if (!/^[0-9a-fA-F]{6}$/.test(clean)) return null;
  return {
    r: parseInt(clean.slice(0, 2), 16),
    g: parseInt(clean.slice(2, 4), 16),
    b: parseInt(clean.slice(4, 6), 16),
  };
}

function rgbToHex(r, g, b) {
  return (
    "#" +
    [r, g, b]
      .map((v) => clampByte(v).toString(16).padStart(2, "0"))
      .join("")
  );
}

function mixWithWhite(rgb, whiteRatio) {
  return rgbToHex(
    rgb.r + (255 - rgb.r) * whiteRatio,
    rgb.g + (255 - rgb.g) * whiteRatio,
    rgb.b + (255 - rgb.b) * whiteRatio
  );
}

export function deriveThemeFromPrimary(hex) {
  const rgb = hexToRgb(hex);
  if (!rgb) return null;
  return {
    themePresetId: "custom",
    primaryColor: hex,
    primaryDarkColor: rgbToHex(rgb.r * 0.82, rgb.g * 0.82, rgb.b * 0.82),
    softBgColor: mixWithWhite(rgb, 0.94),
    tintBgColor: mixWithWhite(rgb, 0.89),
    tintStrongColor: mixWithWhite(rgb, 0.72),
    borderColor: mixWithWhite(rgb, 0.82),
  };
}

export const HERO_SLIDES = [
  {
    id: 1,
    eyebrow: "NEW ARRIVALS",
    titlePrefix: "Elevate Your",
    titleScript: "Style",
    subtitle:
      "Discover curated Tussar silk sarees, designer kurtis, and festive ethnic wear crafted for timeless grace.",
    image: "/images/saree-1.jpg",
    badge: "Tussar & Raw Silk Edit",
    filterCategory: "Sarees",
  },
  {
    id: 2,
    eyebrow: "FESTIVE EDIT",
    titlePrefix: "Grace in Every",
    titleScript: "Drape",
    subtitle:
      "Handpicked crush sarees, zari-woven festive drapes, and effortless everyday viscose kurtis.",
    image: "/images/kurthi-1.jpg",
    badge: "Designer Kurti Collection",
    filterCategory: "Kurtis & Sets",
  },
  {
    id: 3,
    eyebrow: "SEASONAL FAVORITES",
    titlePrefix: "Timeless",
    titleScript: "Elegance",
    subtitle:
      "Fresh boutique drops curated for comfort, elegance, and every festive celebration.",
    image: "/images/saree-3.jpg",
    badge: "Festive Specials",
    filterCategory: "Festive",
  },
];

export const CATEGORIES = [
  {
    id: "tussar-silk",
    name: "TUSSAR SILK",
    filter: "Sarees",
    image: "/images/saree-2.jpg",
    icon: "sparkles",
  },
  {
    id: "crush-sarees",
    name: "CRUSH SAREES",
    filter: "Sarees",
    image: "/images/saree-4.jpg",
    icon: "layers",
  },
  {
    id: "kurtis-sets",
    name: "KURTIS & SETS",
    filter: "Kurtis & Sets",
    image: "/images/kurthi-2.jpg",
    icon: "shirt",
  },
  {
    id: "viscose-wear",
    name: "VISCOSE WEAR",
    filter: "Kurtis & Sets",
    image: "/images/kurthi-5.jpg",
    icon: "feather",
  },
  {
    id: "raw-silk",
    name: "RAW SILK",
    filter: "Sarees",
    image: "/images/saree-6.jpg",
    icon: "crown",
  },
  {
    id: "festive-edit",
    name: "FESTIVE EDIT",
    filter: "Festive",
    image: "/images/saree-7.jpg",
    icon: "gem",
  },
  {
    id: "daily-wear",
    name: "DAILY WEAR",
    filter: "Kurtis & Sets",
    image: "/images/kurthi-6.jpg",
    icon: "sun",
  },
];

export const PROMO_BANNERS = [
  {
    id: "promo-1",
    eyebrow: "SPECIAL OFFER",
    title: "Flat 20% Off",
    subtitle: "On Your First Boutique Order",
    cta: "SHOP NOW",
    image: "/images/saree-5.jpg",
    filter: "All",
  },
  {
    id: "promo-2",
    eyebrow: "NEW COLLECTION",
    title: "Festive Vibes",
    subtitle: "Be Bright. Be Graceful.",
    cta: "SHOP NOW",
    image: "/images/kurthi-3.jpg",
    filter: "Kurtis & Sets",
  },
  {
    id: "promo-3",
    eyebrow: "SAREE CARNIVAL",
    title: "Up to 30% Off",
    subtitle: "On Selected Silk & Crush Sarees",
    cta: "SHOP NOW",
    image: "/images/saree-8.jpg",
    filter: "Sarees",
  },
];

export const PRODUCTS = [
  {
    id: 1,
    name: "Rosewood Tussar Silk Saree",
    category: "Sarees",
    price: 2499,
    originalPrice: 3199,
    rating: 4.9,
    reviews: 124,
    image: "/images/saree-1.jpg",
    badge: "Best Seller",
    sizes: ["Free Size"],
    description:
      "Lustrous Tussar silk saree featuring delicate woven borders and a rich pallu, ideal for weddings and festive evenings.",
  },
  {
    id: 2,
    name: "Embroidered Festive Kurti",
    category: "Kurtis & Sets",
    price: 1299,
    originalPrice: 1699,
    rating: 4.8,
    reviews: 98,
    image: "/images/kurthi-1.jpg",
    badge: "New",
    sizes: ["S", "M", "L", "XL"],
    description:
      "Breathable viscose-blend kurti with fine yoke embroidery and flared silhouette for effortless all-day elegance.",
  },
  {
    id: 3,
    name: "Zari Border Crush Saree",
    category: "Sarees",
    price: 1899,
    originalPrice: 2399,
    rating: 4.8,
    reviews: 76,
    image: "/images/saree-2.jpg",
    badge: "Trending",
    sizes: ["Free Size"],
    description:
      "Lightweight pleated crush saree with subtle shimmer and contrast zari border — easy to drape and travel-friendly.",
  },
  {
    id: 4,
    name: "Floral Viscose Straight Kurti",
    category: "Kurtis & Sets",
    price: 999,
    originalPrice: 1299,
    rating: 4.7,
    reviews: 65,
    image: "/images/kurthi-2.jpg",
    sizes: ["S", "M", "L", "XL", "XXL"],
    description:
      "Soft everyday viscose straight-cut kurti with artisanal floral motifs and comfortable three-quarter sleeves.",
  },
  {
    id: 5,
    name: "Royal Raw Silk Festive Saree",
    category: "Festive",
    price: 2899,
    originalPrice: 3499,
    rating: 5.0,
    reviews: 142,
    image: "/images/saree-3.jpg",
    badge: "Top Rated",
    sizes: ["Free Size"],
    description:
      "Signature raw silk drape with temple-inspired motifs and matching unstitched blouse piece.",
  },
  {
    id: 6,
    name: "Pastel Printed Kurti Set",
    category: "Kurtis & Sets",
    price: 1499,
    originalPrice: 1899,
    rating: 4.9,
    reviews: 112,
    image: "/images/kurthi-4.jpg",
    sizes: ["S", "M", "L", "XL"],
    description:
      "Coordinated pastel kurti and palazzo set crafted from airy cotton-viscose for warm afternoons.",
  },
  {
    id: 7,
    name: "Classic Handloom Silk Saree",
    category: "Sarees",
    price: 2199,
    originalPrice: 2799,
    rating: 4.8,
    reviews: 84,
    image: "/images/saree-4.jpg",
    sizes: ["Free Size"],
    description:
      "Graceful handloom-finish saree with classic woven checks and vibrant contrast border.",
  },
  {
    id: 8,
    name: "Mirror Work Festive Kurta",
    category: "Festive",
    price: 1599,
    originalPrice: 1999,
    rating: 4.9,
    reviews: 91,
    image: "/images/kurthi-5.jpg",
    badge: "Festive Pick",
    sizes: ["M", "L", "XL"],
    description:
      "Festive kurta adorned with delicate mirror accents and rich jewel-tone piping.",
  },
  {
    id: 9,
    name: "Tissue Organza Party Saree",
    category: "Festive",
    price: 2650,
    originalPrice: 3200,
    rating: 4.9,
    reviews: 67,
    image: "/images/saree-6.jpg",
    sizes: ["Free Size"],
    description:
      "Sheer tissue organza saree with scalloped edging and soft metallic sheen for receptions and celebrations.",
  },
  {
    id: 10,
    name: "Daily Comfort Cotton Kurti",
    category: "Kurtis & Sets",
    price: 849,
    originalPrice: 1099,
    rating: 4.7,
    reviews: 138,
    image: "/images/kurthi-6.jpg",
    sizes: ["S", "M", "L", "XL", "XXL"],
    description:
      "Pure breathable cotton kurti tailored for college, work, and casual outings.",
  },
  {
    id: 11,
    name: "Soft Mulberry Silk Saree",
    category: "Sarees",
    price: 3199,
    originalPrice: 3899,
    rating: 5.0,
    reviews: 59,
    image: "/images/saree-7.jpg",
    badge: "Premium",
    sizes: ["Free Size"],
    description:
      "Featherlight mulberry silk blend with intricate pallu tassels and timeless drape.",
  },
  {
    id: 12,
    name: "A-Line Indigo Print Kurti",
    category: "Kurtis & Sets",
    price: 1149,
    originalPrice: 1499,
    rating: 4.8,
    reviews: 73,
    image: "/images/kurthi-8.jpg",
    sizes: ["S", "M", "L", "XL"],
    description:
      "Flattering A-line silhouette with artisanal block-inspired prints and side pockets.",
  },
];
