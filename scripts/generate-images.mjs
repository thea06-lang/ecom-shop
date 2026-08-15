// Generates premium, minimal phone-mockup SVG "product photos" for the local
// mock catalog so the shop is fully self-contained (no external image hosts).
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const OUT_DIR = join(__dirname, "..", "public", "products");
mkdirSync(OUT_DIR, { recursive: true });

const BRAND_COLORS = {
  Apple: "#1d1d1f",
  Samsung: "#1428a0",
  Google: "#4285f4",
  Xiaomi: "#ff6900",
  OnePlus: "#eb0028",
  Nothing: "#e5352b",
};

// slug -> { brand, colors: [colorName,...], count }
const PRODUCTS = [
  { slug: "iphone-17-pro-max", brand: "Apple", colors: ["Titanium Black", "Titanium White", "Titanium Blue", "Titanium Orange"], count: 4 },
  { slug: "iphone-17-pro", brand: "Apple", colors: ["Black Titanium", "Natural Titanium", "Desert Titanium"], count: 4 },
  { slug: "iphone-17", brand: "Apple", colors: ["Black", "White", "Blue", "Pink", "Green"], count: 4 },
  { slug: "iphone-17e", brand: "Apple", colors: ["Black", "White"], count: 3 },
  { slug: "galaxy-s26-ultra", brand: "Samsung", colors: ["Titanium Gray", "Titanium Black", "Titanium Violet"], count: 4 },
  { slug: "galaxy-s26-plus", brand: "Samsung", colors: ["Phantom Black", "Cream", "Lavender"], count: 3 },
  { slug: "galaxy-s26", brand: "Samsung", colors: ["Phantom Black", "White", "Blue"], count: 3 },
  { slug: "galaxy-a56", brand: "Samsung", colors: ["Awesome Black", "Awesome White", "Awesome Lilac"], count: 3 },
  { slug: "pixel-11-pro-xl", brand: "Google", colors: ["Obsidian", "Porcelain", "Bay"], count: 4 },
  { slug: "pixel-11-pro", brand: "Google", colors: ["Obsidian", "Porcelain", "Wintergreen"], count: 3 },
  { slug: "pixel-11", brand: "Google", colors: ["Obsidian", "Snow", "Sky"], count: 3 },
  { slug: "pixel-11a", brand: "Google", colors: ["Charcoal", "Iris", "Porcelain"], count: 3 },
  { slug: "xiaomi-16-ultra", brand: "Xiaomi", colors: ["Black", "Silver Chrome"], count: 4 },
  { slug: "xiaomi-16-pro", brand: "Xiaomi", colors: ["Black", "Blue", "White"], count: 3 },
  { slug: "xiaomi-16", brand: "Xiaomi", colors: ["Black", "Green", "Purple"], count: 3 },
  { slug: "redmi-note-15-pro", brand: "Xiaomi", colors: ["Midnight Black", "Ocean Blue", "Forest Green"], count: 3 },
  { slug: "oneplus-13-pro", brand: "OnePlus", colors: ["Black Steel", "Emerald Green"], count: 4 },
  { slug: "oneplus-13", brand: "OnePlus", colors: ["Midnight Ocean", "Arctic Dawn"], count: 3 },
  { slug: "oneplus-13r", brand: "OnePlus", colors: ["Nebula Noir", "Astral Trail"], count: 3 },
  { slug: "oneplus-nord-5", brand: "OnePlus", colors: ["Marble Sky", "Phantom Grey"], count: 3 },
  { slug: "nothing-phone-3", brand: "Nothing", colors: ["White", "Black"], count: 4 },
  { slug: "nothing-phone-3a-pro", brand: "Nothing", colors: ["White", "Black", "Blue"], count: 3 },
  { slug: "nothing-phone-3a", brand: "Nothing", colors: ["White", "Black"], count: 3 },
  { slug: "nothing-phone-2a-plus", brand: "Nothing", colors: ["White", "Black", "Milk"], count: 3 },
];

