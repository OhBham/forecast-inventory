# ShopStock — Demand Forecasting & Inventory for a Small Fab Shop

A single-page tool for a one-person sheet-metal cutting shop to answer the
question that decides whether a job ships on time: **what do I have, what am
I about to run out of, and what should I order?**

It tracks sheet and plate stock plus finished parts (brackets, mounting
plates, console panels, copper bus bars, grounding straps, heat sinks),
forecasts demand three months out, and turns the forecast into a reorder
list with quantities, suppliers, and lead times.

## Live demo

Try it here: https://ohbham.github.io/forecast-inventory/

The demo runs entirely in your browser with sample data. Nothing is uploaded anywhere.

## Why I built this

I work as a Customer Success Manager at Amazon Vendor Services, managing 20 vendor accounts and an $850M+ portfolio, and I am also building a one-person sheet-metal manufacturing venture with cutting outsourced through SendCutSend while I work toward my own plasma table. In a shop like that, forecasting and reorder timing are the difference between a stocked shop and a stalled job. I built ShopStock to give myself one view of what to order and when, so a job never waits on stock and cash never sits in sheet nobody is ordering.

## Who it is for

A one-person fabrication shop that buys material in sheets, cuts parts to
order, and cannot afford to have a job wait on stock — or to have cash tied
up in a rack of sheet nobody is ordering. The seeded demo data is modeled on
a Puget Sound shop cutting aluminum 5052-H32 and 6061-T6, mild steel,
stainless 304, copper C110, and brass C260.

## How to run it

No build step, no server, no dependencies. Two options:

1. **Open it directly:** download or clone this repo and open `index.html`
   in any modern browser.
2. **GitHub Pages:** in the repo, go to Settings → Pages, set the source to
   the `main` branch (root folder), and open the published URL.

Your data is stored in the browser's localStorage, so it persists between
visits on the same machine. Use **Export JSON** to back it up or move it to
another machine, and **Import JSON** to restore it. **Reset demo data**
restores the seeded example inventory.

## Screenshots

![ShopStock dashboard](screenshots/shopstock-dashboard.png)

## Features

- **Dashboard** — total SKUs, total inventory value, items at or below their
  reorder point, items projected to stock out within 30 days, top movers by
  recent demand, and inventory value by material.
- **Inventory** — search, filter by material / category / stock status, sort
  by any column, add / edit / delete SKUs, and low-stock highlighting.
  Click any row to open that item's forecast.
- **Forecasting** — per-item demand chart (12 months of history plus the
  next 3 months), three selectable methods, a 3-month forecast, a
  recommended reorder quantity, and a projected stockout date.
- **Reorder suggestions** — every item at or below its reorder point with a
  suggested order quantity, supplier, lead time, and estimated cost, plus a
  one-click CSV export for the purchase list.
- **Suppliers** — contact details and lead times, all editable.
- **Exports** — full inventory CSV, reorder-list CSV, and full-data JSON
  export / import.

## Forecasting methods

**3-month moving average.** The forecast for each of the next three months
is the average of the last three months of demand. It is simple, stable, and
a good default for steady items, but it reacts slowly when demand is
climbing or falling.

**Exponential smoothing.** Each new forecast blends the latest actual demand
with the previous forecast: new forecast = α × latest demand +
(1 − α) × previous forecast. The alpha slider (0.1–0.9) controls the blend:
a low alpha trusts history and smooths out noise, a high alpha reacts
quickly to recent change. Good for items whose demand shifts but has no
clear straight-line trend.

**Linear trend.** A least-squares line is fitted to the 12 months of demand
history and extended three months forward, so a steady climb (or decline)
shows up in the forecast. It is the right choice for items with a visible
trend, such as the copper bus bars in the demo data, and the wrong choice
for flat, noisy items, where it can overreact to a slope that is mostly
noise.

**Recommended order quantity.** Forecast demand during the supplier's lead
time, plus safety stock equal to half a month of forecast demand, minus
what is on hand (never below zero). The reorder list uses the moving-average
baseline so the purchase list is comparable across items; the detail view
recomputes it for whichever method is selected.

**Projected stockout date.** On-hand quantity divided by the recent demand
rate (average of the last three months), converted to a calendar date. It is
deliberately separate from the reorder point, because a fast mover can be
above its reorder point and still run out in three weeks.

## Data model

- **SKU:** code, name, material, category, on-hand quantity, reorder point,
  unit cost, supplier, lead time in days, and 12 months of monthly demand
  history (oldest first).
- **Supplier:** name, location, contact, phone, email, lead time in days,
  materials / services.

## Demo data note

The seeded inventory and supplier contacts are realistic example data for a
demo, not a real shop's records. Supplier phone numbers use the fictional
555 range and example email domains; replace them with your real suppliers.

## Built with

Plain HTML, CSS, and JavaScript — no frameworks, no build step, no external
fonts or libraries, so the page works offline and on GitHub Pages as-is.
Charts are drawn on `<canvas>` by hand.

Built with AI assistance (Muse) as a portfolio project. Max Parmacek
reviewed the scope and the domain details; the forecasting math and the
seeded data are his shop's real materials and part types.
