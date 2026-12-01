// ProfitLoop demo logic. Everything runs in the browser; no API keys, no backend.

const rp = (n) => (n < 0 ? "−Rp" : "Rp") + Math.abs(Math.round(n)).toLocaleString("id-ID");
const rpShort = (n) => {
  const a = Math.abs(n), s = n < 0 ? "−" : "";
  if (a >= 1e9) return `${s}Rp${(a / 1e9).toFixed(1).replace(".", ",")} M`;
  if (a >= 1e6) return `${s}Rp${(a / 1e6).toFixed(1).replace(".", ",")} jt`;
  if (a >= 1e3) return `${s}Rp${Math.round(a / 1e3)} rb`;
  return `${s}Rp${Math.round(a)}`;
};
const pct = (n) => (n * 100).toFixed(1).replace(".", ",") + "%";

// ---------- Profit engine ----------
function unitEconomics(p) {
  const fees = p.price * SHOP.feePct + SHOP.processFee;
  const returns = p.returnRate * SHOP.returnLoss;
  const netUnit = p.price - p.hpp - fees - p.ads - p.ship - returns;
  return {
    ...p,
    revenue: p.price * p.units,
    fees, returns, netUnit,
    net: netUnit * p.units,
    margin: netUnit / p.price
  };
}
const rows = PRODUCTS.map(unitEconomics);
const totals = rows.reduce((t, r) => ({
  revenue: t.revenue + r.revenue,
  net: t.net + r.net,
  fees: t.fees + r.fees * r.units,
  returns: t.returns + r.returns * r.units
}), { revenue: 0, net: 0, fees: 0, returns: 0 });

const WEEKS = WEEK_SHARES.map((w) => ({ label: w.label, revenue: totals.revenue * w.revenue, profit: totals.net * w.profit }));

function status(r) {
  if (r.netUnit < 0) return { cls: "bad", text: "Losing money" };
  if (r.margin < 0.08) return { cls: "warn", text: "Thin margin" };
  return { cls: "good", text: "Healthy" };
}

// ---------- Constraint-aware optimizer ----------
// Exact search over all subsets (fine for a handful of issues): maximize expected monthly
// profit recovered, subject to the seller's budget and hours this week.
function bestPlan(budget, hours) {
  const items = ISSUES.map((i) => ({ ...i, gain: i.monthlyCost * i.recovery }));
  let best = { gain: 0, picked: [] };
  const n = items.length;
  for (let mask = 0; mask < (1 << n); mask++) {
    let cost = 0, time = 0, gain = 0; const picked = [];
    for (let k = 0; k < n; k++) {
      if (mask & (1 << k)) { cost += items[k].fixCost; time += items[k].hours; gain += items[k].gain; picked.push(items[k]); }
    }
    if (cost <= budget && time <= hours && gain > best.gain) best = { gain, cost, time, picked };
  }
  best.picked.sort((a, b) => b.gain / (b.fixCost + 50000 * b.hours) - a.gain / (a.fixCost + 50000 * a.hours));
  const chosen = new Set(best.picked.map((i) => i.id));
  best.deferred = items.filter((i) => !chosen.has(i.id));
  return best;
}

// ---------- Render ----------
function renderHeader() {
  document.getElementById("shop-name").textContent = SHOP.name;
  document.getElementById("shop-meta").textContent = `${SHOP.channel} · ${SHOP.period}`;
}

function renderKpis() {
  const losers = rows.filter((r) => r.netUnit < 0).length;
  const w = WEEKS, revGrowth = (w[3].revenue - w[0].revenue) / w[0].revenue, profGrowth = (w[3].profit - w[0].profit) / w[0].profit;
  const kpis = [
    { label: "Revenue", value: rpShort(totals.revenue), delta: `+${pct(revGrowth)} week 1 → 4`, dir: "up" },
    { label: "Net profit", value: rpShort(totals.net), delta: `${pct(profGrowth)} week 1 → 4`, dir: "down" },
    { label: "Net margin", value: pct(totals.net / totals.revenue), delta: `${losers} products losing money`, dir: "down" },
    { label: "Fees + returns", value: rpShort(totals.fees + totals.returns), delta: `${pct((totals.fees + totals.returns) / totals.revenue)} of revenue`, dir: "down" }
  ];
  document.getElementById("kpis").innerHTML = kpis.map((k) => `
    <div class="kpi"><div class="label">${k.label}</div><div class="value">${k.value}</div><div class="delta ${k.dir}">${k.delta}</div></div>`).join("");
}

