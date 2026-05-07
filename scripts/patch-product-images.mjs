import fs from "fs";

const path = "src/lib/products.ts";
let s = fs.readFileSync(path, "utf8");

let slot = 0;
s = s.replace(/images: \[[^\]]+\]/g, (m) => {
  const n = (m.match(/px\(/g) || []).length;
  const parts = [];
  for (let i = 0; i < n; i++) {
    parts.push(`siteImage(${slot++})`);
  }
  return `images: [${parts.join(", ")}]`;
});

const importBlock =
  /import type \{ Product, Review \} from "\.\/types";\r?\nimport \{ pexels \} from "\.\/image-assets";\r?\n\r?\n\/\* Image keys:[\s\S]*?const px = \(id: number, w = 1200\) => pexels\(id, w\);\r?\n\r?\n/;

s = s.replace(
  importBlock,
  `import type { Product, Review } from "./types";\nimport { siteImage } from "./site-images";\n\n`,
);

fs.writeFileSync(path, s);
console.log("Product image slots used:", slot);
