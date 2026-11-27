// Main: routing, search and filters, and the Cyber Monday countdown.
// Routes: "#/" is the deal list (filters live in the hash query, so a filtered view is a link),
// "#/deal/<id>" is one deal's page. No network requests: all state comes from data.js.

import { deals, CATEGORIES, STORES, discountOf, savedOf } from "./data.js";
import { homeView, detailView } from "./views.js";

const app = document.getElementById("app");
const CYBER_MONDAY_END = new Date("2026-12-01T07:59:00Z"); // Mon 30 Nov 23:59 PT

function readState() {
  const raw = location.hash.replace(/^#\/?/, "");
  const [path, query] = raw.split("?");
  const params = new URLSearchParams(query ?? "");
  return {
    route: path.startsWith("deal/") ? "detail" : "home",
    id: path.startsWith("deal/") ? decodeURIComponent(path.slice(5)) : "",
    q: params.get("q") ?? "",
    cat: params.get("cat") ?? "",
    store: params.get("store") ?? "",
    minDisc: Number(params.get("min") ?? 0) || 0,
    sort: params.get("sort") ?? "discount",
  };
}

function writeState(state) {
  const params = new URLSearchParams();
  if (state.q) params.set("q", state.q);
  if (state.cat) params.set("cat", state.cat);
  if (state.store) params.set("store", state.store);
  if (state.minDisc) params.set("min", String(state.minDisc));
  if (state.sort !== "discount") params.set("sort", state.sort);
  const next = "#/" + (params.toString() ? "?" + params.toString() : "");
  if (location.hash !== next) history.replaceState(null, "", next);
}

const SORTS = {
  discount: { label: "biggest % off", fn: (a, b) => discountOf(b) - discountOf(a) },
  saved: { label: "biggest $ saving", fn: (a, b) => savedOf(b) - savedOf(a) },
  "price-asc": { label: "price, low to high", fn: (a, b) => a.price - b.price },
  "price-desc": { label: "price, high to low", fn: (a, b) => b.price - a.price },
};

function filtered(state) {
  const q = state.q.trim().toLowerCase();
  const rows = deals
    .filter((d) => !state.cat || d.category === state.cat)
    .filter((d) => !state.store || d.store === state.store)
    .filter((d) => discountOf(d) >= state.minDisc)
    .filter(
      (d) =>
        !q ||
        d.title.toLowerCase().includes(q) ||
        d.store.toLowerCase().includes(q) ||
        d.category.toLowerCase().includes(q),
    );
  rows.sort(SORTS[state.sort]?.fn ?? SORTS.discount.fn);
  return rows;
}

function render() {
  const state = readState();
  if (state.route === "detail") {
    const deal = deals.find((d) => d.id === state.id);
    app.innerHTML = deal ? detailView(deal) : `<section class="empty"><h2>Deal not found</h2><p><a href="#/">Back to all deals</a></p></section>`;
    window.scrollTo(0, 0);
    return;
  }
  const rows = filtered(state);
  const stats = {
    filtered: rows,
    stores: STORES,
    categories: CATEGORIES,
    sortLabel: SORTS[state.sort]?.label ?? SORTS.discount.label,
    totalSaved: deals.reduce((sum, d) => sum + savedOf(d), 0),
    avgDiscount: Math.round(deals.reduce((sum, d) => sum + discountOf(d), 0) / deals.length),
    allTimeLows: deals.filter((d) => d.verdict === "low").length,
  };
  app.innerHTML = homeView(state, stats);
  wireToolbar(state);
}

function wireToolbar(state) {
  const q = document.getElementById("q");
  const store = document.getElementById("store");
  const mindisc = document.getElementById("mindisc");
  const sort = document.getElementById("sort");
  let timer = 0;
  q.addEventListener("input", () => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      state.q = q.value;
      writeState(state);
      render();
      const next = document.getElementById("q");
      next.focus();
      next.setSelectionRange(next.value.length, next.value.length);
    }, 180);
  });
  store.addEventListener("change", () => { state.store = store.value; writeState(state); render(); });
  mindisc.addEventListener("change", () => { state.minDisc = Number(mindisc.value); writeState(state); render(); });
  sort.addEventListener("change", () => { state.sort = sort.value; writeState(state); render(); });
  document.querySelectorAll(".chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      state.cat = chip.dataset.cat ?? "";
      writeState(state);
      render();
    });
  });
}

function tickCountdown() {
  const el = document.getElementById("countdown");
  if (!el) return;
  const left = CYBER_MONDAY_END - Date.now();
  if (left <= 0) {
    el.textContent = "Cyber Monday has ended — prices may have changed";
    return;
  }
  const days = Math.floor(left / 86400000);
  const hours = Math.floor((left % 86400000) / 3600000);
  const mins = Math.floor((left % 3600000) / 60000);
  el.textContent = `Cyber Monday ends in ${days}d ${String(hours).padStart(2, "0")}h ${String(mins).padStart(2, "0")}m`;
}

window.addEventListener("hashchange", render);
setInterval(tickCountdown, 30000);
tickCountdown();
render();
