import type { BlogPost, Order } from "./types";
import { siteImage } from "./site-images";

/** Slots 87–90 — unique imagery per journal post */
export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "modern-african-minimalism",
    title: "Modern African Minimalism: How JBB Builds Everyday Luxury",
    excerpt: "Texture, proportion, and confidence — the pillars behind our latest drops.",
    image: siteImage(87, 1200),
    date: "2026-04-18",
    readTime: "6 min",
  },
  {
    slug: "streetwear-tailoring",
    title: "When Streetwear Meets Tailoring",
    excerpt: "Why the next era of urban fashion is all about structure.",
    image: siteImage(88, 1200),
    date: "2026-04-02",
    readTime: "4 min",
  },
  {
    slug: "accra-nights-lookbook-notes",
    title: "Accra Nights: Styling Notes from the Lookbook",
    excerpt: "Editorial cues you can steal for date nights and gallery openings.",
    image: siteImage(89, 1200),
    date: "2026-03-19",
    readTime: "5 min",
  },
  {
    slug: "sustainable-luxury-forward",
    title: "Luxury Forward: Materials That Last",
    excerpt: "Our approach to fewer, better pieces — without compromising the vibe.",
    image: siteImage(90, 1200),
    date: "2026-03-05",
    readTime: "7 min",
  },
];

/** Slots 91–96 — lookbook grid */
export const LOOKBOOK_IMAGES = [
  siteImage(91, 900),
  siteImage(92, 900),
  siteImage(93, 900),
  siteImage(94, 900),
  siteImage(95, 900),
  siteImage(96, 900),
];

export const MOCK_ORDERS: Order[] = [
  {
    id: "JBB-10492",
    date: "2026-04-28",
    total: 412,
    status: "delivered",
    items: [
      { name: "Obsidian Structured Blazer", qty: 1 },
      { name: "Monolith Low Sneakers", qty: 1 },
    ],
  },
  {
    id: "JBB-10301",
    date: "2026-03-14",
    total: 189,
    status: "shipped",
    items: [{ name: "Velocity Track Set", qty: 1 }],
  },
];

/** Slots 97–102 — Instagram strip */
export const INSTAGRAM_GRID = [
  siteImage(97, 600),
  siteImage(98, 600),
  siteImage(99, 600),
  siteImage(100, 600),
  siteImage(101, 600),
  siteImage(102, 600),
];
