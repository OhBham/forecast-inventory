/* ShopStock — demand forecasting & inventory for a one-person sheet-metal shop.
   Plain JS, no dependencies. Data persists in localStorage; seeded demo data
   is used on first run. */
'use strict';

var STORAGE_KEY = 'shopstock-data-v1';
var MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/* ------------------------------------------------------------------ */
/* Seed data                                                           */
/* ------------------------------------------------------------------ */

function seedData() {
  return {
    skus: [
      { id: 's01', sku: 'AL-5052-063', name: '5052-H32 Aluminum Sheet 0.063" 4x8 ft', material: 'Aluminum 5052-H32', category: 'Sheet', onHand: 14, reorderPoint: 8, unitCost: 86.50, supplier: 'Pierce Aluminum', leadTimeDays: 3, demand: [9, 10, 8, 11, 12, 10, 13, 12, 14, 13, 15, 14] },
      { id: 's02', sku: 'AL-5052-125', name: '5052-H32 Aluminum Sheet 0.125" 4x8 ft', material: 'Aluminum 5052-H32', category: 'Sheet', onHand: 9, reorderPoint: 6, unitCost: 142.00, supplier: 'Pierce Aluminum', leadTimeDays: 3, demand: [6, 7, 6, 8, 7, 8, 9, 8, 9, 10, 9, 10] },
      { id: 's03', sku: 'AL-6061-125', name: '6061-T6 Aluminum Plate 0.125" 4x8 ft', material: 'Aluminum 6061-T6', category: 'Plate', onHand: 7, reorderPoint: 5, unitCost: 158.00, supplier: 'Pierce Aluminum', leadTimeDays: 3, demand: [5, 4, 6, 5, 6, 5, 7, 6, 5, 7, 6, 7] },
      { id: 's04', sku: 'AL-6061-250', name: '6061-T6 Aluminum Plate 0.25" 4x8 ft', material: 'Aluminum 6061-T6', category: 'Plate', onHand: 4, reorderPoint: 3, unitCost: 289.00, supplier: 'Pierce Aluminum', leadTimeDays: 3, demand: [2, 3, 2, 3, 2, 4, 3, 3, 2, 3, 3, 4] },
      { id: 's05', sku: 'MS-A36-125', name: 'A36 Mild Steel Sheet 0.125" 4x8 ft', material: 'Mild Steel A36', category: 'Sheet', onHand: 11, reorderPoint: 6, unitCost: 74.00, supplier: 'Ryerson', leadTimeDays: 4, demand: [7, 8, 7, 9, 8, 7, 8, 9, 8, 7, 9, 8] },
      { id: 's06', sku: 'MS-A36-250', name: 'A36 Mild Steel Plate 0.25" 4x8 ft', material: 'Mild Steel A36', category: 'Plate', onHand: 6, reorderPoint: 4, unitCost: 128.00, supplier: 'Ryerson', leadTimeDays: 4, demand: [3, 4, 3, 4, 3, 4, 4, 3, 4, 3, 4, 4] },
      { id: 's07', sku: 'SS-304-063', name: '304 Stainless Sheet 0.063" 4x8 ft', material: 'Stainless 304', category: 'Sheet', onHand: 5, reorderPoint: 4, unitCost: 132.00, supplier: 'Ryerson', leadTimeDays: 4, demand: [3, 3, 4, 3, 4, 3, 4, 4, 3, 4, 4, 5] },
      { id: 's08', sku: 'SS-304-125', name: '304 Stainless Sheet 0.125" 4x8 ft', material: 'Stainless 304', category: 'Sheet', onHand: 3, reorderPoint: 3, unitCost: 214.00, supplier: 'Ryerson', leadTimeDays: 4, demand: [2, 2, 3, 2, 3, 2, 2, 3, 2, 3, 3, 2] },
      { id: 's09', sku: 'CU-C110-032', name: 'C110 Copper Sheet 0.032" 2x4 ft', material: 'Copper C110', category: 'Sheet', onHand: 8, reorderPoint: 5, unitCost: 96.00, supplier: 'OnlineMetals', leadTimeDays: 2, demand: [4, 5, 4, 6, 5, 6, 7, 6, 7, 8, 7, 8] },
      { id: 's10', sku: 'CU-C110-062', name: 'C110 Copper Sheet 0.062" 2x4 ft', material: 'Copper C110', category: 'Sheet', onHand: 2, reorderPoint: 4, unitCost: 178.00, supplier: 'OnlineMetals', leadTimeDays: 2, demand: [2, 3, 2, 3, 3, 2, 3, 4, 3, 3, 4, 3] },
      { id: 's11', sku: 'BR-C260-032', name: 'C260 Brass Sheet 0.032" 2x4 ft', material: 'Brass C260', category: 'Sheet', onHand: 6, reorderPoint: 4, unitCost: 74.00, supplier: 'OnlineMetals', leadTimeDays: 2, demand: [3, 2, 3, 3, 2, 3, 3, 2, 3, 3, 2, 3] },
      { id: 's12', sku: 'BRK-AL-500', name: 'Aluminum Mounting Bracket 3x3x0.125"', material: 'Aluminum 5052-H32', category: 'Bracket', onHand: 42, reorderPoint: 20, unitCost: 6.40, supplier: 'SendCutSend', leadTimeDays: 5, demand: [38, 42, 40, 45, 48, 44, 50, 52, 49, 55, 54, 58] },
      { id: 's13', sku: 'GUS-MS-440', name: 'Steel Gusset Bracket 4x4x0.125"', material: 'Mild Steel A36', category: 'Bracket', onHand: 14, reorderPoint: 15, unitCost: 5.10, supplier: 'SendCutSend', leadTimeDays: 5, demand: [22, 25, 24, 28, 26, 30, 29, 32, 30, 33, 31, 34] },
      { id: 's14', sku: 'PLT-MTG-680', name: 'Aluminum Mounting Plate 6x8x0.125"', material: 'Aluminum 6061-T6', category: 'Plate', onHand: 25, reorderPoint: 12, unitCost: 11.75, supplier: 'SendCutSend', leadTimeDays: 5, demand: [18, 20, 19, 22, 21, 24, 23, 26, 25, 27, 26, 28] },
      { id: 's15', sku: 'PNL-CON-1218', name: 'Aluminum Console Panel 12x18x0.063"', material: 'Aluminum 5052-H32', category: 'Panel', onHand: 9, reorderPoint: 6, unitCost: 18.90, supplier: 'SendCutSend', leadTimeDays: 5, demand: [6, 7, 6, 8, 9, 8, 10, 11, 10, 12, 11, 13] },
      { id: 's16', sku: 'BUS-CU-112', name: 'C110 Copper Bus Bar 1x0.25x12"', material: 'Copper C110', category: 'Bus Bar', onHand: 15, reorderPoint: 10, unitCost: 22.50, supplier: 'OnlineMetals', leadTimeDays: 2, demand: [10, 12, 11, 14, 13, 16, 15, 18, 17, 20, 19, 22] },
      { id: 's17', sku: 'STR-GND-0518', name: 'C110 Copper Grounding Strap 0.5x0.032x18"', material: 'Copper C110', category: 'Strap', onHand: 30, reorderPoint: 18, unitCost: 4.85, supplier: 'OnlineMetals', leadTimeDays: 2, demand: [24, 26, 25, 28, 27, 30, 29, 32, 31, 34, 33, 35] },
      { id: 's18', sku: 'HSK-CU-4612', name: 'C110 Copper Heat Sink Plate 4x6x0.125"', material: 'Copper C110', category: 'Heat Sink', onHand: 6, reorderPoint: 8, unitCost: 31.00, supplier: 'SendCutSend', leadTimeDays: 5, demand: [4, 5, 4, 6, 5, 7, 6, 8, 7, 9, 8, 10] }
    ],
    suppliers: [
      { id: 'p01', name: 'Pierce Aluminum', location: 'Kent, WA', contact: 'Sales Desk', phone: '(253) 555-0142', email: 'sales@piercealuminum.example', leadTimeDays: 3, materials: 'Aluminum sheet & plate (5052, 6061)' },
      { id: 'p02', name: 'Ryerson', location: 'Seattle, WA', contact: 'Will-Call Desk', phone: '(206) 555-0187', email: 'orders@ryerson.example', leadTimeDays: 4, materials: 'Mild steel, stainless 304' },
      { id: 'p03', name: 'OnlineMetals', location: 'Online', contact: 'Web orders', phone: '(888) 555-0133', email: 'help@onlinemetals.example', leadTimeDays: 2, materials: 'Copper C110, brass C260' },
      { id: 'p04', name: 'SendCutSend', location: 'Sparks, NV', contact: 'Online portal', phone: '(775) 555-0161', email: 'support@sendcutsend.example', leadTimeDays: 5, materials: 'Laser cutting, copper & brass parts' },
      { id: 'p05', name: 'Metal Supermarkets', location: 'Seattle, WA', contact: 'Counter Sales', phone: '(206) 555-0119', email: 'seattle@metalsupermarkets.example', leadTimeDays: 2, materials: 'Small-quantity steel & stainless' }
    ]
  };
}