function colorNameToHex(name, fallback) {
  const n = name.toLowerCase();
  if (n.includes("white") || n.includes("porcelain") || n.includes("snow") || n.includes("cream") || n.includes("milk") || n.includes("arctic"))
    return "#f2f1ee";
  if (n.includes("black") || n.includes("obsidian") || n.includes("midnight") || n.includes("charcoal") || n.includes("nebula") || n.includes("noir"))
    return "#1b1c1e";
  if (n.includes("blue") || n.includes("bay") || n.includes("sky") || n.includes("ocean"))
    return "#43597a";
  if (n.includes("green") || n.includes("wintergreen") || n.includes("emerald") || n.includes("forest"))
    return "#3e5f4c";
  if (n.includes("orange") || n.includes("desert"))
    return "#c1794a";
  if (n.includes("pink") || n.includes("iris") || n.includes("lilac") || n.includes("lavender") || n.includes("violet"))
    return "#a586c4";
  if (n.includes("purple") || n.includes("astral"))
    return "#6f5a96";
  if (n.includes("silver") || n.includes("chrome") || n.includes("gray") || n.includes("grey") || n.includes("steel"))
    return "#9a9a9d";
  return fallback;
}

function esc(s) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
}

// ---- SVG builders -------------------------------------------------------

function backdrop(accent, seed) {
  return `
    <defs>
      <radialGradient id="bg${seed}" cx="50%" cy="38%" r="75%">
        <stop offset="0%" stop-color="#ffffff"/>
        <stop offset="55%" stop-color="#f6f6f7"/>
        <stop offset="100%" stop-color="#ececee"/>
      </radialGradient>
      <radialGradient id="glow${seed}" cx="50%" cy="34%" r="45%">
        <stop offset="0%" stop-color="${accent}" stop-opacity="0.16"/>
        <stop offset="100%" stop-color="${accent}" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <rect width="800" height="1000" fill="url(#bg${seed})"/>
    <ellipse cx="400" cy="360" rx="360" ry="360" fill="url(#glow${seed})"/>
    <ellipse cx="400" cy="895" rx="220" ry="26" fill="#000000" opacity="0.06"/>
  `;
}

function phoneFront(seed, phoneColor, accent, label) {
  const isLight = phoneColor === "#f2f1ee";
  const screenTop = isLight ? "#e9e9ec" : "#0d0e10";
  const screenBottom = isLight ? "#dcdce0" : "#19191d";
  return `
    <defs>
      <linearGradient id="body${seed}" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${phoneColor}"/>
        <stop offset="100%" stop-color="${phoneColor}" stop-opacity="0.88"/>
      </linearGradient>
      <linearGradient id="screen${seed}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="${screenTop}"/>
        <stop offset="100%" stop-color="${screenBottom}"/>
      </linearGradient>
      <linearGradient id="sheen${seed}" x1="0" y1="0" x2="1" y2="1">
        <stop offset="30%" stop-color="#ffffff" stop-opacity="0"/>
        <stop offset="48%" stop-color="#ffffff" stop-opacity="0.10"/>
        <stop offset="60%" stop-color="#ffffff" stop-opacity="0"/>
      </linearGradient>
    </defs>
    <rect x="255" y="140" width="290" height="620" rx="58" fill="url(#body${seed})" stroke="#000000" stroke-opacity="0.08"/>
    <rect x="269" y="154" width="262" height="592" rx="46" fill="url(#screen${seed})"/>
    <rect x="269" y="154" width="262" height="592" rx="46" fill="url(#sheen${seed})"/>
    <circle cx="400" cy="186" r="6" fill="#000" opacity="0.5"/>
    <rect x="384" y="746" width="32" height="4" rx="2" fill="${isLight ? "#00000030" : "#ffffff40"}"/>
    <rect x="547" y="230" width="4" height="60" rx="2" fill="${phoneColor}" opacity="0.9"/>
    <rect x="547" y="310" width="4" height="90" rx="2" fill="${phoneColor}" opacity="0.9"/>
    <text x="400" y="960" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-size="20" letter-spacing="2" fill="${accent}" opacity="0.55">${esc(label)}</text>
  `;
}

