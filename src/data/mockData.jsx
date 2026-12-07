// Deterministic pseudo-random helper so dummy data stays consistent across reloads
function createSeededRandom(seed = 42) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

const rand = createSeededRandom(2026);
const randInt = (min, max) => Math.floor(rand() * (max - min + 1)) + min;

const CATEGORY_CONFIG = {
  Electronics: {
    prefix: "ELC",
    adjectives: ["Studio", "Pro", "Core", "Aero", "Pulse", "Nova", "Ultra", "Acoustic", "Sonic", "Pure"],
    nouns: [
      "ANC Wireless Headphones",
      "USB-C GaN Charger 100W",
      "4K Webcam Pro",
      "Portable SSD 2TB",
      "Bluetooth Studio Monitor",
      "MagSafe Wireless Stand",
      "Smart Desk Lamp",
      "Thunderbolt 4 Dock",
      "Noise-Isolating Earbuds",
      "E-Ink Digital Notepad",
    ],
    images: [
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1587826080692-f439cd0b70da?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1615526675159-e248c3021d3f?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1625842268584-8f3296236761?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=800&q=80",
    ],
    priceRange: [39, 349],
    specsPool: [
      ["USB-C PD 3.1", "Anodized Aluminum", "2-Year Warranty"],
      ["Bluetooth 5.4", "40-Hour Battery", "Low-Latency Mode"],
      ["4K 60fps HDR", "Dual Omni Mics", "Privacy Shutter"],
      ["40Gbps Bandwidth", "CNC Space-Gray Chassis", "96W Pass-Through"],
      ["IPX5 Rated", "Qi2 Magnetic Charging", "Braided Kevlar Cable"],
    ],
  },
  Accessories: {
    prefix: "ACC",
    adjectives: ["Chrono", "Nomad", "Vanguard", "Apex", "Stealth", "Everyday", "Modular", "Carbon", "Slate", "Minimal"],
    nouns: [
      "Minimalist Watch",
      "Full-Grain Leather Wallet",
      "Tech Organizer Pouch",
      "MagSafe Card Holder",
      "Ballistic Nylon Sling",
      "Titanium Key Organizer",
      "Braided Kevlar Cable",
      "Laptop Sleeve 14-inch",
      "Polarized Acetate Sunglasses",
      "Insulated Steel Flask",
    ],
    images: [
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1547949003-9792a18a2601?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1622434641406-a158123450f9?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=800&q=80",
    ],
    priceRange: [24, 210],
    specsPool: [
      ["316L Stainless Steel", "Sapphire Crystal", "5ATM Water Resistant"],
      ["Vegetable-Tanned Leather", "RFID Blocking", "Hand-Stitched"],
      ["1680D Cordura Nylon", "YKK AquaGuard Zippers", "Lifetime Guarantee"],
      ["Grade 5 Sandblasted Titanium", "Silent Tension Plate", "Pocket Clip"],
      ["Japanese Mazzucchelli Acetate", "Polarized CR-39 Lenses", "5-Barrel Hinges"],
    ],
  },
  Clothing: {
    prefix: "CLO",
    adjectives: ["Heavyweight", "Merino", "Essential", "Structured", "Relaxed", "Technical", "Organic", "Tailored", "Classic", "All-Weather"],
    nouns: [
      "Supima Cotton Tee",
      "French Terry Hoodie",
      "Merino Crewneck Sweater",
      "Stretch Chino Trousers",
      "Water-Repellent Overshirt",
      "Ribbed Beanie",
      "Everyday Oxford Shirt",
      "Lightweight Bomber Jacket",
      "Cushioned Crew Socks (3-Pack)",
      "Tech Fleece Joggers",
    ],
    images: [
      "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1576871337632-b9aef4c17ab9?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1544022613-e87ca75a784a?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1586350977771-b3b0abd50c82?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=800&q=80",
    ],
    priceRange: [28, 185],
    specsPool: [
      ["100% Organic Supima Cotton", "280 GSM Heavyweight", "Pre-Shrunk"],
      ["Australian Merino Wool", "Temperature Regulating", "Odor Resistant"],
      ["4-Way Stretch Twill", "DWR Water Repellent", "Machine Washable"],
      ["460 GSM Loopwheel Terry", "Flatlock Seams", "Structured Hood"],
      ["20,000mm Waterproof Shell", "Taped Storm Seams", "Two-Way YKK Zipper"],
    ],
  },
  "Office Supplies": {
    prefix: "OFF",
    adjectives: ["Architect", "Studio", "Ergo", "Walnut", "Anodized", "Precision", "Grid", "Desk", "Pro", "Monolith"],
    nouns: [
      "Mechanical Keyboard 75%",
      "Wool Felt Desk Mat",
      "Aluminum Laptop Riser",
      "Machined Brass Pen",
      "Modular Desk Tray",
      "Ergonomic Wireless Mouse",
      "Monitor Light Bar",
      "Magnetic Cable Organizer",
      "Hardcover Dot Grid Journal",
      "Steel Bookends (Pair)",
    ],
    images: [
      "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1585336261022-680e295ce3fe?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1593062096033-9a26b09da705?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1534073828943-f801091bb18c?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1517842645767-c639042777db?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1531346878377-a5be20888e57?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&w=800&q=80",
    ],
    priceRange: [18, 220],
    specsPool: [
      ["CNC 6063 Aluminum", "Hot-Swappable Switches", "USB-C & Bluetooth"],
      ["3mm Merino Wool Felt", "Non-Slip Natural Cork Base", "90cm x 40cm"],
      ["Solid Brass Construction", "Schmidt Refill Included", "Balanced Weight"],
      ["American Black Walnut", "Powder-Coated Steel Legs", "Keyboard Bay"],
      ["120 GSM Fountain Paper", "Smyth-Sewn 180° Layflat", "192 Numbered Pages"],
    ],
  },
  "Books & Media": {
    prefix: "BOK",
    adjectives: ["Design", "Systems", "Modern", "Visual", "Minimal", "Applied", "Creative", "Essential", "Archive", "Foundations"],
    nouns: [
      "Grid Systems in Graphic Design",
      "The Pragmatic Software Engineer",
      "Dieter Rams: Ten Principles",
      "Architecture of Minimalism",
      "Typography & Layout Manual",
      "Product Design Field Guide",
      "Distributed Systems Handbook",
      "Analog Photography Monograph",
      "Industrial Form & Function",
      "Clean Code & Craftsmanship",
    ],
    images: [
      "https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1589998059171-988d887df646?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1519682337058-a94d519337bc?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&w=800&q=80",
    ],
    priceRange: [22, 85],
    specsPool: [
      ["Hardcover Clothbound", "320 Pages · Archival Matte Paper", "English Edition"],
      ["Smyth-Sewn Binding", "Full-Color Plates", "2nd Revised Edition"],
      ["Softcover Trade Edition", "248 Pages", "Includes Digital Companion"],
      ["Linen Slipcase Edition", "300 Archival Plates", "Bilingual EN/DE"],
      ["Swiss-Bound Open Spine", "Acid-Free Uncoated Stock", "Fold-Out Index"],
    ],
  },
};