/* ------------------------------------------------------------------ */
/* Storage                                                             */
/* ------------------------------------------------------------------ */

var memoryFallback = null;

function loadDb() {
  try {
    var raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) {
      var parsed = JSON.parse(raw);
      if (parsed && Array.isArray(parsed.skus) && Array.isArray(parsed.suppliers)) return parsed;
    }
  } catch (e) { /* localStorage unavailable (e.g. strict file://) — fall through */ }
  var seeded = seedData();
  saveDb(seeded);
  return seeded;
}

function saveDb(data) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (e) {
    memoryFallback = data; /* keep working in-memory if storage is blocked */
  }
}

var db = loadDb();

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */

function $(id) { return document.getElementById(id); }
function esc(s) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
  });
}
function money(n) { return '$' + Number(n).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }); }
function num(n) { return Number(n).toLocaleString('en-US'); }
function uid(prefix) { return prefix + Date.now().toString(36) + Math.floor(Math.random() * 1e4).toString(36); }
function download(filename, text, mime) {
  var blob = new Blob([text], { type: mime || 'text/plain;charset=utf-8' });
  var url = URL.createObjectURL(blob);
  var a = document.createElement('a');
  a.href = url; a.download = filename;
  document.body.appendChild(a); a.click();
  document.body.removeChild(a);
  setTimeout(function () { URL.revokeObjectURL(url); }, 500);
}
function csvCell(v) {
  var s = String(v == null ? '' : v);
  return /[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
}

/* ------------------------------------------------------------------ */
/* Forecasting math                                                    */
/* ------------------------------------------------------------------ */

function avg(arr) { return arr.length ? arr.reduce(function (a, b) { return a + b; }, 0) / arr.length : 0; }
function last3Avg(demand) { return avg(demand.slice(-3)); }

/* 3-month moving average: the average of the last 3 months, held flat. */
function movingAverageForecast(demand) {
  var m = last3Avg(demand);
  return [m, m, m];
}

/* Single exponential smoothing: S_t = a*D_t + (1-a)*S_{t-1}, seeded at D_0. */
function expSmoothingForecast(demand, alpha) {
  var s = demand[0];
  for (var i = 1; i < demand.length; i++) s = alpha * demand[i] + (1 - alpha) * s;
  return [s, s, s];
}

/* Linear trend: least-squares line over the 12 months, projected forward. */
function linearTrendForecast(demand) {
  var n = demand.length, sx = 0, sy = 0, sxx = 0, sxy = 0;
  for (var i = 0; i < n; i++) { sx += i; sy += demand[i]; sxx += i * i; sxy += i * demand[i]; }
  var denom = n * sxx - sx * sx;
  var slope = denom === 0 ? 0 : (n * sxy - sx * sy) / denom;
  var intercept = (sy - slope * sx) / n;
  var out = [];
  for (var k = 0; k < 3; k++) out.push(Math.max(0, intercept + slope * (n + k)));
  return out;
}

function forecastSeries(demand, method, alpha) {
  if (method === 'es') return expSmoothingForecast(demand, alpha);
  if (method === 'trend') return linearTrendForecast(demand);
  return movingAverageForecast(demand);
}

function monthlyForecast(sku, method, alpha) {
  var f = forecastSeries(sku.demand, method, alpha);
  return avg(f);
}

/* Recommended order = demand during lead time + safety stock - on hand.
   Safety stock = half a month of forecast demand (simple, stated rule). */
function reorderCalc(sku, method, alpha) {
  var monthly = monthlyForecast(sku, method, alpha);
  var leadMonths = sku.leadTimeDays / 30;
  var leadDemand = monthly * leadMonths;
  var safety = Math.ceil(monthly * 0.5);
  var suggested = Math.max(0, Math.ceil(leadDemand + safety - sku.onHand));
  return { monthly: monthly, leadDemand: leadDemand, safety: safety, suggested: suggested };
}

/* Days until on-hand hits zero at the recent (last-3-month) demand rate. */
function stockoutInfo(sku) {
  var monthly = last3Avg(sku.demand);
  if (monthly <= 0) return { days: Infinity, date: null, label: 'No recent demand' };
  var days = Math.floor(sku.onHand / (monthly / 30));
  var d = new Date();
  d.setDate(d.getDate() + days);
  return { days: days, date: d, label: days + ' days (' + d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) + ')' };
}

