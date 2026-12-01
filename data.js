// Sample data for the ProfitLoop demo. Fictional shop, illustrative numbers only.
// Fee assumptions are simplified for the demo and are not any marketplace's official rate card.

const SHOP = {
  name: "Toko Sekar Batik",
  channel: "Shopee + TikTok Shop",
  period: "November 2026",
  feePct: 0.12,          // admin + service fees, simplified
  processFee: 1250,      // per order
  returnLoss: 25000      // shipping back + damaged packaging, per returned unit
};

const PRODUCTS = [
  { sku: "SK-01", name: "Kemeja Batik Pria Lengan Panjang", price: 189000, units: 420, hpp: 98000, ads: 12000, ship: 5000, returnRate: 0.06 },
  { sku: "SK-02", name: "Blouse Batik Wanita Modern",       price: 149000, units: 360, hpp: 76000, ads: 10000, ship: 5000, returnRate: 0.09 },
  { sku: "SK-03", name: "Daster Rayon Motif Parang",        price: 59000,  units: 910, hpp: 38000, ads: 6000,  ship: 4000, returnRate: 0.12 },
  { sku: "SK-04", name: "Kain Batik Tulis Premium",         price: 425000, units: 64,  hpp: 230000, ads: 25000, ship: 0,   returnRate: 0.02 },
  { sku: "SK-05", name: "Outer Batik Kimono",               price: 129000, units: 280, hpp: 64000, ads: 11000, ship: 5000, returnRate: 0.07 },
  { sku: "SK-06", name: "Masker Batik 3 Lapis (isi 3)",     price: 25000,  units: 1200, hpp: 9000,  ads: 2000,  ship: 3000, returnRate: 0.01 },
  { sku: "SK-07", name: "Celana Kulot Linen",               price: 99000,  units: 330, hpp: 52000, ads: 24000, ship: 6000, returnRate: 0.18 },
  { sku: "SK-08", name: "Kemeja Anak Batik",                price: 89000,  units: 240, hpp: 41000, ads: 8000,  ship: 4000, returnRate: 0.05 },
  { sku: "SK-09", name: "Hijab Voal Motif Batik",           price: 39000,  units: 780, hpp: 21000, ads: 5000,  ship: 4000, returnRate: 0.05 },
  { sku: "SK-10", name: "Tas Tote Batik Kanvas",            price: 79000,  units: 150, hpp: 36000, ads: 9000,  ship: 4000, returnRate: 0.03 }
];

// Customer voice: grouped complaints from reviews, return reasons and buyer chats.
// monthlyCost = estimated profit lost per month; recovery = share of that loss a fix is expected to win back.
const ISSUES = [
  { id: "I1", sku: "SK-07", title: "Ukuran tidak sesuai size chart",        source: "Retur + ulasan", mentions: 41, monthlyCost: 1480000, fixCost: 150000, hours: 2, recovery: 0.6,
    fix: "Perbarui size chart dengan ukuran lingkar pinggang & panjang dalam cm, tambah foto model dengan tinggi badan." },
  { id: "I2", sku: "SK-03", title: "Warna luntur setelah dicuci",           source: "Ulasan 1–2 bintang", mentions: 29, monthlyCost: 1150000, fixCost: 400000, hours: 3, recovery: 0.5,
    fix: "Ganti batch pewarna dengan supplier, tambahkan petunjuk cuci di kemasan." },
  { id: "I3", sku: "SK-07", title: "Iklan boros, konversi rendah",          source: "Data iklan", mentions: 0, monthlyCost: 2100000, fixCost: 0, hours: 1, recovery: 0.7,
    fix: "Jeda iklan untuk SKU ini, alihkan budget ke SK-01 yang marginnya sehat." },
  { id: "I4", sku: "SK-02", title: "Bahan terasa tipis/menerawang",          source: "Chat pembeli", mentions: 18, monthlyCost: 640000, fixCost: 600000, hours: 4, recovery: 0.4,
    fix: "Tulis gramasi kain di deskripsi, pertimbangkan furing untuk batch berikutnya." },
  { id: "I5", sku: "SK-03", title: "Harga di bawah biaya setelah potongan",  source: "Kalkulasi profit", mentions: 0, monthlyCost: 900000, fixCost: 0, hours: 0.5, recovery: 0.8,
    fix: "Naikkan harga Rp4.000 dan buat bundling 2 pcs agar ongkos per order lebih efisien." },
  { id: "I6", sku: "SK-05", title: "Pengiriman lama, paket penyok",         source: "Ulasan + chat", mentions: 12, monthlyCost: 380000, fixCost: 120000, hours: 2, recovery: 0.5,
    fix: "Ganti kemasan ke box tipis, pilih kurir reguler dengan rating lebih baik." },
  { id: "I7", sku: "SK-09", title: "Motif berbeda dari foto",               source: "Retur", mentions: 9, monthlyCost: 260000, fixCost: 80000, hours: 1.5, recovery: 0.6,
    fix: "Foto ulang produk dengan cahaya alami, tulis bahwa motif dapat sedikit berbeda." }
];

// Weekly split of the month's totals: revenue keeps rising while profit slides.
const WEEK_SHARES = [
  { label: "Mg 1", revenue: 0.22, profit: 0.30 },
  { label: "Mg 2", revenue: 0.24, profit: 0.27 },
  { label: "Mg 3", revenue: 0.26, profit: 0.23 },
  { label: "Mg 4", revenue: 0.28, profit: 0.20 }
];