function renderChart() {
  const W = 800, H = 220, pad = 30, max = Math.max(...WEEKS.map((w) => w.revenue));
  const bw = (W - pad * 2) / WEEKS.length;
  let svg = `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none">`;
  WEEKS.forEach((w, i) => {
    const x = pad + i * bw + bw * 0.2, bwid = bw * 0.6;
    const rh = (w.revenue / max) * (H - 60), ph = (w.profit / max) * (H - 60) * 4; // profit scaled x4 for visibility
    svg += `<rect x="${x}" y="${H - 30 - rh}" width="${bwid * 0.48}" height="${rh}" rx="4" fill="#D6D3D1"/>`;
    svg += `<rect x="${x + bwid * 0.52}" y="${H - 30 - ph}" width="${bwid * 0.48}" height="${ph}" rx="4" fill="#E8553A"/>`;
    svg += `<text x="${x + bwid / 2}" y="${H - 10}" text-anchor="middle" font-size="12" fill="#57534E" font-family="Geist, sans-serif">${w.label}</text>`;
    svg += `<text x="${x + bwid * 0.76}" y="${H - 36 - ph}" text-anchor="middle" font-size="11" fill="#B23A22" font-family="Geist Mono, monospace">${rpShort(w.profit)}</text>`;
  });
  svg += `<text x="${W - pad}" y="14" text-anchor="end" font-size="11" fill="#57534E" font-family="Geist, sans-serif">Profit bars scaled ×4 for readability</text></svg>`;
  document.getElementById("chart").innerHTML = svg;
}

function renderTable() {
  const sorted = [...rows].sort((a, b) => a.net - b.net);
  document.querySelector("#product-table tbody").innerHTML = sorted.map((r) => {
    const s = status(r);
    return `<tr>
      <td class="sku">${r.sku}</td><td class="name">${r.name}</td>
      <td class="num">${r.units.toLocaleString("id-ID")}</td>
      <td class="num">${rpShort(r.revenue)}</td>
      <td class="num ${r.netUnit < 0 ? "neg" : ""}">${rp(r.netUnit)}</td>
      <td class="num ${r.net < 0 ? "neg" : ""}">${rpShort(r.net)}</td>
      <td class="num ${r.margin < 0 ? "neg" : ""}">${pct(r.margin)}</td>
      <td><span class="chip ${s.cls}">${s.text}</span></td></tr>`;
  }).join("");
}

function renderIssues() {
  const sorted = [...ISSUES].sort((a, b) => b.monthlyCost - a.monthlyCost);
  document.getElementById("issues").innerHTML = sorted.map((i) => `
    <div class="issue">
      <div class="issue-top"><span class="sku">${i.sku}</span><span class="muted small">${i.source}</span></div>
      <h3>${i.title}</h3>
      <p class="muted small">${i.mentions ? i.mentions + " mentions this month" : "Detected from the numbers"}</p>
      <div class="cost">${rpShort(i.monthlyCost)}<span class="muted small"> / month</span></div>
    </div>`).join("");
}

function renderPlan() {
  const budget = Number(document.getElementById("budget").value) || 0;
  const hours = Number(document.getElementById("hours").value) || 0;
  const plan = bestPlan(budget, hours);
  document.getElementById("plan-summary").innerHTML = plan.picked.length
    ? `<div class="muted small">Expected profit recovered</div><div class="big">+${rpShort(plan.gain)} / month</div><div class="muted small">uses ${rp(plan.cost)} · ${plan.time} jam</div>`
    : `<div class="muted small">Nothing fits these limits yet. Add budget or time.</div>`;
  document.getElementById("plan-list").innerHTML = plan.picked.map((i) => `
    <li><div><h3>${i.title} <span class="sku">· ${i.sku}</span></h3><p class="muted small">${i.fix}</p></div>
    <div><div class="gain">+${rpShort(i.gain)}/bln</div><div class="meta">${i.fixCost ? rpShort(i.fixCost) : "Rp0"} · ${i.hours} jam</div></div></li>`).join("");
  document.getElementById("plan-deferred").textContent = plan.deferred.length
    ? `Deferred for now (${plan.deferred.length}): ${plan.deferred.map((d) => d.title.toLowerCase()).join("; ")}. Raise the budget or hours to see how the plan changes.`
    : "Every known issue fits this week.";
  return plan;
}