function stockStatus(sku) {
  if (sku.onHand <= 0) return 'out';
  if (sku.onHand <= sku.reorderPoint) return 'low';
  return 'ok';
}
function statusPill(sku) {
  var st = stockStatus(sku);
  if (st === 'out') return '<span class="pill out">Out of stock</span>';
  if (st === 'low') return '<span class="pill low">Low stock</span>';
  return '<span class="pill ok">In stock</span>';
}

/* ------------------------------------------------------------------ */
/* UI state                                                            */
/* ------------------------------------------------------------------ */

var state = {
  view: 'dashboard',
  search: '',
  materialFilter: 'all',
  categoryFilter: 'all',
  statusFilter: 'all',
  sortKey: 'sku',
  sortDir: 1,
  forecastSkuId: db.skus.length ? db.skus[0].id : null,
  method: 'ma',
  alpha: 0.3
};

var TITLES = {
  dashboard: 'Dashboard',
  inventory: 'Inventory',
  forecast: 'Forecasting',
  reorders: 'Reorder Suggestions',
  suppliers: 'Suppliers'
};

/* ------------------------------------------------------------------ */
/* Rendering                                                           */
/* ------------------------------------------------------------------ */

function showView(name) {
  state.view = name;
  document.querySelectorAll('.nav-btn').forEach(function (b) {
    b.classList.toggle('active', b.getAttribute('data-view') === name);
  });
  document.querySelectorAll('.view').forEach(function (v) { v.classList.remove('active'); });
  $('view-' + name).classList.add('active');
  $('viewTitle').textContent = TITLES[name];
  renderAll();
  window.scrollTo(0, 0);
}

function renderAll() {
  renderBadge();
  if (state.view === 'dashboard') renderDashboard();
  if (state.view === 'inventory') renderInventory();
  if (state.view === 'forecast') renderForecast();
  if (state.view === 'reorders') renderReorders();
  if (state.view === 'suppliers') renderSuppliers();
}

function renderBadge() {
  var n = db.skus.filter(function (s) { return stockStatus(s) !== 'ok'; }).length;
  $('reorderBadge').textContent = n > 0 ? String(n) : '';
}

function renderDashboard() {
  var totalValue = db.skus.reduce(function (a, s) { return a + s.onHand * s.unitCost; }, 0);
  var low = db.skus.filter(function (s) { return stockStatus(s) === 'low'; });
  var out = db.skus.filter(function (s) { return stockStatus(s) === 'out'; });
  var stockouts = db.skus.map(function (s) { return { sku: s, info: stockoutInfo(s) }; })
    .filter(function (x) { return x.info.days <= 30; })
    .sort(function (a, b) { return a.info.days - b.info.days; });

  $('statSkus').textContent = String(db.skus.length);
  $('statValue').textContent = money(totalValue);
  $('statLow').textContent = String(low.length + out.length);
  $('statStockout').textContent = String(stockouts.length);

  var movers = db.skus.slice().sort(function (a, b) {
    return last3Avg(b.demand) - last3Avg(a.demand);
  }).slice(0, 5);
  $('topMoversTable').querySelector('tbody').innerHTML = movers.map(function (s) {
    return '<tr><td>' + esc(s.sku) + '</td><td>' + esc(s.name) + '</td><td class="num">' +
      last3Avg(s.demand).toFixed(1) + '</td><td class="num">' + s.onHand + '</td></tr>';
  }).join('');

  var items = [];
  out.forEach(function (s) {
    items.push('<li><span class="sev out">Out of stock:</span> ' + esc(s.sku) + ' — ' + esc(s.name) + '</li>');
  });
  low.forEach(function (s) {
    items.push('<li><span class="sev low">Below reorder point:</span> ' + esc(s.sku) + ' — ' + esc(s.name) +
      ' (' + s.onHand + ' on hand, reorder at ' + s.reorderPoint + ')</li>');
  });
  stockouts.slice(0, 5).forEach(function (x) {
    if (stockStatus(x.sku) === 'ok') {
      items.push('<li><span class="sev low">Stockout in ' + x.info.days + ' days:</span> ' + esc(x.sku.sku) +
        ' — ' + esc(x.sku.name) + ' (on hand ' + x.sku.onHand + ' at recent demand)</li>');
    }
  });
  $('attentionList').innerHTML = items.length ? items.join('') : '<li>Nothing needs attention right now.</li>';

  drawValueChart();
}

function drawValueChart() {
  var canvas = $('valueChart');
  var totals = {};
  db.skus.forEach(function (s) {
    totals[s.material] = (totals[s.material] || 0) + s.onHand * s.unitCost;
  });
  var entries = Object.keys(totals).map(function (k) { return [k, totals[k]]; })
    .sort(function (a, b) { return b[1] - a[1]; });
  drawBarChart(canvas, entries.map(function (e) { return e[0]; }), entries.map(function (e) { return e[1]; }),
    function (v) { return money(v); }, true);
}

