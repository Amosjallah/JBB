import { pexels } from "./image-assets";
import { PRODUCT_CATALOG_PEXELS_IDS } from "./product-catalog-pexels-ids";

function us(path: string, w: number) {
  return `https://images.unsplash.com/${path}?auto=format&fit=crop&w=${w}&q=80`;
}

type Slot = (w: number) => string;
const P = (id: number): Slot => (w) => pexels(id, w);
const U = (path: string): Slot => (w) => us(path, w);

/**
 * One distinct asset per index site-wide (catalog + marketing).
 * Slots 0–80: product imagery in order (p1 → p40).
 * Slots 81–102: about, heroes, trending, blog×4, lookbook×6, instagram×6.
 */
export const SITE_IMAGE_SLOTS: readonly Slot[] = [
  /* Products p1–p40 — 81 slots (IDs curated per garment type; see product-catalog-pexels-ids.ts) */
  ...PRODUCT_CATALOG_PEXELS_IDS.map((id) => P(id)),

  /* Marketing — distinct Unsplash paths only */
  U("photo-1521572163474-6864f9cf17ab"),
  U("photo-1515886657613-9f3515b0a78e"),
  U("photo-1509631179647-0177331693ae"),
  U("photo-1469334031218-e382a71b716b"),
  U("photo-1490481651871-ab68de25d43d"),
  U("photo-1523381210438-271e8be1f52b"),
  U("photo-1539109136881-3be0616acf4b"),
  U("photo-1552374196-c4e7ffc6e126"),
  U("photo-1445205170230-053b83016050"),
  U("photo-1506905925346-21bda4d32df4"),
  U("photo-1434382189672-62a0234ae4e0"),
  U("photo-1496747611176-843222e1e57c"),
  U("photo-1581044770550-7282e21d29c4"),
  U("photo-1542272604-787c3835535d"),
  U("photo-1483987568351-2f9f2f13e2e6"),
  U("photo-1618354691373-d851c51fe9df"),
  U("photo-1556821840-3a63f95609a7"),
  U("photo-1578681994509-bc51cc135ce5"),
  U("photo-1473966968600-fa801b869a1a"),
  U("photo-1541099649105-f69ad21f3246"),
  U("photo-1595777457583-95f059d581b8"),
  U("photo-1617137984099-78e39401ae47"),
];

function assertUniqueSlots() {
  const urls = SITE_IMAGE_SLOTS.map((fn) => fn(1200));
  const set = new Set(urls);
  if (set.size !== urls.length) {
    const dup = urls.filter((u, i) => urls.indexOf(u) !== i);
    throw new Error(`site-images: duplicate URLs — ${dup[0]}`);
  }
}

assertUniqueSlots();

export function siteImage(slot: number, width = 1200): string {
  const fn = SITE_IMAGE_SLOTS[slot];
  if (fn === undefined) throw new Error(`siteImage: invalid slot ${slot}`);
  return fn(width);
}

export const SITE_IMAGE_SLOT_COUNT = SITE_IMAGE_SLOTS.length;