// ─── 1. GENERATE 500 PRODUCTS (100 PER CATEGORY) ─────────────────────────────
export const PRODUCTS = (() => {
  const list = [];
  let globalId = 1;

  Object.entries(CATEGORY_CONFIG).forEach(([category, cfg]) => {
    for (let i = 1; i <= 100; i++) {
      const nounIndex = (i - 1) % cfg.nouns.length;
      const batchIndex = Math.floor((i - 1) / 10);
      const adj = cfg.adjectives[(nounIndex + batchIndex) % cfg.adjectives.length];
      const noun = cfg.nouns[nounIndex];
      const variant = i > 10 ? ` Mk.${Math.ceil(i / 10)}` : "";
      const title = `${adj} ${noun}${variant}`;
      const sku = `${cfg.prefix}-${String(1000 + i)}`;
      const price = Number((randInt(cfg.priceRange[0], cfg.priceRange[1]) + 0.0).toFixed(2));
      const stock = i % 17 === 0 ? 0 : i % 9 === 0 ? randInt(1, 5) : randInt(12, 120);
      const rating = Number((4.3 + rand() * 0.7).toFixed(1));
      const reviewsCount = randInt(14, 340);
      const imageIndex = (nounIndex + batchIndex) % cfg.images.length;

      list.push({
        id: `prod-${globalId++}`,
        sku,
        title,
        category,
        price,
        stock,
        rating,
        reviewsCount,
        image: cfg.images[imageIndex],
        specs: cfg.specsPool[(i + batchIndex) % cfg.specsPool.length],
        description: `Engineered for reliable daily use. The ${title} combines durable materials with clean functional design, backed by our 2-year US warranty and 30-day return policy.`,
        featured: i <= 3,
      });
    }
  });

  return list;
})();