/* Generic horizontal bar chart on canvas. */
function drawBarChart(canvas, labels, values, fmt, horizontal) {
  var ctx = canvas.getContext('2d');
  var dpr = window.devicePixelRatio || 1;
  var w = canvas.clientWidth || 600;
  var h = parseInt(canvas.getAttribute('height'), 10) || 220;
  canvas.width = w * dpr; canvas.height = h * dpr;
  canvas.style.height = h + 'px';
  ctx.scale(dpr, dpr);
  ctx.clearRect(0, 0, w, h);
  ctx.font = '12px -apple-system, "Segoe UI", Roboto, sans-serif';
  var max = Math.max.apply(null, values.concat([1]));
  var left = 150, right = 70, top = 10, bottom = 10;
  var rowH = (h - top - bottom) / labels.length;
  labels.forEach(function (label, i) {
    var y = top + i * rowH + rowH / 2;
    var barW = (w - left - right) * (values[i] / max);
    ctx.fillStyle = '#1f2937';
    ctx.textAlign = 'right';
    ctx.fillText(label.length > 22 ? label.slice(0, 21) + '…' : label, left - 8, y + 4);
    ctx.fillStyle = '#2563eb';
    ctx.fillRect(left, y - 9, Math.max(2, barW), 18);
    ctx.fillStyle = '#1f2937';
    ctx.textAlign = 'left';
    ctx.fillText(fmt(values[i]), left + barW + 6, y + 4);
  });
}

/* ---------------- Inventory ---------------- */

function filteredSkus() {
  var q = state.search.trim().toLowerCase();
  var list = db.skus.filter(function (s) {
    if (q && s.sku.toLowerCase().indexOf(q) === -1 && s.name.toLowerCase().indexOf(q) === -1) return false;
    if (state.materialFilter !== 'all' && s.material !== state.materialFilter) return false;
    if (state.categoryFilter !== 'all' && s.category !== state.categoryFilter) return false;
    if (state.statusFilter !== 'all' && stockStatus(s) !== state.statusFilter) return false;
    return true;
  });
  var key = state.sortKey, dir = state.sortDir;
  list.sort(function (a, b) {
    var av = key === 'value' ? a.onHand * a.unitCost : (key === 'status' ? stockStatus(a) : a[key]);
    var bv = key === 'value' ? b.onHand * b.unitCost : (key === 'status' ? stockStatus(b) : b[key]);
    if (typeof av === 'number' && typeof bv === 'number') return (av - bv) * dir;
    return String(av).localeCompare(String(bv)) * dir;
  });
  return list;
}

function renderInventory() {
  var matSel = $('materialFilter'), catSel = $('categoryFilter');
  var materials = [], categories = [];
  db.skus.forEach(function (s) {
    if (materials.indexOf(s.material) === -1) materials.push(s.material);
    if (categories.indexOf(s.category) === -1) categories.push(s.category);
  });
  /* A filter can go stale when the last SKU of that material/category is
     deleted: the select would show "All" while the state still filters,
     leaving an empty table with no explanation. Reset it instead. */
  if (state.materialFilter !== 'all' && materials.indexOf(state.materialFilter) === -1) state.materialFilter = 'all';
  if (state.categoryFilter !== 'all' && categories.indexOf(state.categoryFilter) === -1) state.categoryFilter = 'all';
  fillSelect(matSel, 'All materials', materials, state.materialFilter);
  fillSelect(catSel, 'All categories', categories, state.categoryFilter);

  var rows = filteredSkus().map(function (s) {
    var st = stockStatus(s);
    return '<tr class="clickable ' + (st === 'low' ? 'low' : st === 'out' ? 'out' : '') + '" data-id="' + s.id + '">' +
      '<td>' + esc(s.sku) + '</td><td>' + esc(s.name) + '</td><td>' + esc(s.material) + '</td><td>' + esc(s.category) + '</td>' +
      '<td class="num">' + s.onHand + '</td><td class="num">' + s.reorderPoint + '</td>' +
      '<td class="num">' + money(s.unitCost) + '</td><td class="num">' + money(s.onHand * s.unitCost) + '</td>' +
      '<td>' + statusPill(s) + '</td>' +
      '<td><button type="button" class="small" data-edit="' + s.id + '">Edit</button> ' +
      '<button type="button" class="small danger" data-del="' + s.id + '">Delete</button></td></tr>';
  }).join('');
  $('inventoryBody').innerHTML = rows || '<tr><td colspan="10">No items match the current filters.</td></tr>';

  document.querySelectorAll('#inventoryTable th[data-sort]').forEach(function (th) {
    var k = th.getAttribute('data-sort');
    th.textContent = th.textContent.replace(/ [▲▼]$/, '');
    if (k === state.sortKey) th.textContent += state.sortDir === 1 ? ' ▲' : ' ▼';
  });
}

function fillSelect(sel, allLabel, options, current) {
  var html = '<option value="all">' + esc(allLabel) + '</option>' +
    options.map(function (o) {
      return '<option value="' + esc(o) + '"' + (o === current ? ' selected' : '') + '>' + esc(o) + '</option>';
    }).join('');
  /* Only touch the DOM when the options actually changed. Reassigning
     innerHTML on every render resets an open dropdown (the browser
     serialises `selected` as `selected=""`, so a naive string compare
     never matches) and steals focus while the user is filtering. */
  if (sel._fillHtml !== html) { sel._fillHtml = html; sel.innerHTML = html; }
}

/* ---------------- Forecasting ---------------- */

function getForecastSku() {
  return db.skus.find(function (s) { return s.id === state.forecastSkuId; }) || db.skus[0] || null;
}