// ---------- Simulated assistant ----------
function answer(q) {
  const t = q.toLowerCase();
  const losers = rows.filter((r) => r.netUnit < 0);
  if (/(rugi|loss|losing|minus)/.test(t)) {
    if (!losers.length) return "Tidak ada produk yang rugi bulan ini.";
    return `<b>${losers.length} produk rugi setelah semua potongan:</b>\n` +
      losers.map((r) => `• ${r.sku} ${r.name}: ${rp(r.netUnit)} per unit (${rpShort(r.net)} sebulan)`).join("\n") +
      `\n\nPenyebab terbesar di SK-07 adalah iklan Rp24.000/unit dan retur 18%. Lihat rencana aksi untuk langkah yang muat di budget minggu ini.`;
  }
  if (/(retur|return|komplain|complaint|keluhan|ulasan|review)/.test(t)) {
    const top = [...ISSUES].filter((i) => i.mentions).sort((a, b) => b.monthlyCost - a.monthlyCost).slice(0, 3);
    return `<b>Keluhan yang paling mahal:</b>\n` + top.map((i) => `• ${i.title} (${i.sku}): ${i.mentions} keluhan, ≈${rpShort(i.monthlyCost)}/bulan`).join("\n") +
      `\n\nSize chart SK-07 paling layak diperbaiki dulu: biayanya kecil, dampaknya besar.`;
  }
  if (/(budget|prioritas|priority|minggu|week|plan|rencana|apa yang harus)/.test(t)) {
    const p = renderPlan();
    return `<b>Dengan ${rp(Number(document.getElementById("budget").value) || 0)} dan ${document.getElementById("hours").value} jam minggu ini:</b>\n` +
      p.picked.map((i, k) => `${k + 1}. ${i.title} (${i.sku}) → +${rpShort(i.gain)}/bulan`).join("\n") +
      `\n\nSisanya ditunda karena biaya atau waktunya lebih besar dari dampaknya saat ini.`;
  }
  if (/(profit|untung|laba|margin|berapa)/.test(t)) {
    return `Bulan ini omzet ${rpShort(totals.revenue)}, profit bersih ${rpShort(totals.net)} (margin ${pct(totals.net / totals.revenue)}).\n` +
      `Potongan platform + retur memakan ${pct((totals.fees + totals.returns) / totals.revenue)} dari omzet. Omzet naik tiap minggu, tapi profit turun — tanda ada produk yang tumbuh sambil rugi.`;
  }
  if (/(harga|price|naik)/.test(t)) {
    return `SK-03 Daster Rayon dijual di bawah biaya setelah potongan (${rp(rows.find((r) => r.sku === "SK-03").netUnit)}/unit). Menaikkan harga Rp4.000 dan menjual bundling 2 pcs membuatnya kembali untung tanpa menambah biaya iklan.`;
  }
  return "Di mode demo aku menjawab dari data toko contoh ini. Coba tanya: “produk mana yang rugi?”, “keluhan apa yang paling mahal?”, atau “apa prioritas minggu ini?”.";
}

const SUGGESTIONS = ["Produk mana yang rugi?", "Keluhan apa yang paling mahal?", "Apa prioritas minggu ini?", "Berapa profit bulan ini?"];

function addMsg(text, who) {
  const el = document.createElement("div");
  el.className = `msg ${who}`;
  if (who === "bot") el.innerHTML = text; else el.textContent = text;
  const log = document.getElementById("chat-log");
  log.appendChild(el);
  log.scrollTop = log.scrollHeight;
}

function ask(q) {
  if (!q.trim()) return;
  addMsg(q, "user");
  setTimeout(() => addMsg(answer(q), "bot"), 350);
}

function initChat() {
  addMsg("Halo! Aku membaca data penjualan, potongan, iklan, dan keluhan pembeli toko ini. Mau mulai dari mana?", "bot");
  document.getElementById("suggestions").innerHTML = SUGGESTIONS.map((s) => `<button type="button">${s}</button>`).join("");
  document.querySelectorAll("#suggestions button").forEach((b) => b.addEventListener("click", () => ask(b.textContent)));
  document.getElementById("chat-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const input = document.getElementById("chat-input");
    ask(input.value); input.value = "";
  });
  const toggle = document.getElementById("toggle-chat");
  toggle.addEventListener("click", () => {
    const chat = document.getElementById("chat");
    const hidden = chat.classList.toggle("hidden");
    toggle.setAttribute("aria-expanded", String(!hidden));
  });
}

function initNav() {
  const links = document.querySelectorAll("nav a");
  links.forEach((a) => a.addEventListener("click", () => {
    links.forEach((l) => l.classList.remove("active")); a.classList.add("active");
  }));
}

renderHeader(); renderKpis(); renderChart(); renderTable(); renderIssues(); renderPlan(); initChat(); initNav();
document.getElementById("budget").addEventListener("input", renderPlan);
document.getElementById("hours").addEventListener("input", renderPlan);
