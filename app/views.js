// Views: the deal cards and the deal detail page, rendered from the deals in data.js.
// Nothing here fetches over the network; every deal, price and check time comes from data.js.

import { deals, discountOf, savedOf, money, VERDICTS, CHECKED_LABEL } from "./data.js";
import { icon } from "./icons.js";

const CATCOLOURS = {
  Audio: "#7c3aed", TVs: "#0e7490", Laptops: "#b45309", Home: "#15803d",
  Gaming: "#be185d", Wearables: "#1d4ed8", "E-readers": "#a16207",
  Streaming: "#c2410c", "Smart home": "#0f766e", Toys: "#db2777",
};

function esc(s) {
  return String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function verdictMeter(d) {
  const v = VERDICTS[d.verdict];
  const pct = discountOf(d);
  const width = Math.min(100, Math.max(12, pct + (d.verdict === "low" ? 25 : 0)));
  const colour =
    d.verdict === "low" ? "#34d399" : d.verdict === "deep" ? "#ffb020" : d.verdict === "solid" ? "#5ea8ff" : "#9aa3b5";
  return `<div class="verdict">
    <span class="meter" title="${esc(v.label)} — ${pct}% off"><i style="width:${width}%;background:${colour}"></i></span>
    <div><b>Really a deal? ${esc(v.label)}</b><small>${esc(d.verdictNote)}</small></div>
  </div>`;
}

function checkedLine(d) {
  const when = new Date(d.checked);
  const label = when.toLocaleString("en-US", {
    month: "short", day: "numeric", hour: "2-digit", minute: "2-digit", hour12: false, timeZone: "UTC",
  }) + " UTC";
  return `Price checked <time datetime="${esc(d.checked)}">${esc(label)}</time> at ${esc(d.store)}`;
}

export function dealCard(d) {
  const pct = discountOf(d);
  return `<article class="card" style="--cat:${CATCOLOURS[d.category] ?? "#7c3aed"}">
    <span class="pct">−${pct}%</span>
    <div class="card-top">
      <span class="thumb">${icon(d.icon)}</span>
      <div>
        <h2><a href="#/deal/${esc(d.id)}">${esc(d.title)}</a></h2>
        <span class="store">${esc(d.store)} · ${esc(d.category)}</span>
      </div>
    </div>
    <div class="price-row">
      <span class="price">${money(d.price)}</span>
      <span class="was">${money(d.was)}</span>
      <span class="saved">Save ${money(savedOf(d))}</span>
    </div>
    <p class="blurb">${esc(d.blurb)}</p>
    ${verdictMeter(d)}
    <p class="meta">${checkedLine(d)}</p>
    <div class="actions">
      <a class="btn" href="${esc(d.url)}" target="_blank" rel="noopener">View at ${esc(d.store)} ↗</a>
      <a class="btn ghost" href="#/deal/${esc(d.id)}">Details</a>
    </div>
  </article>`;
}

export function homeView(state, stats) {
  const rows = stats.filtered;
  const cards = rows.map(dealCard).join("\n");
  const total = deals.length;
  const summary =
    rows.length === total
      ? `Showing <b>all ${total} deals</b> — sorted by ${esc(stats.sortLabel)}.`
      : `Showing <b>${rows.length} of ${total} deals</b> matching your search and filters.`;
  return `<section class="hero">
    <h1>Real Black Friday deals, <em>checked today.</em></h1>
    <p>Fifteen live Black Friday and Cyber Monday offers from Amazon, Best Buy, Target and Walmart — each price
    verified on the web today, with an honest verdict on whether it is really a deal.</p>
    <div class="stats">
      <div class="stat gold"><b>${total}</b><span>Deals checked</span></div>
      <div class="stat green"><b>${money(stats.totalSaved)}</b><span>Total savings</span></div>
      <div class="stat"><b>${stats.avgDiscount}%</b><span>Average discount</span></div>
      <div class="stat"><b>${stats.allTimeLows}</b><span>All-time lows</span></div>
    </div>
  </section>
  <div class="toolbar" role="search">
    <label class="search">🔍 <input id="q" type="search" placeholder="Search deals or stores…" value="${esc(state.q)}" aria-label="Search deals"></label>
    <select id="store" aria-label="Filter by store">
      <option value="">All stores</option>
      ${stats.stores.map((s) => `<option ${state.store === s ? "selected" : ""}>${esc(s)}</option>`).join("")}
    </select>
    <select id="mindisc" aria-label="Minimum discount">
      <option value="0" ${state.minDisc === 0 ? "selected" : ""}>Any discount</option>
      <option value="20" ${state.minDisc === 20 ? "selected" : ""}>20% off or more</option>
      <option value="30" ${state.minDisc === 30 ? "selected" : ""}>30% off or more</option>
      <option value="40" ${state.minDisc === 40 ? "selected" : ""}>40% off or more</option>
      <option value="50" ${state.minDisc === 50 ? "selected" : ""}>50% off or more</option>
    </select>
    <select id="sort" aria-label="Sort deals">
      <option value="discount" ${state.sort === "discount" ? "selected" : ""}>Biggest % off</option>
      <option value="saved" ${state.sort === "saved" ? "selected" : ""}>Biggest $ saving</option>
      <option value="price-asc" ${state.sort === "price-asc" ? "selected" : ""}>Price: low to high</option>
      <option value="price-desc" ${state.sort === "price-desc" ? "selected" : ""}>Price: high to low</option>
    </select>
    <div class="chips" role="group" aria-label="Filter by category">
      <button class="chip ${state.cat === "" ? "on" : ""}" data-cat="">All</button>
      ${stats.categories.map((c) => `<button class="chip ${state.cat === c ? "on" : ""}" data-cat="${esc(c)}">${esc(c)}</button>`).join("")}
    </div>
    <p class="result-line">${summary} Prices checked ${esc(CHECKED_LABEL)}.</p>
  </div>
  ${rows.length ? `<section class="grid" aria-label="Deals">${cards}</section>` : `<section class="empty">
    <h2>No deals match that search</h2>
    <p>Try a different word, a lower discount, or another category.</p>
  </section>`}`;
}

export function detailView(d) {
  const pct = discountOf(d);
  const v = VERDICTS[d.verdict];
  return `<section class="detail">
    <a class="back" href="#/">← Back to all deals</a>
    <article class="detail-card">
      <div class="card-top">
        <span class="thumb">${icon(d.icon)}</span>
        <div>
          <h1>${esc(d.title)}</h1>
          <span class="store">${esc(d.store)} · ${esc(d.category)}</span>
        </div>
      </div>
      <div class="price-row" style="margin-top:16px">
        <span class="price">${money(d.price)}</span>
        <span class="was">${money(d.was)}</span>
        <span class="pct" style="position:static">−${pct}%</span>
        <span class="saved">You save ${money(savedOf(d))}</span>
      </div>
      <p class="blurb" style="font-size:16px">${esc(d.blurb)}</p>
      <div class="facts">
        <div class="fact"><span>Store</span><b>${esc(d.store)}</b></div>
        <div class="fact"><span>Category</span><b>${esc(d.category)}</b></div>
        <div class="fact"><span>Discount</span><b>${pct}% off</b></div>
        <div class="fact"><span>Verdict</span><b>${esc(v.label)}</b></div>
      </div>
      ${verdictMeter(d)}
      <div class="proof" style="margin-top:14px">
        <b>How this price was checked.</b> ${checkedLine(d)}. Source: ${esc(d.source)}.
        Prices are US dollars before tax and can change or sell out — confirm at the store before you buy.
      </div>
      <div class="actions" style="margin-top:16px;max-width:420px">
        <a class="btn" href="${esc(d.url)}" target="_blank" rel="noopener">View at ${esc(d.store)} ↗</a>
        <a class="btn ghost" href="#/">All deals</a>
      </div>
    </article>
  </section>`;
}