function renderForecast() {
  var sku = getForecastSku();
  if (!sku) {
    /* Empty inventory: clear every piece of the previous SKU's output so
       nothing stale stays on screen. */
    $('forecastSku').innerHTML = '';
    $('forecastTitle').textContent = 'No items yet — add an SKU first.';
    $('forecastTable').querySelector('tbody').innerHTML = '';
    $('forecastTotal').textContent = '';
    $('reorderBox').innerHTML = '';
    var emptyCanvas = $('forecastChart');
    var emptyCtx = emptyCanvas.getContext('2d');
    emptyCtx.clearRect(0, 0, emptyCanvas.width || 600, emptyCanvas.height || 280);
    return;
  }
  state.forecastSkuId = sku.id; /* keep state in sync if the selected SKU vanished */
  var sel = $('forecastSku');
  sel.innerHTML = db.skus.map(function (s) {
    return '<option value="' + s.id + '"' + (s.id === state.forecastSkuId ? ' selected' : '') + '>' +
      esc(s.sku) + ' — ' + esc(s.name) + '</option>';
  }).join('');

  var f = forecastSeries(sku.demand, state.method, state.alpha);
  var total = f.reduce(function (a, b) { return a + b; }, 0);
  var nextMonths = nextMonthNames(3);

  $('forecastTitle').textContent = sku.sku + ' — ' + sku.name;
  $('forecastTable').querySelector('tbody').innerHTML = f.map(function (v, i) {
    return '<tr><td>' + nextMonths[i] + '</td><td class="num">' + v.toFixed(1) + '</td></tr>';
  }).join('');
  $('forecastTotal').textContent = total.toFixed(1);

  var calc = reorderCalc(sku, state.method, state.alpha);
  var so = stockoutInfo(sku);
  $('reorderBox').innerHTML =
    '<dt>Forecast demand (next month)</dt><dd>' + calc.monthly.toFixed(1) + ' units</dd>' +
    '<dt>Demand during lead time (' + sku.leadTimeDays + ' days)</dt><dd>' + calc.leadDemand.toFixed(1) + ' units</dd>' +
    '<dt>Safety stock (½ month of demand)</dt><dd>' + calc.safety + ' units</dd>' +
    '<dt>On hand now</dt><dd>' + sku.onHand + ' units</dd>' +
    '<dt>Recommended order quantity</dt><dd>' + calc.suggested + ' units' +
    '<span class="sub">Est. cost ' + money(calc.suggested * sku.unitCost) + ' · Supplier: ' + esc(sku.supplier) +
    ' · Lead time ' + sku.leadTimeDays + ' days</span></dd>' +
    '<dt>Projected stockout at recent demand</dt><dd>' + esc(so.label) + '</dd>';

  drawForecastChart(sku, f);
}

function nextMonthNames(n) {
  var out = [], d = new Date();
  for (var i = 1; i <= n; i++) {
    var m = new Date(d.getFullYear(), d.getMonth() + i, 1);
    out.push(MONTHS[m.getMonth()] + ' ' + m.getFullYear());
  }
  return out;
}

function drawForecastChart(sku, forecast) {
  var canvas = $('forecastChart');
  var ctx = canvas.getContext('2d');
  var dpr = window.devicePixelRatio || 1;
  var w = canvas.clientWidth || 600;
  var h = parseInt(canvas.getAttribute('height'), 10) || 280;
  canvas.width = w * dpr; canvas.height = h * dpr;
  canvas.style.height = h + 'px';
  ctx.scale(dpr, dpr);
  ctx.clearRect(0, 0, w, h);
  ctx.font = '11px -apple-system, "Segoe UI", Roboto, sans-serif';

  var hist = sku.demand;
  var all = hist.concat(forecast);
  var max = Math.max.apply(null, all.concat([1])) * 1.15;
  var left = 36, right = 8, top = 12, bottom = 24;
  var plotW = w - left - right, plotH = h - top - bottom;
  var n = all.length, slot = plotW / n, barW = Math.min(34, slot * 0.62);

  /* gridlines */
  ctx.strokeStyle = '#e5e9ef'; ctx.fillStyle = '#6b7280'; ctx.textAlign = 'right';
  for (var g = 0; g <= 4; g++) {
    var gy = top + plotH - (plotH * g / 4);
    ctx.beginPath(); ctx.moveTo(left, gy); ctx.lineTo(w - right, gy); ctx.stroke();
    ctx.fillText(String(Math.round(max * g / 4)), left - 6, gy + 4);
  }
  /* bars */
  for (var i = 0; i < n; i++) {
    var v = all[i];
    var bh = (v / max) * plotH;
    var x = left + i * slot + (slot - barW) / 2;
    var y = top + plotH - bh;
    ctx.fillStyle = i < hist.length ? '#2563eb' : '#d97706';
    ctx.fillRect(x, y, barW, bh);
    ctx.fillStyle = '#1f2937';
    ctx.textAlign = 'center';
    ctx.fillText(String(Math.round(v)), x + barW / 2, y - 4);
    var label = i < hist.length ? MONTHS[i] : nextMonthNames(3)[i - hist.length].split(' ')[0];
    ctx.fillStyle = '#6b7280';
    ctx.fillText(label, x + barW / 2, h - 8);
  }
  /* divider between actuals and forecast */
  var dx = left + hist.length * slot;
  ctx.strokeStyle = '#9ca3af'; ctx.setLineDash([4, 4]);
  ctx.beginPath(); ctx.moveTo(dx, top); ctx.lineTo(dx, top + plotH); ctx.stroke();
  ctx.setLineDash([]);
}

/* ---------------- Reorders ---------------- */

function renderReorders() {
  var low = db.skus.filter(function (s) { return stockStatus(s) !== 'ok'; })
    .sort(function (a, b) { return a.onHand - a.reorderPoint - (b.onHand - b.reorderPoint); });
  var totalCost = 0;
  var rows = low.map(function (s) {
    var calc = reorderCalc(s, 'ma', 0.3); /* reorder list uses the moving-average baseline */
    totalCost += calc.suggested * s.unitCost;
    return '<tr><td>' + esc(s.sku) + '</td><td>' + esc(s.name) + '</td>' +
      '<td class="num">' + s.onHand + '</td><td class="num">' + s.reorderPoint + '</td>' +
      '<td class="num"><strong>' + calc.suggested + '</strong></td>' +
      '<td class="num">' + money(calc.suggested * s.unitCost) + '</td>' +
      '<td>' + esc(s.supplier) + '</td><td class="num">' + s.leadTimeDays + ' days</td></tr>';
  }).join('');
  $('reorderBody').innerHTML = rows;
  $('reorderEmpty').hidden = low.length > 0;
  $('reorderSummary').textContent = low.length
    ? low.length + ' item' + (low.length === 1 ? '' : 's') + ' at or below reorder point. Suggested orders total ' + money(totalCost) + ' (moving-average forecast).'
    : 'Nothing at or below its reorder point.';
}

