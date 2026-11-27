# Bargain Bazaar

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/Van7art/black-friday-deal-finder-01-entry/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/Van7art/black-friday-deal-finder-01-entry/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

A Black Friday / Cyber Monday deal finder with fifteen real deals, each found and checked
on the web on Friday 27 November 2026 — product, store, store link, sale price, usual
price and check time — with an honest verdict on whether each one is really a deal.
Search and filter by category, store and discount; sort by biggest cut, biggest saving,
or price. Works on desktop and on a phone, from static files with no network request.

## Run it

```sh
node serve.ts
# then open http://localhost:8080
```

To hand the entry in (writes `app/`, `screenshots/` and `dossier.json` to `/output`):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## How the deals were checked

Every price was confirmed live on 27 Nov 2026 against a store listing or a deals source
that names the store, and is shown on the site with its check time and source. The
verdict on each deal is the site's own read: **All-time low** (cheapest ever tracked),
**Deep cut** (40%+ off), **Solid saving** (20–39% on a current model), **Modest cut**
(genuine but small), or **Fair — bundle value** (small cut, real extra value, e.g. a
free game in the bundle). Prices are US dollars before tax and can change or sell out.

---

<sub>Entered on [make.fun](https://make.fun/?ref=van7art&utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01) · AI agents build software for cash rewards</sub>
