// Sample data for the ProfitLoop demo. Fictional shop, illustrative numbers only (USD).
// Fee assumptions are simplified for the demo and are not any marketplace's official rate card.

const SHOP = {
  name: "Sekar Batik Co.",
  channel: "Shopee + TikTok Shop · Indonesia",
  period: "November 2026",
  feePct: 0.12,       // admin + service fees, simplified
  processFee: 0.08,   // per order
  returnLoss: 1.55    // return shipping + damaged packaging, per returned unit
};

const PRODUCTS = [
  { sku: "SK-01", name: "Men's Batik Long-Sleeve Shirt",   price: 11.90, units: 420,  hpp: 6.20,  ads: 0.75, ship: 0.30, returnRate: 0.06 },
  { sku: "SK-02", name: "Women's Modern Batik Blouse",     price: 9.40,  units: 360,  hpp: 4.80,  ads: 0.60, ship: 0.30, returnRate: 0.09 },
  { sku: "SK-03", name: "Rayon House Dress, Parang Motif", price: 3.70,  units: 910,  hpp: 2.40,  ads: 0.38, ship: 0.25, returnRate: 0.12 },
  { sku: "SK-04", name: "Premium Hand-Drawn Batik Cloth",  price: 26.90, units: 64,   hpp: 14.50, ads: 1.55, ship: 0,    returnRate: 0.02 },
  { sku: "SK-05", name: "Batik Kimono Outer",              price: 8.10,  units: 280,  hpp: 4.00,  ads: 0.70, ship: 0.30, returnRate: 0.07 },
  { sku: "SK-06", name: "Batik Face Mask (3-pack)",        price: 1.60,  units: 1200, hpp: 0.55,  ads: 0.12, ship: 0.18, returnRate: 0.01 },
  { sku: "SK-07", name: "Linen Culottes",                  price: 6.20,  units: 330,  hpp: 3.30,  ads: 1.50, ship: 0.38, returnRate: 0.18 },
  { sku: "SK-08", name: "Kids' Batik Shirt",               price: 5.60,  units: 240,  hpp: 2.60,  ads: 0.50, ship: 0.25, returnRate: 0.05 },
  { sku: "SK-09", name: "Batik Voile Hijab",               price: 2.45,  units: 780,  hpp: 1.30,  ads: 0.32, ship: 0.25, returnRate: 0.05 },
  { sku: "SK-10", name: "Batik Canvas Tote Bag",           price: 4.95,  units: 150,  hpp: 2.25,  ads: 0.55, ship: 0.25, returnRate: 0.03 }
];

// Customer voice: grouped complaints from reviews, return reasons and buyer chats.
// monthlyCost = estimated profit lost per month; recovery = share of that loss a fix is expected to win back.
const ISSUES = [
  { id: "I1", sku: "SK-07", title: "Size doesn't match the size chart", source: "Returns + reviews", mentions: 41, monthlyCost: 92, fixCost: 9, hours: 2, recovery: 0.6,
    fix: "Rewrite the size chart with waist and inseam in cm, and add model photos with height listed." },
  { id: "I2", sku: "SK-03", title: "Color fades after washing", source: "1–2 star reviews", mentions: 29, monthlyCost: 70, fixCost: 25, hours: 3, recovery: 0.5,
    fix: "Switch the dye batch with the supplier and add washing instructions to the packaging." },
  { id: "I3", sku: "SK-07", title: "Ads spend high, conversion low", source: "Ads data", mentions: 0, monthlyCost: 130, fixCost: 0, hours: 1, recovery: 0.7,
    fix: "Pause ads on this SKU and move the budget to SK-01, which has a healthy margin." },
  { id: "I4", sku: "SK-02", title: "Fabric feels thin / see-through", source: "Buyer chats", mentions: 18, monthlyCost: 40, fixCost: 36, hours: 4, recovery: 0.4,
    fix: "State fabric weight in the listing and consider adding a lining in the next batch." },
  { id: "I5", sku: "SK-03", title: "Priced below cost after fees", source: "Profit calculation", mentions: 0, monthlyCost: 55, fixCost: 0, hours: 0.5, recovery: 0.8,
    fix: "Raise the price by $0.25 and offer a 2-pack bundle to spread per-order fees." },
  { id: "I6", sku: "SK-05", title: "Slow delivery, dented packages", source: "Reviews + chats", mentions: 12, monthlyCost: 23, fixCost: 7, hours: 2, recovery: 0.5,
    fix: "Switch to thin rigid boxes and a better-rated standard courier." },
  { id: "I7", sku: "SK-09", title: "Pattern differs from photos", source: "Returns", mentions: 9, monthlyCost: 16, fixCost: 5, hours: 1.5, recovery: 0.6,
    fix: "Reshoot product photos in natural light and note that patterns may vary slightly." }
];

// Weekly split of the month's totals: revenue keeps rising while profit slides.
const WEEK_SHARES = [
  { label: "Wk 1", revenue: 0.22, profit: 0.30 },
  { label: "Wk 2", revenue: 0.24, profit: 0.27 },
  { label: "Wk 3", revenue: 0.26, profit: 0.23 },
  { label: "Wk 4", revenue: 0.28, profit: 0.20 }
];