/* ---------------- Suppliers ---------------- */

function renderSuppliers() {
  $('supplierBody').innerHTML = db.suppliers.map(function (p) {
    return '<tr><td><strong>' + esc(p.name) + '</strong></td><td>' + esc(p.location) + '</td>' +
      '<td>' + esc(p.contact) + '</td><td>' + esc(p.phone) + '</td><td>' + esc(p.email) + '</td>' +
      '<td class="num">' + p.leadTimeDays + ' days</td><td>' + esc(p.materials) + '</td>' +
      '<td><button type="button" class="small" data-sup-edit="' + p.id + '">Edit</button> ' +
      '<button type="button" class="small danger" data-sup-del="' + p.id + '">Delete</button></td></tr>';
  }).join('') || '<tr><td colspan="8">No suppliers yet.</td></tr>';
}

/* ------------------------------------------------------------------ */
/* Modals: SKU + supplier forms                                        */
/* ------------------------------------------------------------------ */

function openModal(html) {
  $('modalBox').innerHTML = html;
  $('modalBackdrop').classList.remove('hidden');
}
function closeModal() {
  $('modalBackdrop').classList.add('hidden');
  $('modalBox').innerHTML = '';
}

/* Keep the SKU's current value in the list even when it is not one of the
   standard options (deleted supplier, custom material/category). Otherwise
   the select silently falls back to the first option and saving the form
   overwrites the value the user never touched. */
function optionsWithCurrent(list, current) {
  var opts = list.slice();
  if (current && opts.indexOf(current) === -1) opts.push(current);
  return opts;
}

function skuFormHtml(sku) {
  var isNew = !sku;
  var s = sku || { sku: '', name: '', material: 'Aluminum 5052-H32', category: 'Sheet', onHand: 0, reorderPoint: 0, unitCost: 0, supplier: db.suppliers[0] ? db.suppliers[0].name : '', leadTimeDays: 3, demand: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0] };
  var materials = optionsWithCurrent(['Aluminum 5052-H32', 'Aluminum 6061-T6', 'Mild Steel A36', 'Stainless 304', 'Copper C110', 'Brass C260'], s.material);
  var categories = optionsWithCurrent(['Sheet', 'Plate', 'Bracket', 'Panel', 'Bus Bar', 'Strap', 'Heat Sink'], s.category);
  var supNames = optionsWithCurrent(db.suppliers.map(function (p) { return p.name; }), s.supplier);
  var supOpts = supNames.map(function (name) {
    return '<option' + (name === s.supplier ? ' selected' : '') + '>' + esc(name) + '</option>';
  }).join('');
  return '<h2>' + (isNew ? 'Add SKU' : 'Edit SKU — ' + esc(s.sku)) + '</h2>' +
    '<form id="skuForm"><div class="form-grid">' +
    '<div class="field"><label for="f-sku">SKU code</label><input id="f-sku" required value="' + esc(s.sku) + '"' + (isNew ? '' : ' readonly') + '></div>' +
    '<div class="field"><label for="f-name">Item name</label><input id="f-name" required value="' + esc(s.name) + '"></div>' +
    '<div class="field"><label for="f-material">Material</label><select id="f-material">' +
      materials.map(function (m) { return '<option' + (m === s.material ? ' selected' : '') + '>' + esc(m) + '</option>'; }).join('') +
      '<option value="__other">Other…</option></select></div>' +
    '<div class="field"><label for="f-category">Category</label><select id="f-category">' +
      categories.map(function (c) { return '<option' + (c === s.category ? ' selected' : '') + '>' + esc(c) + '</option>'; }).join('') +
      '<option value="__other">Other…</option></select></div>' +
    '<div class="field"><label for="f-onhand">On hand (qty)</label><input id="f-onhand" type="number" min="0" step="1" required value="' + s.onHand + '"></div>' +
    '<div class="field"><label for="f-rop">Reorder point</label><input id="f-rop" type="number" min="0" step="1" required value="' + s.reorderPoint + '"></div>' +
    '<div class="field"><label for="f-cost">Unit cost ($)</label><input id="f-cost" type="number" min="0" step="0.01" required value="' + s.unitCost + '"></div>' +
    '<div class="field"><label for="f-lead">Lead time (days)</label><input id="f-lead" type="number" min="0" step="1" required value="' + s.leadTimeDays + '"></div>' +
    '<div class="field full"><label for="f-supplier">Supplier</label><select id="f-supplier">' + supOpts + '</select></div>' +
    '<div class="field full"><label for="f-demand">Monthly demand, last 12 months (comma-separated, oldest first)</label>' +
      '<textarea id="f-demand">' + s.demand.join(', ') + '</textarea></div>' +
    '</div>' +
    '<p class="form-error" id="formError"></p>' +
    '<div class="modal-actions"><button type="button" id="cancelBtn">Cancel</button>' +
    '<button type="submit" class="primary">' + (isNew ? 'Add SKU' : 'Save changes') + '</button></div></form>';
}

