export type Gender = "men" | "women" | "unisex";

export type ProductColor = {
  name: string;
  hex: string;
};

export type Review = {
  id: string;
  author: string;
  rating: number;
  title: string;
  body: string;
  date: string;
  verified: boolean;
};

export type Product = {
  id: string;
  slug: string;
  name: string;
  shortDescription: string;
  description: string;
  price: number;
  compareAtPrice?: number;
  images: string[];
  category: string;
  collection: string;
  gender: Gender;
  tags: string[];
  sizes: string[];
  colors: ProductColor[];
  rating: number;
  reviewCount: number;
  isLimited?: boolean;
  isNew?: boolean;
  stockLevel: "in_stock" | "low_stock" | "sold_out";
};

export type CartLine = {
  productId: string;
  slug: string;
  name: string;
  image: string;
  price: number;
  size: string;
  color: string;
  quantity: number;
};

export type Order = {
  id: string;
  date: string;
  total: number;
  status: "processing" | "shipped" | "delivered";
  items: { name: string; qty: number }[];
};

export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  image: string;
  date: string;
  readTime: string;
};
