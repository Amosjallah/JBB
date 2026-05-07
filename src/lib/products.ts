import type { Product, Review } from "./types";
import { siteImage } from "./site-images";

export const PRODUCTS: Product[] = [
  {
    id: "p1",
    slug: "obsidian-structured-blazer",
    name: "Obsidian Structured Blazer",
    shortDescription: "Tailored matte-black blazer with gold-button detail.",
    description:
      "An architectural silhouette in premium wool blend. Designed for elevated evenings and editorial street style. Matte black finish with subtle texture and interior pocket suite.",
    price: 420,
    compareAtPrice: 520,
    images: [siteImage(0), siteImage(1), siteImage(2)],
    category: "Jackets",
    collection: "Luxury Collection",
    gender: "men",
    tags: ["luxury", "bestsellers", "new-arrivals"],
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Matte Black", hex: "#1a1a1a" },
      { name: "Charcoal", hex: "#2d2d2d" },
    ],
    rating: 4.9,
    reviewCount: 128,
    isLimited: true,
    stockLevel: "low_stock",
  },
  {
    id: "p2",
    slug: "sand-linen-overshirt",
    name: "Sand Linen Overshirt",
    shortDescription: "Breathable linen overshirt in warm beige.",
    description:
      "Lightweight linen blend with relaxed tailoring. Perfect layered over tees or worn solo. Minimal seams and mother-of-pearl buttons.",
    price: 145,
    images: [siteImage(3), siteImage(4)],
    category: "Shirts",
    collection: "Casual Wear",
    gender: "men",
    tags: ["casual", "new-arrivals", "bestsellers"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: [
      { name: "Sand", hex: "#c4b8a5" },
      { name: "White", hex: "#f5f5f0" },
    ],
    rating: 4.7,
    reviewCount: 86,
    isNew: true,
    stockLevel: "in_stock",
  },
  {
    id: "p3",
    slug: "midnight-stripe-tee",
    name: "Midnight Stripe Tee",
    shortDescription: "Heavyweight cotton tee with tonal stripes.",
    description:
      "Premium ribbed collar and dropped shoulders. Garment-dyed for depth. Built for everyday rotation.",
    price: 68,
    images: [siteImage(5), siteImage(6)],
    category: "T-shirts",
    collection: "Streetwear",
    gender: "men",
    tags: ["streetwear", "casual", "bestsellers"],
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [
      { name: "Midnight", hex: "#0f0f0f" },
      { name: "Ivory", hex: "#eae8e1" },
    ],
    rating: 4.8,
    reviewCount: 214,
    stockLevel: "in_stock",
  },
  {
    id: "p4",
    slug: "chrome-city-hoodie",
    name: "Chrome City Hoodie",
    shortDescription: "Oversized hoodie with brushed fleece interior.",
    description:
      "Dropped shoulders, double-lined hood, and subtle metallic drawcord ends. Your cold-season uniform.",
    price: 112,
    compareAtPrice: 140,
    images: [siteImage(7), siteImage(8)],
    category: "Hoodies",
    collection: "Streetwear",
    gender: "men",
    tags: ["streetwear", "bestsellers", "new-arrivals"],
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Soft Gray", hex: "#b8b5ad" },
      { name: "Black", hex: "#111111" },
    ],
    rating: 4.9,
    reviewCount: 302,
    stockLevel: "in_stock",
  },
  {
    id: "p5",
    slug: "raw-indigo-slim-jeans",
    name: "Raw Indigo Slim Jeans",
    shortDescription: "Japanese-inspired selvedge slim fit.",
    description:
      "Stretch-infused denim for comfort with authentic fading potential. Signature gold contrast stitch.",
    price: 165,
    images: [siteImage(9), siteImage(10)],
    category: "Jeans",
    collection: "Casual Wear",
    gender: "men",
    tags: ["casual", "bestsellers"],
    sizes: ["28", "30", "32", "34", "36"],
    colors: [{ name: "Indigo", hex: "#1e3a5f" }],
    rating: 4.6,
    reviewCount: 167,
    stockLevel: "in_stock",
  },
  {
    id: "p6",
    slug: "monolith-low-sneakers",
    name: "Monolith Low Sneakers",
    shortDescription: "Minimal leather sneakers with cushioned sole.",
    description:
      "Full-grain leather upper, tonal laces, and sculpted rubber cupsole. Designed for city miles.",
    price: 198,
    images: [siteImage(11), siteImage(12)],
    category: "Sneakers",
    collection: "Luxury Collection",
    gender: "men",
    tags: ["luxury", "bestsellers", "new-arrivals"],
    sizes: ["40", "41", "42", "43", "44", "45"],
    colors: [
      { name: "White", hex: "#f2f0ea" },
      { name: "Black", hex: "#1c1c1c" },
    ],
    rating: 4.9,
    reviewCount: 441,
    isLimited: true,
    stockLevel: "low_stock",
  },
  {
    id: "p7",
    slug: "noir-kimono-jacket",
    name: "Noir Kimono Jacket",
    shortDescription: "Modern African-inspired wrap jacket.",
    description:
      "Structured wrap closure with architectural collar. Modern African silhouette meets urban minimalism.",
    price: 245,
    images: [siteImage(13), siteImage(14)],
    category: "Jackets",
    collection: "Luxury Collection",
    gender: "men",
    tags: ["luxury", "new-arrivals"],
    sizes: ["S", "M", "L", "XL"],
    colors: [{ name: "Noir", hex: "#0d0d0d" }],
    rating: 4.8,
    reviewCount: 54,
    stockLevel: "in_stock",
  },
  {
    id: "p8",
    slug: "aurora-silk-midi-dress",
    name: "Aurora Silk Midi Dress",
    shortDescription: "Fluid silk midi with draped neckline.",
    description:
      "Bias-cut silk with subtle sheen. Adjustable straps and invisible zipper. Evening-ready.",
    price: 289,
    compareAtPrice: 340,
    images: [siteImage(15), siteImage(16)],
    category: "Dresses",
    collection: "Luxury Collection",
    gender: "women",
    tags: ["luxury", "bestsellers", "new-arrivals"],
    sizes: ["XS", "S", "M", "L"],
    colors: [
      { name: "Champagne", hex: "#d4c4a8" },
      { name: "Noir", hex: "#121212" },
    ],
    rating: 5,
    reviewCount: 189,
    isLimited: true,
    stockLevel: "low_stock",
  },
  {
    id: "p9",
    slug: "ivory-sculpted-top",
    name: "Ivory Sculpted Top",
    shortDescription: "Sculpted asymmetrical top in tech jersey.",
    description:
      "Body-skimming stretch jersey with asymmetrical hem. Machine washable, elevated finish.",
    price: 98,
    images: [siteImage(17), siteImage(18)],
    category: "Tops",
    collection: "Casual Wear",
    gender: "women",
    tags: ["casual", "bestsellers"],
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [
      { name: "Ivory", hex: "#f3efe6" },
      { name: "Stone", hex: "#9a9590" },
    ],
    rating: 4.7,
    reviewCount: 132,
    stockLevel: "in_stock",
  },
  {
    id: "p10",
    slug: "graphite-high-rise-jeans",
    name: "Graphite High-Rise Jeans",
    shortDescription: "High-rise straight leg in washed graphite.",
    description:
      "Comfort stretch with premium recovery. Clean hem or raw hem option. Designed for all-day wear.",
    price: 128,
    images: [siteImage(19), siteImage(20)],
    category: "Jeans",
    collection: "Casual Wear",
    gender: "women",
    tags: ["casual", "bestsellers", "new-arrivals"],
    sizes: ["24", "26", "28", "30", "32"],
    colors: [{ name: "Graphite", hex: "#4a4a4a" }],
    rating: 4.8,
    reviewCount: 276,
    stockLevel: "in_stock",
  },
  {
    id: "p11",
    slug: "ember-coord-set",
    name: "Ember Coord Set",
    shortDescription: "Matching crop and wide-leg pant set.",
    description:
      "Coordinated set in crepe fabric. Wear together or mix with wardrobe staples. Includes belt.",
    price: 210,
    images: [siteImage(21), siteImage(22)],
    category: "Matching sets",
    collection: "Streetwear",
    gender: "women",
    tags: ["streetwear", "new-arrivals", "bestsellers"],
    sizes: ["XS", "S", "M", "L"],
    colors: [
      { name: "Rust", hex: "#a85c50" },
      { name: "Black", hex: "#141414" },
    ],
    rating: 4.9,
    reviewCount: 98,
    isNew: true,
    stockLevel: "in_stock",
  },
  {
    id: "p12",
    slug: "shadow-box-jacket",
    name: "Shadow Box Jacket",
    shortDescription: "Cropped box jacket with sharp shoulders.",
    description:
      "Matte twill with satin lining. Statement silhouette for day-to-night layering.",
    price: 235,
    images: [siteImage(23), siteImage(24)],
    category: "Jackets",
    collection: "Luxury Collection",
    gender: "women",
    tags: ["luxury", "bestsellers"],
    sizes: ["XS", "S", "M", "L"],
    colors: [{ name: "Shadow", hex: "#222222" }],
    rating: 4.8,
    reviewCount: 71,
    stockLevel: "low_stock",
  },
  {
    id: "p13",
    slug: "luxe-bar-chain",
    name: "Luxe Bar Chain Necklace",
    shortDescription: "Gold-tone layered chain necklace.",
    description:
      "Hypoallergenic plating with adjustable clasp. Designed to stack or wear solo.",
    price: 72,
    images: [siteImage(25), siteImage(26)],
    category: "Accessories",
    collection: "Luxury Collection",
    gender: "women",
    tags: ["luxury", "new-arrivals"],
    sizes: ["One size"],
    colors: [{ name: "Gold", hex: "#c9a962" }],
    rating: 4.6,
    reviewCount: 55,
    stockLevel: "in_stock",
  },
  {
    id: "p14",
    slug: "urban-twill-cargo",
    name: "Urban Twill Cargo",
    shortDescription: "Utility cargos with tapered leg.",
    description:
      "Premium twill with articulated knees and secure pockets. Street-ready utility.",
    price: 138,
    images: [siteImage(27), siteImage(28)],
    category: "Casual outfits",
    collection: "Streetwear",
    gender: "men",
    tags: ["streetwear", "casual", "bestsellers"],
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Khaki", hex: "#a8997d" },
      { name: "Black", hex: "#111111" },
    ],
    rating: 4.7,
    reviewCount: 143,
    stockLevel: "in_stock",
  },
  {
    id: "p15",
    slug: "editorial-wide-leg-trousers",
    name: "Editorial Wide-Leg Trousers",
    shortDescription: "High-waist pleated trousers with fluid drape.",
    description:
      "Wool-blend fabric with pressed pleats and extended inseam. Pair with heels or sneakers.",
    price: 178,
    images: [siteImage(29), siteImage(30)],
    category: "Trend collections",
    collection: "Luxury Collection",
    gender: "women",
    tags: ["luxury", "new-arrivals"],
    sizes: ["XS", "S", "M", "L"],
    colors: [
      { name: "Cream", hex: "#ebe5d9" },
      { name: "Black", hex: "#101010" },
    ],
    rating: 4.9,
    reviewCount: 62,
    stockLevel: "in_stock",
  },
  {
    id: "p16",
    slug: "pulse-tech-shell",
    name: "Pulse Tech Shell",
    shortDescription: "Water-resistant shell with matte finish.",
    description:
      "Breathable membrane and taped seams. Minimal branding, maximum function.",
    price: 260,
    images: [siteImage(31), siteImage(32)],
    category: "Jackets",
    collection: "Streetwear",
    gender: "men",
    tags: ["streetwear", "new-arrivals", "bestsellers"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: [
      { name: "Fog", hex: "#c5c3bd" },
      { name: "Black", hex: "#0a0a0a" },
    ],
    rating: 4.8,
    reviewCount: 201,
    stockLevel: "in_stock",
  },
  {
    id: "p17",
    slug: "studio-rib-knit",
    name: "Studio Rib Knit",
    shortDescription: "Fine rib knit dress with side slit.",
    description:
      "Compact rib that holds shape. Midi length with subtle metallic thread.",
    price: 156,
    images: [siteImage(33), siteImage(34)],
    category: "Dresses",
    collection: "Casual Wear",
    gender: "women",
    tags: ["casual", "bestsellers"],
    sizes: ["XS", "S", "M", "L"],
    colors: [{ name: "Oat", hex: "#d8cfc0" }],
    rating: 4.7,
    reviewCount: 88,
    stockLevel: "in_stock",
  },
  {
    id: "p18",
    slug: "gold-line-polo",
    name: "Gold Line Polo",
    shortDescription: "Mercerized cotton polo with gold piping.",
    description:
      "Breathable mercerized cotton with concealed placket. Elevated casual essential.",
    price: 92,
    images: [siteImage(35), siteImage(36)],
    category: "Shirts",
    collection: "Luxury Collection",
    gender: "men",
    tags: ["luxury", "casual", "bestsellers"],
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "White", hex: "#faf8f3" },
      { name: "Navy", hex: "#1a2744" },
    ],
    rating: 4.6,
    reviewCount: 94,
    stockLevel: "in_stock",
  },
  {
    id: "p19",
    slug: "terrazzo-print-scarf",
    name: "Terrazzo Print Scarf",
    shortDescription: "Silk-wool oversized scarf.",
    description:
      "Artisan print inspired by modern African interiors. Finished edges, generous width.",
    price: 84,
    images: [siteImage(37), siteImage(38)],
    category: "Accessories",
    collection: "Casual Wear",
    gender: "women",
    tags: ["casual", "new-arrivals"],
    sizes: ["One size"],
    colors: [{ name: "Multi", hex: "#8b7355" }],
    rating: 4.5,
    reviewCount: 41,
    stockLevel: "in_stock",
  },
  {
    id: "p20",
    slug: "velocity-track-set",
    name: "Velocity Track Set",
    shortDescription: "Technical track jacket and pant set.",
    description:
      "Moisture-wicking knit with matte panels. Designed for movement and presence.",
    price: 189,
    images: [siteImage(39), siteImage(40)],
    category: "Matching sets",
    collection: "Streetwear",
    gender: "women",
    tags: ["streetwear", "bestsellers", "new-arrivals"],
    sizes: ["XS", "S", "M", "L"],
    colors: [
      { name: "Black", hex: "#0f0f0f" },
      { name: "Bone", hex: "#e6e2d8" },
    ],
    rating: 4.8,
    reviewCount: 156,
    stockLevel: "in_stock",
  },
  {
    id: "p21",
    slug: "merino-crew-obsidian",
    name: "Merino Crew — Obsidian",
    shortDescription: "Ultra-fine merino crewneck for year-round layering.",
    description:
      "Temperature-regulating merino with ribbed cuffs. Minimal branding, maximum hand-feel.",
    price: 118,
    images: [siteImage(41), siteImage(42)],
    category: "T-shirts",
    collection: "Luxury Collection",
    gender: "men",
    tags: ["luxury", "new-arrivals", "bestsellers"],
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Obsidian", hex: "#141414" },
      { name: "Fog", hex: "#c4c2bc" },
    ],
    rating: 4.8,
    reviewCount: 67,
    isNew: true,
    stockLevel: "in_stock",
  },
  {
    id: "p22",
    slug: "signal-leather-boot",
    name: "Signal Leather Boot",
    shortDescription: "Chelsea boot in full-grain leather.",
    description:
      "Stacked heel, elastic gusset, and cushioned footbed. Built for sidewalk miles.",
    price: 285,
    compareAtPrice: 340,
    images: [siteImage(43), siteImage(44)],
    category: "Sneakers",
    collection: "Luxury Collection",
    gender: "men",
    tags: ["luxury", "bestsellers"],
    sizes: ["40", "41", "42", "43", "44"],
    colors: [
      { name: "Black", hex: "#0a0a0a" },
      { name: "Cocoa", hex: "#4a3728" },
    ],
    rating: 4.9,
    reviewCount: 112,
    stockLevel: "in_stock",
  },
  {
    id: "p23",
    slug: "equator-linen-short",
    name: "Equator Linen Short",
    shortDescription: "Relaxed linen short with drawcord waist.",
    description:
      "Breathable linen blend with French pockets. Heat-wave essential.",
    price: 88,
    images: [siteImage(45), siteImage(46)],
    category: "Casual outfits",
    collection: "Casual Wear",
    gender: "men",
    tags: ["casual", "new-arrivals"],
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Sand", hex: "#d6cbb8" },
      { name: "Olive", hex: "#4a4f3c" },
    ],
    rating: 4.5,
    reviewCount: 44,
    stockLevel: "in_stock",
  },
  {
    id: "p24",
    slug: "apex-varsity-jacket",
    name: "Apex Varsity Jacket",
    shortDescription: "Wool-blend varsity with leather sleeves.",
    description:
      "Contrast sleeves, quilted lining, and ribbed trims. Stadium-to-street energy.",
    price: 228,
    images: [siteImage(47), siteImage(48)],
    category: "Jackets",
    collection: "Streetwear",
    gender: "men",
    tags: ["streetwear", "bestsellers", "new-arrivals"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: [
      { name: "Navy", hex: "#1b2847" },
      { name: "Black", hex: "#101010" },
    ],
    rating: 4.9,
    reviewCount: 178,
    stockLevel: "low_stock",
  },
  {
    id: "p25",
    slug: "archive-minimal-backpack",
    name: "Archive Minimal Backpack",
    shortDescription: "Grained leather backpack with laptop sleeve.",
    description:
      "Structured silhouette, magnetic flap, and padded straps. Carry-on friendly.",
    price: 195,
    images: [siteImage(49), siteImage(50)],
    category: "Accessories",
    collection: "Luxury Collection",
    gender: "men",
    tags: ["luxury", "new-arrivals"],
    sizes: ["One size"],
    colors: [{ name: "Black", hex: "#121212" }],
    rating: 4.7,
    reviewCount: 59,
    stockLevel: "in_stock",
  },
  {
    id: "p26",
    slug: "solstice-slip-dress",
    name: "Solstice Slip Dress",
    shortDescription: "Bias satin slip with delicate straps.",
    description:
      "Liquid hand-feel with adjustable sliders. Layer under blazers or wear solo.",
    price: 168,
    images: [siteImage(51), siteImage(52)],
    category: "Dresses",
    collection: "Luxury Collection",
    gender: "women",
    tags: ["luxury", "bestsellers", "new-arrivals"],
    sizes: ["XS", "S", "M", "L"],
    colors: [
      { name: "Champagne", hex: "#e8dcc8" },
      { name: "Noir", hex: "#111111" },
    ],
    rating: 4.9,
    reviewCount: 203,
    isNew: true,
    stockLevel: "in_stock",
  },
  {
    id: "p27",
    slug: "pleat-motion-skirt",
    name: "Pleat Motion Skirt",
    shortDescription: "Accordion pleat midi with elastic waist.",
    description:
      "Light-catching pleats with fluid movement. Pairs with cropped knits or tees.",
    price: 124,
    images: [siteImage(53), siteImage(54)],
    category: "Trend collections",
    collection: "Casual Wear",
    gender: "women",
    tags: ["casual", "bestsellers"],
    sizes: ["XS", "S", "M", "L"],
    colors: [
      { name: "Bone", hex: "#ebe7df" },
      { name: "Ink", hex: "#1c1c1c" },
    ],
    rating: 4.7,
    reviewCount: 91,
    stockLevel: "in_stock",
  },
  {
    id: "p28",
    slug: "neo-crop-hoodie-w",
    name: "Neo Crop Hoodie",
    shortDescription: "Cropped fleece hoodie with tonal logo.",
    description:
      "Soft brushed interior and exaggerated cuff. Designed for high-rise denim.",
    price: 96,
    images: [siteImage(55), siteImage(56)],
    category: "Tops",
    collection: "Streetwear",
    gender: "women",
    tags: ["streetwear", "new-arrivals", "bestsellers"],
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [
      { name: "Ash", hex: "#b9b6b0" },
      { name: "Black", hex: "#0f0f0f" },
    ],
    rating: 4.8,
    reviewCount: 154,
    stockLevel: "in_stock",
  },
  {
    id: "p29",
    slug: "sculpt-leather-tote",
    name: "Sculpt Leather Tote",
    shortDescription: "Structured tote with magnetic closure.",
    description:
      "Vegetable-tanned leather with reinforced base. Fits laptop + daily essentials.",
    price: 248,
    compareAtPrice: 298,
    images: [siteImage(57), siteImage(58)],
    category: "Accessories",
    collection: "Luxury Collection",
    gender: "women",
    tags: ["luxury", "bestsellers"],
    sizes: ["One size"],
    colors: [
      { name: "Tan", hex: "#c4a574" },
      { name: "Black", hex: "#151515" },
    ],
    rating: 4.9,
    reviewCount: 76,
    isLimited: true,
    stockLevel: "low_stock",
  },
  {
    id: "p30",
    slug: "linea-strappy-sandal",
    name: "Linea Strappy Sandal",
    shortDescription: "Minimal leather sandals with low block heel.",
    description:
      "Ankle strap with matte buckle. Cushioned insole for city evenings.",
    price: 142,
    images: [siteImage(59), siteImage(60)],
    category: "Trend collections",
    collection: "Casual Wear",
    gender: "women",
    tags: ["casual", "new-arrivals"],
    sizes: ["36", "37", "38", "39", "40"],
    colors: [
      { name: "Nude", hex: "#d8c4b4" },
      { name: "Black", hex: "#111111" },
    ],
    rating: 4.6,
    reviewCount: 63,
    stockLevel: "in_stock",
  },
  {
    id: "p31",
    slug: "second-skin-bodysuit",
    name: "Second Skin Bodysuit",
    shortDescription: "Double-layer jersey bodysuit with snap base.",
    description:
      "Second-skin fit with scoop back. Machine washable and opacity-tested.",
    price: 78,
    images: [siteImage(61), siteImage(62)],
    category: "Tops",
    collection: "Casual Wear",
    gender: "women",
    tags: ["casual", "bestsellers", "new-arrivals"],
    sizes: ["XS", "S", "M", "L"],
    colors: [
      { name: "Espresso", hex: "#3d2c29" },
      { name: "Ivory", hex: "#f4efe8" },
    ],
    rating: 4.8,
    reviewCount: 142,
    isNew: true,
    stockLevel: "in_stock",
  },
  {
    id: "p32",
    slug: "prism-statement-earrings",
    name: "Prism Statement Earrings",
    shortDescription: "Geo-cut earrings with brushed gold finish.",
    description:
      "Feather-light construction with surgical steel posts. Evening polish.",
    price: 56,
    images: [siteImage(63), siteImage(64)],
    category: "Accessories",
    collection: "Luxury Collection",
    gender: "women",
    tags: ["luxury", "new-arrivals"],
    sizes: ["One size"],
    colors: [{ name: "Gold", hex: "#c9a962" }],
    rating: 4.5,
    reviewCount: 38,
    stockLevel: "in_stock",
  },
  {
    id: "p33",
    slug: "signal-graphic-hoodie-u",
    name: "Signal Graphic Hoodie",
    shortDescription: "Heavyweight hoodie with tonal graphic.",
    description:
      "Oversized fit with kangaroo pocket. Limited capsule graphic treatment.",
    price: 108,
    images: [siteImage(65), siteImage(66)],
    category: "Hoodies",
    collection: "Streetwear",
    gender: "unisex",
    tags: ["streetwear", "bestsellers", "new-arrivals"],
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [
      { name: "Coal", hex: "#1a1a1a" },
      { name: "Bone", hex: "#e5e1d8" },
    ],
    rating: 4.9,
    reviewCount: 221,
    stockLevel: "in_stock",
  },
  {
    id: "p34",
    slug: "rift-cargo-short",
    name: "Rift Cargo Short",
    shortDescription: "Technical cargo short with zip pockets.",
    description:
      "Ripstop shell with mesh lining. Belt loops and D-ring detail.",
    price: 92,
    images: [siteImage(67), siteImage(68)],
    category: "Casual outfits",
    collection: "Streetwear",
    gender: "men",
    tags: ["streetwear", "casual", "bestsellers"],
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Black", hex: "#121212" },
      { name: "Sage", hex: "#7a8472" },
    ],
    rating: 4.6,
    reviewCount: 88,
    stockLevel: "in_stock",
  },
  {
    id: "p35",
    slug: "crossbody-orbit-bag",
    name: "Crossbody Orbit Bag",
    shortDescription: "Compact crossbody with webbing strap.",
    description:
      "Water-resistant nylon with multiple compartments. Travel-ready.",
    price: 118,
    images: [siteImage(69), siteImage(70)],
    category: "Accessories",
    collection: "Streetwear",
    gender: "unisex",
    tags: ["streetwear", "new-arrivals"],
    sizes: ["One size"],
    colors: [
      { name: "Black", hex: "#0f0f0f" },
      { name: "Steel", hex: "#6f7175" },
    ],
    rating: 4.7,
    reviewCount: 71,
    stockLevel: "in_stock",
  },
  {
    id: "p36",
    slug: "linen-double-breasted-blazer-w",
    name: "Linen Double-Breasted Blazer",
    shortDescription: "Breathable linen blazer for warm climates.",
    description:
      "Half-lined construction with peak lapels. Sharp over dresses or denim.",
    price: 268,
    images: [siteImage(71), siteImage(72)],
    category: "Jackets",
    collection: "Luxury Collection",
    gender: "women",
    tags: ["luxury", "bestsellers"],
    sizes: ["XS", "S", "M", "L"],
    colors: [
      { name: "Sand", hex: "#d9d0c3" },
      { name: "Graphite", hex: "#3a3a3a" },
    ],
    rating: 4.9,
    reviewCount: 94,
    stockLevel: "in_stock",
  },
  {
    id: "p37",
    slug: "studio-wide-shoulder-tee",
    name: "Studio Wide-Shoulder Tee",
    shortDescription: "Boxy tee with exaggerated shoulder line.",
    description:
      "Heavy cotton jersey with dropped armhole. Statement proportion.",
    price: 62,
    images: [siteImage(73), siteImage(74)],
    category: "T-shirts",
    collection: "Streetwear",
    gender: "women",
    tags: ["streetwear", "casual", "new-arrivals"],
    sizes: ["XS", "S", "M", "L"],
    colors: [
      { name: "White", hex: "#faf8f5" },
      { name: "Charcoal", hex: "#2c2c2c" },
    ],
    rating: 4.7,
    reviewCount: 129,
    stockLevel: "in_stock",
  },
  {
    id: "p38",
    slug: "forge-wool-overcoat",
    name: "Forge Wool Overcoat",
    shortDescription: "Single-breasted wool overcoat with raglan sleeve.",
    description:
      "Italian wool blend with storm collar and hidden placket. Cold-season hero.",
    price: 395,
    compareAtPrice: 460,
    images: [siteImage(75), siteImage(76)],
    category: "Jackets",
    collection: "Luxury Collection",
    gender: "men",
    tags: ["luxury", "bestsellers", "new-arrivals"],
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Camel", hex: "#c6a572" },
      { name: "Black", hex: "#0d0d0d" },
    ],
    rating: 5,
    reviewCount: 56,
    isLimited: true,
    stockLevel: "low_stock",
  },
  {
    id: "p39",
    slug: "wave-knit-matching-set",
    name: "Wave Knit Matching Set",
    shortDescription: "Ribbed knit bralette and midi skirt set.",
    description:
      "Stretch rib with metallic fleck. Wear as set or separate.",
    price: 176,
    images: [siteImage(77), siteImage(78)],
    category: "Matching sets",
    collection: "Casual Wear",
    gender: "women",
    tags: ["casual", "bestsellers", "new-arrivals"],
    sizes: ["XS", "S", "M", "L"],
    colors: [
      { name: "Pearl", hex: "#ece8e1" },
      { name: "Mocha", hex: "#6b5344" },
    ],
    rating: 4.8,
    reviewCount: 83,
    isNew: true,
    stockLevel: "in_stock",
  },
  {
    id: "p40",
    slug: "chrome-runner-sneaker",
    name: "Chrome Runner Sneaker",
    shortDescription: "Knit runner with responsive foam midsole.",
    description:
      "Engineered knit upper with reflective hits. Gym-to-street crossover.",
    price: 172,
    images: [siteImage(79), siteImage(80)],
    category: "Sneakers",
    collection: "Streetwear",
    gender: "men",
    tags: ["streetwear", "bestsellers"],
    sizes: ["40", "41", "42", "43", "44", "45"],
    colors: [
      { name: "Steel", hex: "#9a9ca0" },
      { name: "Black", hex: "#111111" },
    ],
    rating: 4.8,
    reviewCount: 167,
    stockLevel: "in_stock",
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getRelatedProducts(product: Product, limit = 4): Product[] {
  return PRODUCTS.filter(
    (p) =>
      p.id !== product.id &&
      (p.gender === product.gender || p.gender === "unisex") &&
      (p.collection === product.collection || p.category === product.category),
  ).slice(0, limit);
}

export function getCompleteTheLook(product: Product): Product[] {
  const pool = PRODUCTS.filter(
    (p) => p.id !== product.id && (p.gender === product.gender || p.gender === "unisex"),
  );
  const different = pool.filter((p) => p.category !== product.category);
  const base = different.length >= 3 ? different : pool;
  return base.slice(0, 3);
}

export function getAiRecommendations(product: Product, limit = 4): Product[] {
  const scored = PRODUCTS.filter((p) => p.id !== product.id).map((p) => {
    let score = 0;
    if (p.collection === product.collection) score += 3;
    if (p.tags.some((t) => product.tags.includes(t))) score += 2;
    if (p.gender === product.gender) score += 2;
    if (p.gender === "unisex" && product.gender !== "unisex") score += 1;
    if (Math.abs(p.price - product.price) < 80) score += 1;
    return { p, score };
  });
  return scored
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((s) => s.p);
}

const MOCK_REVIEWS: Review[] = [
  {
    id: "r1",
    author: "Kofi A.",
    rating: 5,
    title: "Feels expensive",
    body: "Fabric weight and finish exceeded expectations. Compliments every time I wear it.",
    date: "2026-04-12",
    verified: true,
  },
  {
    id: "r2",
    author: "Ama S.",
    rating: 5,
    title: "Perfect fit",
    body: "Sizing chart was accurate. Shipping to Accra was smooth.",
    date: "2026-03-28",
    verified: true,
  },
  {
    id: "r3",
    author: "Jay R.",
    rating: 4,
    title: "Sharp silhouette",
    body: "Love the cut — wish there were more colors.",
    date: "2026-03-02",
    verified: true,
  },
];

export function getReviewsForProduct(slug: string): Review[] {
  void slug;
  return MOCK_REVIEWS;
}

export function filterProducts(params: {
  query?: string;
  category?: string;
  sort?: string;
}): Product[] {
  let list = [...PRODUCTS];
  const q = params.query?.toLowerCase().trim();
  if (q) {
    list = list.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.tags.some((t) => t.includes(q)),
    );
  }
  const cat = params.category;
  if (cat && cat !== "all") {
    if (cat === "men" || cat === "women") {
      list = list.filter((p) => p.gender === cat || p.gender === "unisex");
    } else if (cat === "streetwear") {
      list = list.filter((p) => p.tags.includes("streetwear"));
    } else if (cat === "casual") {
      list = list.filter((p) => p.tags.includes("casual"));
    } else if (cat === "luxury") {
      list = list.filter((p) => p.tags.includes("luxury"));
    } else if (cat === "new-arrivals") {
      list = list.filter((p) => p.isNew || p.tags.includes("new-arrivals"));
    } else if (cat === "bestsellers") {
      list = list.filter((p) => p.tags.includes("bestsellers"));
    }
  }
  const sort = params.sort ?? "popular";
  if (sort === "price-low") list.sort((a, b) => a.price - b.price);
  else if (sort === "price-high") list.sort((a, b) => b.price - a.price);
  else list.sort((a, b) => b.reviewCount - a.reviewCount);
  return list;
}

export function getByGenderAndCategory(gender: "men" | "women", category?: string): Product[] {
  let list = PRODUCTS.filter((p) => p.gender === gender);
  if (category) {
    list = list.filter((p) => p.category.toLowerCase() === category.toLowerCase());
  }
  return list;
}