function openSkuForm(sku) {
  openModal(skuFormHtml(sku));
  var form = $('skuForm');
  $('cancelBtn').addEventListener('click', closeModal);

  /* "Other…" for material/category turns the select into a text prompt. */
  ['f-material', 'f-category'].forEach(function (id) {
    $(id).addEventListener('change', function (e) {
      if (e.target.value === '__other') {
        var v = window.prompt('Enter a custom value:');
        if (v && v.trim()) {
          var opt = document.createElement('option');
          opt.textContent = v.trim(); opt.selected = true;
          e.target.appendChild(opt);
        } else { e.target.selectedIndex = 0; }
      }
    });
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var err = $('formError');
    var demand = $('f-demand').value.split(',').map(function (x) { return Number(x.trim()); });
    if (demand.length !== 12 || demand.some(function (x) { return isNaN(x) || x < 0; })) {
      err.textContent = 'Demand must be exactly 12 non-negative numbers, comma-separated.';
      return;
    }
    var data = {
      sku: $('f-sku').value.trim(),
      name: $('f-name').value.trim(),
      material: $('f-material').value,
      category: $('f-category').value,
      onHand: Math.max(0, Math.round(Number($('f-onhand').value))),
      reorderPoint: Math.max(0, Math.round(Number($('f-rop').value))),
      unitCost: Math.max(0, Number($('f-cost').value)),
      supplier: $('f-supplier').value,
      leadTimeDays: Math.max(0, Math.round(Number($('f-lead').value))),
      demand: demand
    };
    if (!data.sku || !data.name) { err.textContent = 'SKU code and item name are required.'; return; }
    if (sku) {
      Object.assign(sku, data);
    } else {
      if (db.skus.some(function (x) { return x.sku.toLowerCase() === data.sku.toLowerCase(); })) {
        err.textContent = 'That SKU code already exists.';
        return;
      }
      data.id = uid('s');
      db.skus.push(data);
    }
    saveDb(db);
    closeModal();
    renderAll();
  });
}

function supplierFormHtml(p) {
  var isNew = !p;
  var s = p || { name: '', location: '', contact: '', phone: '', email: '', leadTimeDays: 3, materials: '' };
  return '<h2>' + (isNew ? 'Add supplier' : 'Edit supplier — ' + esc(s.name)) + '</h2>' +
    '<form id="supForm"><div class="form-grid">' +
    '<div class="field"><label for="p-name">Supplier name</label><input id="p-name" required value="' + esc(s.name) + '"></div>' +
    '<div class="field"><label for="p-loc">Location</label><input id="p-loc" value="' + esc(s.location) + '"></div>' +
    '<div class="field"><label for="p-contact">Contact person / desk</label><input id="p-contact" value="' + esc(s.contact) + '"></div>' +
    '<div class="field"><label for="p-phone">Phone</label><input id="p-phone" value="' + esc(s.phone) + '"></div>' +
    '<div class="field"><label for="p-email">Email</label><input id="p-email" type="email" value="' + esc(s.email) + '"></div>' +
    '<div class="field"><label for="p-lead">Lead time (days)</label><input id="p-lead" type="number" min="0" step="1" required value="' + s.leadTimeDays + '"></div>' +
    '<div class="field full"><label for="p-mat">Materials / services</label><input id="p-mat" value="' + esc(s.materials) + '"></div>' +
    '</div>' +
    '<p class="form-error" id="formError"></p>' +
    '<div class="modal-actions"><button type="button" id="cancelBtn">Cancel</button>' +
    '<button type="submit" class="primary">' + (isNew ? 'Add supplier' : 'Save changes') + '</button></div></form>';
}

function openSupplierForm(p) {
  openModal(supplierFormHtml(p));
  $('cancelBtn').addEventListener('click', closeModal);
  $('supForm').addEventListener('submit', function (e) {
    e.preventDefault();
    var data = {
      name: $('p-name').value.trim(),
      location: $('p-loc').value.trim(),
      contact: $('p-contact').value.trim(),
      phone: $('p-phone').value.trim(),
      email: $('p-email').value.trim(),
      leadTimeDays: Math.max(0, Math.round(Number($('p-lead').value))),
      materials: $('p-mat').value.trim()
    };
    if (!data.name) { $('formError').textContent = 'Supplier name is required.'; return; }
    if (p) Object.assign(p, data);
    else { data.id = uid('p'); db.suppliers.push(data); }
    saveDb(db);
    closeModal();
    renderAll();
  });
}

/* ------------------------------------------------------------------ */
/* Export / import / reset                                             */
/* ------------------------------------------------------------------ */

function exportInventoryCsv() {
  var header = ['SKU', 'Item', 'Material', 'Category', 'On hand', 'Reorder point', 'Unit cost', 'Value', 'Supplier', 'Lead time (days)', 'Status'];
  var lines = [header.map(csvCell).join(',')];
  db.skus.forEach(function (s) {
    lines.push([s.sku, s.name, s.material, s.category, s.onHand, s.reorderPoint, s.unitCost.toFixed(2),
      (s.onHand * s.unitCost).toFixed(2), s.supplier, s.leadTimeDays, stockStatus(s)].map(csvCell).join(','));
  });
  download('shopstock-inventory.csv', lines.join('\n'), 'text/csv;charset=utf-8');
}

function exportReordersCsv() {
  var header = ['SKU', 'Item', 'On hand', 'Reorder point', 'Suggested order', 'Est. cost', 'Supplier', 'Lead time (days)'];
  var lines = [header.map(csvCell).join(',')];
  db.skus.filter(function (s) { return stockStatus(s) !== 'ok'; }).forEach(function (s) {
    var calc = reorderCalc(s, 'ma', 0.3);
    lines.push([s.sku, s.name, s.onHand, s.reorderPoint, calc.suggested,
      (calc.suggested * s.unitCost).toFixed(2), s.supplier, s.leadTimeDays].map(csvCell).join(','));
  });
  download('shopstock-reorder-list.csv', lines.join('\n'), 'text/csv;charset=utf-8');
}

function exportJson() {
  download('shopstock-data.json', JSON.stringify(db, null, 2), 'application/json;charset=utf-8');
}

function isFiniteNumber(x) { return typeof x === 'number' && isFinite(x); }

/* Strict shape check for imports: a file missing numeric fields (or with
   non-numeric ones) would otherwise render as $NaN and crash CSV export
   on .toFixed(). Reject it with the friendly error instead. */
