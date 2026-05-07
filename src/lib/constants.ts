export const BRAND = {
  name: "JBB Empire",
  tagline: "Style Beyond Ordinary",
  description:
    "Premium ready-made fashion for men and women — streetwear, casual, and luxury-inspired African-modern style.",
  location: "Dawhenya, Greater Accra, Ghana",
  phone: "0548429388",
  phoneIntl: "+233548429388",
  whatsappUrl: "https://wa.me/233548429388",
  email: "hello@jbbempire.com",
  social: {
    instagram: "https://instagram.com",
    twitter: "https://twitter.com",
    facebook: "https://facebook.com",
    tiktok: "https://tiktok.com",
  },
} as const;

export const SHOP_CATEGORIES = [
  { id: "men", label: "Men" },
  { id: "women", label: "Women" },
  { id: "streetwear", label: "Streetwear" },
  { id: "casual", label: "Casual Wear" },
  { id: "luxury", label: "Luxury Collection" },
  { id: "new-arrivals", label: "New Arrivals" },
  { id: "bestsellers", label: "Best Sellers" },
] as const;

export const MEN_SUBCATEGORIES = [
  "Shirts",
  "T-shirts",
  "Hoodies",
  "Jeans",
  "Jackets",
  "Sneakers",
  "Casual outfits",
];

export const WOMEN_SUBCATEGORIES = [
  "Dresses",
  "Tops",
  "Jeans",
  "Matching sets",
  "Jackets",
  "Accessories",
  "Trend collections",
];

export const COUPONS: Record<string, { discountPercent: number; label: string }> = {
  JBB10: { discountPercent: 10, label: "10% off your order" },
  EMPIRE15: { discountPercent: 15, label: "15% off luxury picks" },
  STREET5: { discountPercent: 5, label: "5% off streetwear" },
};

export const MAP_EMBED_URL =
  "https://maps.google.com/maps?q=Dawhenya%2C+Greater+Accra%2C+Ghana&z=13&output=embed";