// ─── 2. GENERATE 120 US CUSTOMERS ────────────────────────────────────────────
const FIRST_NAMES = ["Liam", "Emma", "Noah", "Olivia", "Ethan", "Ava", "Lucas", "Sophia", "Mason", "Mia", "Logan", "Harper", "James", "Evelyn", "Benjamin", "Abigail", "Jacob", "Emily", "Michael", "Ella"];
const LAST_NAMES = ["Smith", "Johnson", "Williams", "Brown", "Jones", "Garcia", "Miller", "Davis", "Rodriguez", "Martinez", "Hernandez", "Lopez", "Gonzalez", "Wilson", "Anderson", "Thomas", "Taylor", "Moore", "Jackson", "Martin"];
const US_CITIES = [
  { city: "Austin", state: "TX", zip: "78701" },
  { city: "Seattle", state: "WA", zip: "98101" },
  { city: "New York", state: "NY", zip: "10001" },
  { city: "San Francisco", state: "CA", zip: "94105" },
  { city: "Chicago", state: "IL", zip: "60601" },
  { city: "Denver", state: "CO", zip: "80202" },
  { city: "Boston", state: "MA", zip: "02108" },
  { city: "Miami", state: "FL", zip: "33101" },
];

export const CUSTOMERS = Array.from({ length: 120 }, (_, idx) => {
  const first = FIRST_NAMES[idx % FIRST_NAMES.length];
  const last = LAST_NAMES[(idx * 3) % LAST_NAMES.length];
  const loc = US_CITIES[idx % US_CITIES.length];
  return {
    id: `cust-${idx + 1}`,
    name: `${first} ${last}`,
    email: `${first.toLowerCase()}.${last.toLowerCase()}${idx + 1}@example.com`,
    phone: `+1 (${randInt(201, 989)}) ${randInt(200, 999)}-${randInt(1000, 9999)}`,
    address: `${randInt(110, 980)} Market St, ${loc.city}, ${loc.state} ${loc.zip}`,
    joinedDate: `2026-0${randInt(1, 9)}-${String(randInt(1, 28)).padStart(2, "0")}`,
  };
});

// ─── 3. GENERATE 150 ORDERS (WITH TRACKING & RETURN STATUSES) ─────────────────
const ORDER_STATUSES = ["Delivered", "Shipped", "Processing", "Return Requested", "Returned"];
const RETURN_REASONS = [
  "Ordered wrong size/variant",
  "Item arrived later than expected",
  "Changed mind / no longer needed",
  "Defective or damaged packaging",
];

export const INITIAL_ORDERS = Array.from({ length: 150 }, (_, idx) => {
  const customer = CUSTOMERS[idx % CUSTOMERS.length];
  const itemCount = randInt(1, 3);
  const items = [];

  for (let j = 0; j < itemCount; j++) {
    const prod = PRODUCTS[(idx * 7 + j * 13) % PRODUCTS.length];
    const qty = randInt(1, 2);
    items.push({
      productId: prod.id,
      sku: prod.sku,
      title: prod.title,
      price: prod.price,
      quantity: qty,
      image: prod.image,
    });
  }

  const total = Number(
    items.reduce((sum, item) => sum + item.price * item.quantity, 0).toFixed(2)
  );
  const status = ORDER_STATUSES[idx % ORDER_STATUSES.length];
  const day = String((idx % 28) + 1).padStart(2, "0");
  const month = String((idx % 11) + 1).padStart(2, "0");

  return {
    id: `ORD-${202600 + idx + 1}`,
    customerId: customer.id,
    customerName: customer.name,
    customerEmail: customer.email,
    shippingAddress: customer.address,
    date: `2026-${month}-${day}`,
    status,
    trackingNumber: status === "Processing" ? null : `1Z999AA10${randInt(1000000, 9999999)}`,
    carrier: "UPS Ground",
    items,
    total,
    returnReason:
      status === "Return Requested" || status === "Returned"
        ? RETURN_REASONS[idx % RETURN_REASONS.length]
        : null,
  };
});