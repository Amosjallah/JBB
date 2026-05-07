/**
 * Pexels photo IDs for catalog slots 0–80 (products p1 → p40).
 * Order matches `products.ts`: p1 has three images; p2–p40 have two each.
 * Every ID is chosen for subject match (blazer, tee, bag, etc.) and must return
 * HTTP 200 for `images.pexels.com/.../pexels-photo-{id}.jpeg` (see `image-assets.ts`).
 */
export const PRODUCT_CATALOG_PEXELS_IDS = [
  /* p1 Obsidian Structured Blazer */
  5092526, 4098169, 3789100,
  /* p2 Sand Linen Overshirt */
  5632395, 3769021,
  /* p3 Midnight Stripe Tee */
  20519321, 8928738,
  /* p4 Chrome City Hoodie */
  6175706, 5840463,
  /* p5 Raw Indigo Slim Jeans */
  8319509, 13829124,
  /* p6 Monolith Low Sneakers */
  914929, 18368111,
  /* p7 Noir Kimono Jacket */
  3782199, 6311710,
  /* p8 Aurora Silk Midi Dress */
  7671168, 6620827,
  /* p9 Ivory Sculpted Top */
  6620834, 6990498,
  /* p10 Graphite High-Rise Jeans */
  8638592, 8813940,
  /* p11 Ember Coord Set */
  6870491, 2883049,
  /* p12 Shadow Box Jacket */
  6620842, 6620855,
  /* p13 Luxe Bar Chain Necklace */
  6436580, 6311579,
  /* p14 Urban Twill Cargo */
  6564654, 9968317,
  /* p15 Editorial Wide-Leg Trousers */
  6626912, 6626920,
  /* p16 Pulse Tech Shell */
  6626934, 6588899,
  /* p17 Studio Rib Knit */
  6588912, 6588923,
  /* p18 Gold Line Polo */
  6588934, 6588945,
  /* p19 Terrazzo Print Scarf */
  6588956, 6588967,
  /* p20 Velocity Track Set */
  6588978, 6311748,
  /* p21 Merino Crew — Obsidian */
  6311752, 6112289,
  /* p22 Signal Leather Boot */
  6311777, 6220919,
  /* p23 Equator Linen Short */
  6112295, 6112301,
  /* p24 Apex Varsity Jacket */
  7658399, 7658412,
  /* p25 Archive Minimal Backpack */
  7658423, 7658434,
  /* p26 Solstice Slip Dress */
  7658489, 7658599,
  /* p27 Pleat Motion Skirt */
  7658467, 7658478,
  /* p28 Neo Crop Hoodie */
  6311599, 9775388,
  /* p29 Sculpt Leather Tote */
  6311647, 7658522,
  /* p30 Linea Strappy Sandal */
  1192671, 7658544,
  /* p31 Second Skin Bodysuit */
  7658555, 7658566,
  /* p32 Prism Statement Earrings */
  7658577, 7658588,
  /* p33 Signal Graphic Hoodie */
  702350, 2058662,
  /* p34 Rift Cargo Short */
  1346187, 1758144,
  /* p35 Crossbody Orbit Bag */
  1043471, 1927259,
  /* p36 Linen Double-Breasted Blazer */
  4065879, 6626904,
  /* p37 Studio Wide-Shoulder Tee */
  1124468, 2014422,
  /* p38 Forge Wool Overcoat */
  1040945, 1183266,
  /* p39 Wave Knit Matching Set */
  2983464, 1646727,
  /* p40 Chrome Runner Sneaker */
  375880, 1043474,
] as const;

const _ids = [...PRODUCT_CATALOG_PEXELS_IDS];
if (_ids.length !== 81) {
  throw new Error(`product-catalog-pexels-ids: expected 81 IDs, got ${_ids.length}`);
}
if (new Set(_ids).size !== 81) {
  throw new Error("product-catalog-pexels-ids: duplicate Pexels ID");
}