function phoneBack(seed, phoneColor, accent, label) {
  return `
    <defs>
      <linearGradient id="bbody${seed}" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${phoneColor}"/>
        <stop offset="100%" stop-color="${phoneColor}" stop-opacity="0.85"/>
      </linearGradient>
      <radialGradient id="lens${seed}" cx="35%" cy="30%" r="75%">
        <stop offset="0%" stop-color="#5b5b60"/>
        <stop offset="100%" stop-color="#0a0a0b"/>
      </radialGradient>
    </defs>
    <rect x="255" y="140" width="290" height="620" rx="58" fill="url(#bbody${seed})" stroke="#000000" stroke-opacity="0.08"/>
    <rect x="288" y="176" width="150" height="150" rx="34" fill="#000000" opacity="0.16"/>
    <circle cx="333" cy="221" r="30" fill="url(#lens${seed})"/>
    <circle cx="333" cy="221" r="30" fill="none" stroke="${accent}" stroke-opacity="0.35" stroke-width="2"/>
    <circle cx="393" cy="221" r="24" fill="url(#lens${seed})"/>
    <circle cx="333" cy="281" r="24" fill="url(#lens${seed})"/>
    <circle cx="393" cy="281" r="16" fill="#e9e9ea" opacity="0.85"/>
    <text x="400" y="700" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-size="18" letter-spacing="3" fill="${accent === "#1d1d1f" ? "#c9c9cc" : "#ffffff"}" opacity="0.5">${esc(label.toUpperCase())}</text>
  `;
}

function phoneAngled(seed, phoneColor, accent, label) {
  return `
    <g transform="translate(400,450) rotate(-8) translate(-400,-450)">
      ${phoneFront(seed, phoneColor, accent, label)}
    </g>
  `;
}

function cameraDetail(seed, phoneColor, accent, label) {
  return `
    <defs>
      <radialGradient id="dlens${seed}" cx="35%" cy="30%" r="75%">
        <stop offset="0%" stop-color="#6b6b70"/>
        <stop offset="100%" stop-color="#08080a"/>
      </radialGradient>
      <linearGradient id="dbody${seed}" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${phoneColor}"/>
        <stop offset="100%" stop-color="${phoneColor}" stop-opacity="0.85"/>
      </linearGradient>
    </defs>
    <rect x="120" y="220" width="560" height="560" rx="90" fill="url(#dbody${seed})"/>
    <rect x="190" y="290" width="320" height="320" rx="70" fill="#000000" opacity="0.18"/>
    <circle cx="300" cy="400" r="78" fill="url(#dlens${seed})"/>
    <circle cx="300" cy="400" r="78" fill="none" stroke="${accent}" stroke-opacity="0.45" stroke-width="4"/>
    <circle cx="300" cy="400" r="30" fill="#101013"/>
    <circle cx="460" cy="400" r="58" fill="url(#dlens${seed})"/>
    <circle cx="300" cy="540" r="58" fill="url(#dlens${seed})"/>
    <circle cx="460" cy="540" r="40" fill="#e9e9ea" opacity="0.9"/>
    <text x="400" y="850" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-size="22" letter-spacing="2" fill="${accent}" opacity="0.6">${esc(label)}</text>
  `;
}

function wrap(inner) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 1000" width="800" height="1000">${inner}</svg>`;
}

let written = 0;
for (const p of PRODUCTS) {
  const accent = BRAND_COLORS[p.brand];
  const primaryColor = colorNameToHex(p.colors[0], accent);
  const secondaryColor = colorNameToHex(p.colors[1] ?? p.colors[0], accent);
  const seedBase = p.slug.replace(/[^a-z0-9]/g, "");

  const variants = [
    (seed) => phoneFront(seed, primaryColor, accent, p.brand),
    (seed) => phoneAngled(seed, primaryColor, accent, p.brand),
    (seed) => phoneBack(seed, primaryColor, accent, p.brand),
    (seed) => cameraDetail(seed, secondaryColor, accent, p.brand),
  ];

  for (let i = 0; i < p.count; i++) {
    const seed = `${seedBase}${i}`;
    const svg = wrap(backdrop(accent, seed) + variants[i](seed));
    writeFileSync(join(OUT_DIR, `${p.slug}-${i + 1}.svg`), svg, "utf8");
    written++;
  }

  // Extra hero variant for the homepage flagship.
  if (p.slug === "iphone-17-pro-max") {
    const seed = `${seedBase}hero`;
    const svg = wrap(backdrop(accent, seed) + phoneAngled(seed, primaryColor, accent, p.brand));
    writeFileSync(join(OUT_DIR, `${p.slug}-hero.svg`), svg, "utf8");
    written++;
  }
}

console.log(`Generated ${written} product images in ${OUT_DIR}`);