function validImport(parsed) {
  if (!parsed || !Array.isArray(parsed.skus) || !Array.isArray(parsed.suppliers)) return false;
  for (var i = 0; i < parsed.skus.length; i++) {
    var s = parsed.skus[i];
    if (!s || typeof s.id !== 'string' || typeof s.sku !== 'string' || !s.sku ||
        typeof s.name !== 'string' || typeof s.material !== 'string' ||
        typeof s.category !== 'string' || typeof s.supplier !== 'string') return false;
    if (!isFiniteNumber(s.onHand) || !isFiniteNumber(s.reorderPoint) ||
        !isFiniteNumber(s.unitCost) || !isFiniteNumber(s.leadTimeDays)) return false;
    if (!Array.isArray(s.demand) || s.demand.length !== 12) return false;
    for (var j = 0; j < 12; j++) {
      if (!isFiniteNumber(s.demand[j]) || s.demand[j] < 0) return false;
    }
  }
  for (var k = 0; k < parsed.suppliers.length; k++) {
    var p = parsed.suppliers[k];
    if (!p || typeof p.id !== 'string' || typeof p.name !== 'string' || !p.name) return false;
    if (!isFiniteNumber(p.leadTimeDays)) return false;
  }
  return true;
}

function importJsonFile(file) {
  var reader = new FileReader();
  reader.onload = function () {
    try {
      var parsed = JSON.parse(reader.result);
      if (!validImport(parsed)) {
        throw new Error('bad shape');
      }
      db = parsed;
      state.forecastSkuId = db.skus.length ? db.skus[0].id : null;
      saveDb(db);
      renderAll();
      window.alert('Imported ' + db.skus.length + ' SKUs and ' + db.suppliers.length + ' suppliers.');
    } catch (e) {
      window.alert('Could not import that file. It must be a ShopStock JSON export with 12 months of demand per SKU.');
    }
  };
  reader.readAsText(file);
}

/* ------------------------------------------------------------------ */
/* Wiring                                                              */
/* ------------------------------------------------------------------ */

function init() {
  document.querySelectorAll('.nav-btn').forEach(function (b) {
    b.addEventListener('click', function () { showView(b.getAttribute('data-view')); });
  });

  $('searchInput').addEventListener('input', function (e) { state.search = e.target.value; renderInventory(); });
  $('materialFilter').addEventListener('change', function (e) { state.materialFilter = e.target.value; renderInventory(); });
  $('categoryFilter').addEventListener('change', function (e) { state.categoryFilter = e.target.value; renderInventory(); });
  $('statusFilter').addEventListener('change', function (e) { state.statusFilter = e.target.value; renderInventory(); });
  $('addSkuBtn').addEventListener('click', function () { openSkuForm(null); });

  document.querySelectorAll('#inventoryTable th[data-sort]').forEach(function (th) {
    th.addEventListener('click', function () {
      var k = th.getAttribute('data-sort');
      if (state.sortKey === k) state.sortDir = -state.sortDir;
      else { state.sortKey = k; state.sortDir = 1; }
      renderInventory();
    });
  });

  $('inventoryBody').addEventListener('click', function (e) {
    var editBtn = e.target.closest('[data-edit]');
    var delBtn = e.target.closest('[data-del]');
    var row = e.target.closest('tr[data-id]');
    if (editBtn) {
      var sku = db.skus.find(function (s) { return s.id === editBtn.getAttribute('data-edit'); });
      if (sku) openSkuForm(sku);
      return;
    }
    if (delBtn) {
      var target = db.skus.find(function (s) { return s.id === delBtn.getAttribute('data-del'); });
      if (target && window.confirm('Delete ' + target.sku + ' — ' + target.name + '? This cannot be undone.')) {
        db.skus = db.skus.filter(function (s) { return s.id !== target.id; });
        if (state.forecastSkuId === target.id) state.forecastSkuId = db.skus.length ? db.skus[0].id : null;
        saveDb(db);
        renderAll();
      }
      return;
    }
    if (row) {
      state.forecastSkuId = row.getAttribute('data-id');
      showView('forecast');
    }
  });

  $('forecastSku').addEventListener('change', function (e) { state.forecastSkuId = e.target.value; renderForecast(); });
  document.querySelectorAll('input[name="method"]').forEach(function (r) {
    r.addEventListener('change', function () { state.method = r.value; renderForecast(); });
  });
  $('alphaRange').addEventListener('input', function (e) {
    state.alpha = Number(e.target.value);
    $('alphaVal').textContent = state.alpha.toFixed(2);
    if (state.method === 'es') renderForecast();
  });

  $('exportReordersBtn').addEventListener('click', exportReordersCsv);
  $('addSupplierBtn').addEventListener('click', function () { openSupplierForm(null); });
  $('supplierBody').addEventListener('click', function (e) {
    var editBtn = e.target.closest('[data-sup-edit]');
    var delBtn = e.target.closest('[data-sup-del]');
    if (editBtn) {
      var p = db.suppliers.find(function (x) { return x.id === editBtn.getAttribute('data-sup-edit'); });
      if (p) openSupplierForm(p);
    } else if (delBtn) {
      var target = db.suppliers.find(function (x) { return x.id === delBtn.getAttribute('data-sup-del'); });
      if (target && window.confirm('Delete supplier ' + target.name + '? SKUs that list this supplier will keep the name as text.')) {
        db.suppliers = db.suppliers.filter(function (x) { return x.id !== target.id; });
        saveDb(db);
        renderAll();
      }
    }
  });

  $('exportCsvBtn').addEventListener('click', exportInventoryCsv);
  $('exportJsonBtn').addEventListener('click', exportJson);
  $('importJsonBtn').addEventListener('click', function () { $('importFile').click(); });
  $('importFile').addEventListener('change', function (e) {
    if (e.target.files && e.target.files[0]) importJsonFile(e.target.files[0]);
    e.target.value = '';
  });
  $('resetBtn').addEventListener('click', function () {
    if (window.confirm('Reset all data back to the seeded demo data? Your changes will be lost.')) {
      db = seedData();
      state.forecastSkuId = db.skus.length ? db.skus[0].id : null;
      saveDb(db);
      renderAll();
    }
  });

  $('modalBackdrop').addEventListener('click', function (e) {
    if (e.target === $('modalBackdrop')) closeModal();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeModal();
  });

  window.addEventListener('resize', function () {
    if (state.view === 'dashboard') drawValueChart();
    if (state.view === 'forecast') renderForecast();
  });

  renderAll();
}

document.addEventListener('DOMContentLoaded', init);
