/* =====================================================================
   BÜYÜME & KIYASLAMA
   - Portföyün her günkü değeri gerçek kapanış fiyatları ve o günün kuruyla hesaplanır.
   - Getiri "zaman ağırlıklı"dır: yatırılan/çekilen para kazanç gibi görünmez.
   - Geçmiş fiyatlar cihazda (IndexedDB) saklanır, günde bir kez yenilenir.
   ===================================================================== */
const GROWTH_RANGES = {
  '1mo': { days: 30, label: 'Son 1 ay' },
  '3mo': { days: 91, label: 'Son 3 ay' },
  '6mo': { days: 182, label: 'Son 6 ay' },
  '1y': { days: 365, label: 'Son 1 yıl' },
  ALL: { days: null, label: 'İlk işlemden beri' }
};
const GROWTH_MAX_BENCH = 3;
const PORTFOLIO_COLOR = '#338ced';
// Renk kıyasa aittir; seçim değişince değişmez
const BENCHMARKS = {
  GOLD:    { sym: 'GC=F',     label: 'Altın',    color: '#d28e05' },
  TUFE:    { sym: null,       label: 'TÜFE',     color: '#e24d8b' },
  SP500:   { sym: '^GSPC',    label: 'S&P 500',  color: '#00a888' },
  NASDAQ:  { sym: '^IXIC',    label: 'NASDAQ',   color: '#9887ef' },
  BIST100: { sym: 'XU100.IS', label: 'BIST 100', color: '#e76624' },
  BIST30:  { sym: 'XU030.IS', label: 'BIST 30',  color: '#eb6263' },
  USD:     { sym: 'TRY=X',    label: 'Dolar',    color: '#0aac23' }
};

/* ---------------- GÜN YARDIMCILARI ---------------- */
const DAY_MS = 86400000;
const dayToMs = d => Date.parse(d + 'T00:00:00Z');
const msToDay = ms => new Date(ms).toISOString().slice(0, 10);
const addDays = (d, n) => msToDay(dayToMs(d) + n * DAY_MS);

function dayList(from, to) {
  const out = [];
  for (let ms = dayToMs(from), end = dayToMs(to); ms <= end; ms += DAY_MS) out.push(msToDay(ms));
  return out;
}

// [gün, değer] noktalarını günlere yay; tatil günlerinde son bilinen değer sürer, ilk noktadan önce null
function fillDays(days, points) {
  const out = new Array(days.length).fill(null);
  let j = 0, last = null;
  days.forEach((d, i) => {
    while (j < points.length && points[j][0] <= d) last = points[j++][1];
    out[i] = last;
  });
  return out;
}

// Geçmişi bulunamayan varlık: bilinen fiyatlar arasını doğrusal tahmin et
function interpolateDays(days, anchors) {
  if (!anchors.length) return new Array(days.length).fill(null);
  let j = 0;
  return days.map(d => {
    while (j + 1 < anchors.length && anchors[j + 1][0] <= d) j++;
    const [d0, v0] = anchors[j];
    const next = anchors[j + 1];
    if (d <= d0 || !next) return v0;
    return v0 + (next[1] - v0) * ((dayToMs(d) - dayToMs(d0)) / (dayToMs(next[0]) - dayToMs(d0)));
  });
}

/* ---------------- GEÇMİŞ FİYAT DEPOSU ---------------- */
let _histDb = null;
function histDb() {
  if (!_histDb) {
    _histDb = new Promise((resolve, reject) => {
      const rq = indexedDB.open('yatirim_defteri_gecmis', 1);
      rq.onupgradeneeded = () => rq.result.createObjectStore('h');
      rq.onsuccess = () => resolve(rq.result);
      rq.onerror = () => reject(rq.error);
    });
  }
  return _histDb;
}
async function histStore(mode, fn) {
  try {
    const db = await histDb();
    return await new Promise((resolve, reject) => {
      const rq = fn(db.transaction('h', mode).objectStore('h'));
      rq.onsuccess = () => resolve(rq.result);
      rq.onerror = () => reject(rq.error);
    });
  } catch (e) {
    return null; // gizli sekme vb.: depo olmadan da çalışır
  }
}

async function fetchYahooDaily(sym, from) {
  const p1 = Math.floor(dayToMs(from) / 1000);
  const p2 = Math.floor(Date.now() / 1000);
  const url = `https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(sym)}?period1=${p1}&period2=${p2}&interval=1d`;
  const r = (await fetchWithCorsFallback(url))?.chart?.result?.[0];
  const closes = r?.indicators?.quote?.[0]?.close || [];
  const off = r?.meta?.gmtoffset || 0;
  const byDay = new Map();
  (r?.timestamp || []).forEach((t, i) => {
    if (closes[i] > 0) byDay.set(msToDay((t + off) * 1000), closes[i]);
  });
  if (!byDay.size) return null;
  let pts = [...byDay];
  if (sym.endsWith('=X')) {
    // Kur verisindeki tek günlük hatalı sıçramaları at
    pts = pts.filter((p, i) => {
      const a = pts[i - 1]?.[1], b = pts[i + 1]?.[1];
      return !(a && b && Math.abs(p[1] / a - 1) > 0.15 && Math.abs(b / a - 1) < 0.05);
    });
  }
  return { curr: sym.endsWith('.IS') ? 'TRY' : (r.meta.currency || 'USD'), pts };
}

async function fetchBinanceDaily(sym, from) {
  const pts = [];
  let start = dayToMs(from);
  for (let page = 0; page < 5; page++) {
    const rows = await fetchJSONDirect(`https://data-api.binance.vision/api/v3/klines?symbol=${encodeURIComponent(sym)}USDT&interval=1d&limit=1000&startTime=${start}`, 10000);
    if (!Array.isArray(rows) || !rows.length) break;
    rows.forEach(k => pts.push([msToDay(k[0]), parseFloat(k[4])]));
    if (rows.length < 1000) break;
    start = rows[rows.length - 1][0] + DAY_MS;
  }
  return pts.length ? { curr: 'USD', pts } : null;
}

async function fetchCryptoDaily(sym, from) {
  if (STABLECOINS.has(sym)) return { curr: 'USD', pts: [[from, 1]] };
  const b = await fetchBinanceDaily(sym, from);
  if (b) return b;
  const y = await fetchYahooDaily(`${sym}-USD`, from);
  // Yahoo'da aynı sembolü başka bir coin kullanabiliyor; canlı fiyatla uyuşmuyorsa kullanma
  const live = state.pricesUSD[sym];
  if (y && live > 0 && Math.abs(y.pts[y.pts.length - 1][1] / live - 1) > 0.25) return null;
  return y;
}

const growthHist = {};     // anahtar -> { day, from, curr, pts }
const growthPending = {};  // anahtar -> Promise
const growthFailed = {};   // anahtar -> son başarısız deneme (ms)

function loadHistory(key, from) {
  const today = localDateStr();
  const fresh = h => h && h.from <= from && h.day === today;
  if (fresh(growthHist[key])) return Promise.resolve(growthHist[key]);
  if (growthPending[key]) return growthPending[key];
  growthPending[key] = (async () => {
    const saved = await histStore('readonly', s => s.get(key));
    if (fresh(saved)) return (growthHist[key] = saved);
    const data = key.startsWith('C:')
      ? await fetchCryptoDaily(key.slice(2), from)
      : await fetchYahooDaily(key.slice(2), from);
    if (data) {
      const entry = { ...data, day: today, from };
      histStore('readwrite', s => s.put(entry, key));
      delete growthFailed[key];
      return (growthHist[key] = entry);
    }
    growthFailed[key] = Date.now();
    // Çevrimdışıysa eski kayıt hiç yoktan iyidir
    if (saved && saved.from <= from) growthHist[key] = saved;
    return growthHist[key] || null;
  })().catch(() => { growthFailed[key] = Date.now(); return null; })
    .finally(() => { delete growthPending[key]; });
  return growthPending[key];
}

// O günün (tatilse önceki günün) EUR/USD kuru; geçmiş henüz yüklenmediyse null
function historicalEurUsd(date) {
  const pts = growthHist['Y:EURUSD=X']?.pts;
  if (!pts || date >= localDateStr()) return null;
  let lo = 0, hi = pts.length - 1, hit = null;
  while (lo <= hi) {
    const mid = (lo + hi) >> 1;
    if (pts[mid][0] <= date) { hit = pts[mid][1]; lo = mid + 1; } else hi = mid - 1;
  }
  return hit;
}

// İşlemdeki varlığın geçmiş anahtarı; kaynağı yoksa null (TEFAS fonları)
function historyKey(symbol, category) {
  if (category === 'CRYPTO') return `C:${symbol}`;
  if (category === 'TOKENIZED' && typeof tokenizedUnderlying === 'function') return `Y:${tokenizedUnderlying(symbol)}`;
  if (category === 'METAL') return METAL_YAHOO[symbol] ? `Y:${METAL_YAHOO[symbol]}` : null;
  if (category === 'FOREX') return symbol === 'USD' ? null : `Y:${symbol}USD=X`;
  if (category === 'BIST' && !symbol.endsWith('.IS')) return null;
  return `Y:${symbol}`;
}

/* ---------------- HESAP ---------------- */
/**
 * Günlük portföy serisi. Yan etkisi yoktur.
 * txs: tarihe göre sıralı işlemler; priceUSD[sym]: günlere yayılmış USD fiyat (null olabilir)
 * usdTry / eurUsd: günlük kurlar; curr: TRY | USD | EUR
 * Alışlar gün başında, satış ve temettüler gün sonunda sayılır:
 *   günlük çarpan = (kapanış değeri + satış + temettü) / (önceki değer + alış)
 */
function computeDailyPortfolio({ days, txs, priceUSD, usdTry, eurUsd, curr }) {
  const qty = {}, lastUnit = {};
  const value = [], net = [], index = [];
  let prev = 0, idx = 1, netSum = 0, k = 0;
  days.forEach((d, i) => {
    const conv = curr === 'TRY' ? usdTry[i] : curr === 'EUR' ? 1 / eurUsd[i] : 1;
    let inflow = 0, outflow = 0;
    while (k < txs.length && txs[k].date <= d) {
      const t = txs[k++];
      // TL işlemin TL tutarı kesindir; diğerleri o günün kuruyla çevrilir
      let amt = t.totalUSD * (curr === 'TRY' && t.tradeCurrency === 'TRY' && t.fxAtTrade > 0 ? t.fxAtTrade : conv);
      if (t.unitUSD > 0 && t.type !== 'DIVIDEND') lastUnit[t.symbol] = t.unitUSD;
      if (t.type === 'BUY') {
        qty[t.symbol] = (qty[t.symbol] || 0) + t.qty;
        inflow += amt;
      } else if (t.type === 'SELL') {
        const sold = Math.min(qty[t.symbol] || 0, t.qty);
        amt *= t.qty > 0 ? sold / t.qty : 0;
        qty[t.symbol] = (qty[t.symbol] || 0) - sold;
        outflow += amt;
      } else if (t.type === 'DIVIDEND') {
        outflow += amt;
      }
    }
    let v = 0;
    for (const s in qty) {
      if (qty[s] > 1e-9) v += qty[s] * (priceUSD[s]?.[i] ?? lastUnit[s] ?? 0) * conv;
    }
    const base = prev + inflow;
    if (base > 1e-9) idx *= (v + outflow) / base;
    netSum += inflow - outflow;
    value.push(v);
    net.push(netSum);
    index.push(idx);
    prev = v;
  });
  return { value, net, index };
}

function growthView() {
  const g = state.growthView || {};
  return {
    tf: GROWTH_RANGES[g.tf] ? g.tf : 'ALL',
    mode: g.mode === 'VALUE' ? 'VALUE' : 'RETURN',
    benches: (Array.isArray(g.benches) ? g.benches : ['GOLD', 'TUFE']).filter(b => BENCHMARKS[b]).slice(0, GROWTH_MAX_BENCH)
  };
}

function setGrowthView(patch) {
  state.growthView = { ...growthView(), ...patch };
  saveState();
  renderGrowthChart();
}

// Gerekli geçmiş verilerin anahtarları
function growthKeys(txs, benches) {
  const keys = new Set(['Y:TRY=X', 'Y:EURUSD=X']);
  txs.forEach(t => { const k = historyKey(t.symbol, t.category); if (k) keys.add(k); });
  benches.forEach(b => { if (BENCHMARKS[b].sym) keys.add(`Y:${BENCHMARKS[b].sym}`); });
  // Yurt dışı borsada işlem gören varlıkların para birimi
  [...keys].forEach(k => {
    const c = growthHist[k]?.curr;
    if (c && !['USD', 'TRY', 'EUR'].includes(c)) keys.add(`Y:${c.toUpperCase()}USD=X`);
  });
  return [...keys];
}

// Eldeki geçmiş verilerle ekrandaki seriyi kur
function buildGrowthSeries(txs, view) {
  const today = localDateStr();
  const first = txs[0].date;
  const end = txs.reduce((m, t) => (t.date > m ? t.date : m), today);
  const days = dayList(first, end);
  const n = days.length;
  const curr = state.displayCurrency;
  const estimated = new Set();
  const withLive = (arr, live) => { if (live > 0) for (let i = n - 1; i >= 0 && days[i] >= today; i--) arr[i] = live; return arr; };
  const firstKnown = arr => arr.find(v => v != null);

  const fxHist = growthHist['Y:TRY=X'];
  let usdTry;
  if (fxHist) {
    usdTry = fillDays(days, fxHist.pts);
    const f = firstKnown(usdTry) || state.usdTry;
    usdTry = usdTry.map(v => v ?? f);
  } else {
    usdTry = interpolateDays(days, [...txs.filter(t => t.fxAtTrade > 0).map(t => [t.date, t.fxAtTrade]), [today, state.usdTry]]);
    estimated.add('kur');
  }
  withLive(usdTry, state.usdTry);
  let eurUsd = growthHist['Y:EURUSD=X'] ? fillDays(days, growthHist['Y:EURUSD=X'].pts) : new Array(n).fill(null);
  const e0 = firstKnown(eurUsd) || state.pricesUSD.EUR || 1;
  eurUsd = withLive(eurUsd.map(v => v ?? e0), state.pricesUSD.EUR);

  // Yerel para birimindeki geçmişi USD'ye çevir; çevrilemiyorsa null
  const toUSD = hist => {
    const px = fillDays(days, hist.pts);
    const c = hist.curr;
    if (c === 'USD') return px;
    if (c === 'TRY') return px.map((v, i) => (v == null ? null : v / usdTry[i]));
    if (c === 'EUR') return px.map((v, i) => (v == null ? null : v * eurUsd[i]));
    const h = growthHist[`Y:${c.toUpperCase()}USD=X`];
    if (!h) return null;
    const rate = fillDays(days, h.pts);
    const div = c === 'GBp' ? 100 : 1;
    return px.map((v, i) => (v == null || rate[i] == null ? null : (v * rate[i]) / div));
  };

  const priceUSD = {};
  const bySym = {};
  txs.forEach(t => (bySym[t.symbol] = bySym[t.symbol] || []).push(t));
  Object.entries(bySym).forEach(([sym, list]) => {
    const cat = list[0].category;
    const live = state.pricesUSD[sym];
    if (cat === 'FOREX' && sym === 'USD') { priceUSD[sym] = new Array(n).fill(1); return; }
    const hist = growthHist[historyKey(sym, cat)];
    let px = hist ? toUSD(hist) : null;
    if (px) {
      if (sym === 'GAU' || sym === 'XAG') px = px.map(v => (v == null ? null : v / 31.1034768));
    } else {
      estimated.add(sym.replace('.IS', ''));
      // TL varlıkları TL fiyatı üzerinden tahmin et ki kur hareketi fona yazılmasın
      const inTry = cat === 'BIST';
      const anchors = list.filter(t => t.unitUSD > 0 && t.type !== 'DIVIDEND').map(t => [t.date, t.unitUSD * (inTry ? (t.fxAtTrade || state.usdTry) : 1)]);
      if (live > 0) anchors.push([today, live * (inTry ? state.usdTry : 1)]);
      px = interpolateDays(days, anchors);
      if (inTry) px = px.map((v, i) => (v == null ? null : v / usdTry[i]));
    }
    priceUSD[sym] = withLive(px, live);
  });

  const port = computeDailyPortfolio({ days, txs, priceUSD, usdTry, eurUsd, curr });

  // Seçilen dönem: başlangıç gününün kapanışı taban alınır
  const span = GROWTH_RANGES[view.tf].days;
  const start = span == null ? 0 : Math.max(0, days.indexOf(addDays(today, -span)));
  const wholeLife = start === 0;
  const conv = i => (curr === 'TRY' ? usdTry[i] : curr === 'EUR' ? 1 / eurUsd[i] : 1);
  const pct = (arr, base) => arr.slice(start).map(v => (v != null && base > 0 ? (v / base - 1) * 100 : null));

  const series = [{ key: 'PORT', label: 'Portföy', color: PORTFOLIO_COLOR, data: pct(port.index, wholeLife ? 1 : port.index[start]) }];
  const missing = [];
  view.benches.forEach(b => {
    const cfg = BENCHMARKS[b];
    let arr = null;
    if (b === 'TUFE') {
      const yearly = 1 + (Number(state.inflationAnnualPct) || 0) / 100;
      arr = days.map((d, i) => (Math.pow(yearly, i / 365.25) / usdTry[i]) * conv(i));
    } else if (b === 'USD') {
      arr = days.map((d, i) => conv(i));
    } else {
      const hist = growthHist[`Y:${cfg.sym}`];
      const px = hist ? toUSD(hist) : null;
      if (px) arr = px.map((v, i) => (v == null ? null : v * conv(i)));
    }
    const baseVal = arr ? arr.slice(start).find(v => v != null) : null;
    if (baseVal > 0) series.push({ key: b, label: cfg.label, color: cfg.color, data: pct(arr, baseVal) });
    else missing.push(cfg.label);
  });

  // İleri performans metrikleri (seyreltilmemiş tam günlük seri üzerinden)
  const rawDays = days.slice(start);
  const rawIdx = port.index.slice(start);
  const baseIdx = wholeLife ? 1 : rawIdx[0];
  const endIdx = rawIdx[rawIdx.length - 1];
  const elapsedDays = rawDays.length > 1
    ? Math.max(0, Math.round((dayToMs(rawDays[rawDays.length - 1]) - dayToMs(rawDays[0])) / DAY_MS))
    : 0;
  const totalRatio = baseIdx > 0 ? endIdx / baseIdx : null;
  const cagr = (elapsedDays >= 30 && totalRatio != null)
    ? (totalRatio > 0 ? (Math.pow(totalRatio, 365.25 / elapsedDays) - 1) * 100 : -100)
    : null;
  let peak = baseIdx > 0 ? baseIdx : 0;
  let maxDd = 0, ddTroughDay = null;
  let bestDay = null, worstDay = null;
  rawIdx.forEach((v, idx) => {
    if (v > peak) {
      peak = v;
    } else if (peak > 0) {
      const dd = (v / peak - 1) * 100;
      if (dd < maxDd) { maxDd = dd; ddTroughDay = rawDays[idx]; }
    }
    const prevI = idx === 0 ? (wholeLife ? 1 : null) : rawIdx[idx - 1];
    if (prevI > 0) {
      const r = (v / prevI - 1) * 100;
      if (Math.abs(r) > 1e-6) {
        if (!bestDay || r > bestDay.pct) bestDay = { pct: r, day: rawDays[idx] };
        if (!worstDay || r < worstDay.pct) worstDay = { pct: r, day: rawDays[idx] };
      }
    }
  });
  const metrics = { elapsedDays, cagr, maxDd, ddTroughDay, bestDay, worstDay };

  // Uzun dönemlerde noktaları seyrelt; son gün her zaman kalır
  const len = n - start;
  const step = Math.max(1, Math.ceil(len / 200));
  const keep = [];
  for (let i = len - 1; i >= 0; i -= step) keep.unshift(i);
  if (keep[0] !== 0) keep.unshift(0);
  const pick = a => keep.map(i => a[i]);
  return {
    days: pick(days.slice(start)),
    series: series.map(s => ({ ...s, data: pick(s.data) })),
    value: pick(port.value.slice(start)),
    net: pick(port.net.slice(start)),
    metrics,
    estimated: [...estimated],
    missing,
    shortened: span != null && wholeLife && len - 1 < span
  };
}

/* ---------------- GÖRÜNÜM ---------------- */
const fmtPct = v => `${v < 0 ? '-' : '+'}%${Math.abs(v).toLocaleString('tr-TR', { minimumFractionDigits: 1, maximumFractionDigits: 1 })}`;
const fmtDay = d => new Date(d + 'T12:00:00').toLocaleDateString('tr-TR', { day: 'numeric', month: 'short', year: 'numeric' });
const fmtShortDay = (d, withYear) => new Date(d + 'T12:00:00').toLocaleDateString('tr-TR', withYear ? { day: 'numeric', month: 'short', year: '2-digit' } : { day: 'numeric', month: 'short' });

function renderGrowthMetrics(metrics) {
  const box = document.getElementById('growthMetricsGrid');
  if (!box || !metrics) return;
  const withYr = metrics.elapsedDays > 330;
  const card = (label, val, valCls, sub, title = '') => `
    <div class="bg-[#0d1117] px-2.5 py-2 rounded-lg border border-[#1e2636]"${title ? ` title="${esc(title)}"` : ''}>
      <div class="text-[10px] text-slate-400 truncate">${esc(label)}</div>
      <div class="mono font-bold text-xs mt-0.5 ${valCls}">${val}</div>
      <div class="text-[10px] text-slate-500 mono mt-0.5 truncate">${esc(sub)}</div>
    </div>`;

  const cagrVal = metrics.cagr == null ? '—' : fmtPct(metrics.cagr);
  const cagrCls = metrics.cagr == null ? 'text-slate-400' : metrics.cagr >= 0 ? 'text-emerald-400' : 'text-rose-400';
  const cagrSub = metrics.cagr == null ? `${metrics.elapsedDays} gün (<30g)` : 'yıllık bileşik';

  const hasDd = metrics.maxDd < -0.05 && metrics.ddTroughDay;
  const ddVal = hasDd ? fmtPct(metrics.maxDd) : '%0,0';
  const ddCls = hasDd ? 'text-rose-400' : 'text-emerald-400';
  const ddSub = hasDd ? `Dip: ${fmtShortDay(metrics.ddTroughDay, withYr)}` : 'Düşüş yok';

  const bestVal = metrics.bestDay ? fmtPct(metrics.bestDay.pct) : '—';
  const bestCls = metrics.bestDay ? (metrics.bestDay.pct >= 0 ? 'text-emerald-400' : 'text-rose-400') : 'text-slate-400';
  const bestSub = metrics.bestDay ? fmtShortDay(metrics.bestDay.day, withYr) : 'Veri yok';

  const worstVal = metrics.worstDay ? fmtPct(metrics.worstDay.pct) : '—';
  const worstCls = metrics.worstDay ? (metrics.worstDay.pct >= 0 ? 'text-emerald-400' : 'text-rose-400') : 'text-slate-400';
  const worstSub = metrics.worstDay ? fmtShortDay(metrics.worstDay.day, withYr) : 'Veri yok';

  box.innerHTML =
    card('Yıllık Ort. (CAGR)', cagrVal, cagrCls, cagrSub, 'Seçili dönem getirisinin yıllıklandırılmış bileşik oranı (en az 30 gün gerekir)')
    + card('Maks. Düşüş', ddVal, ddCls, ddSub, 'Dönem içinde zirveden dibe yaşanan en büyük geri çekilme (Max Drawdown)')
    + card('En İyi Gün', bestVal, bestCls, bestSub, 'Seçili dönemdeki en yüksek tek günlük getiri')
    + card('En Kötü Gün', worstVal, worstCls, worstSub, 'Seçili dönemdeki en düşük tek günlük getiri');
}

function growthSummaryText(model) {
  const last = s => s.data[s.data.length - 1];
  const me = last(model.series[0]);
  if (me == null) return '';
  const beat = [], behind = [], even = [];
  model.series.slice(1).forEach(s => {
    const v = last(s);
    if (v == null) return;
    const diff = me - v;
    (Math.abs(diff) < 0.05 ? even : diff > 0 ? beat : behind).push(s.label);
  });
  return [
    beat.length ? `Geçtiğin: ${beat.join(', ')}` : '',
    behind.length ? `Gerisinde kaldığın: ${behind.join(', ')}` : '',
    even.length ? `Başa baş: ${even.join(', ')}` : ''
  ].filter(Boolean).join(' • ');
}

// Tablo, grafikte üzerinde durulan günü gösterir (varsayılan: son gün)
function renderGrowthTable(model, mode, at) {
  const i = at == null ? model.days.length - 1 : at;
  document.getElementById('growthTableDate').textContent = fmtDay(model.days[i]);
  const row = (color, name, val, extra, strong) => `
    <div class="growth-row${mode === 'VALUE' ? ' growth-row-value' : ''}">
      <span class="growth-key" style="background:${color}"></span>
      <span class="truncate ${strong ? 'font-semibold text-white' : 'text-slate-300'}">${esc(name)}</span>
      <span class="mono text-right ${strong ? 'font-semibold text-white' : 'text-slate-200'}">${val}</span>
      ${mode === 'VALUE' ? '' : `<span class="mono text-right text-slate-400">${extra}</span>`}
    </div>`;
  const box = document.getElementById('growthTable');
  if (mode === 'VALUE') {
    const money = v => (state.privacyMode ? '•••••' : formatRawCurrency(v, state.displayCurrency));
    const diff = model.value[i] - model.net[i];
    document.getElementById('growthTableHint').textContent = 'tutar';
    box.innerHTML = row(PORTFOLIO_COLOR, 'Portföy değeri', money(model.value[i]), '', true)
      + row('#94a3b8', 'Net yatırılan', money(model.net[i]), '')
      + row('transparent', 'Fark', (diff > 0 && !state.privacyMode ? '+' : '') + money(diff), '');
    return;
  }
  const me = model.series[0].data[i];
  document.getElementById('growthTableHint').textContent = model.series.length > 1 ? 'getiri • portföy farkı' : 'getiri';
  box.innerHTML = [...model.series]
    .sort((a, b) => (b.data[i] ?? -Infinity) - (a.data[i] ?? -Infinity))
    .map(s => {
      const v = s.data[i];
      const d = v == null ? null : me - v;
      const extra = s.key === 'PORT' || d == null ? ''
        : `${d < 0 ? '-' : '+'}${Math.abs(d).toLocaleString('tr-TR', { minimumFractionDigits: 1, maximumFractionDigits: 1 })} puan`;
      return row(s.color, s.label, v == null ? '--' : fmtPct(v), extra, s.key === 'PORT');
    }).join('');
}

function drawGrowthChart(model, mode) {
  const canvas = document.getElementById('growthChart');
  if (ui.growthChart) { ui.growthChart.destroy(); ui.growthChart = null; }
  if (typeof Chart === 'undefined') return;
  const line = (label, color, data, width, extra = {}) => ({
    label, data, borderColor: color, borderWidth: width, tension: 0, spanGaps: true,
    pointRadius: 0, pointHoverRadius: 4, pointHoverBackgroundColor: color, pointHoverBorderColor: '#0f1522', pointHoverBorderWidth: 2, ...extra
  });
  const datasets = mode === 'VALUE'
    ? [line('Portföy değeri', PORTFOLIO_COLOR, model.value, 2.5),
       line('Net yatırılan', '#94a3b8', model.net, 1.5, { borderDash: [4, 4], stepped: true })]
    : model.series.map(s => line(s.label, s.color, s.data, s.key === 'PORT' ? 2.5 : 1.75, { order: s.key === 'PORT' ? 0 : 1 }));
  const compact = new Intl.NumberFormat('tr-TR', { notation: 'compact', maximumFractionDigits: 1 });
  let shown = null;
  const show = i => { if (i !== shown) { shown = i; renderGrowthTable(model, mode, i); } };
  const longSpan = model.days.length > 1 && dayToMs(model.days[model.days.length - 1]) - dayToMs(model.days[0]) > 400 * DAY_MS;

  ui.growthChart = new Chart(canvas.getContext('2d'), {
    type: 'line',
    data: { labels: model.days, datasets },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      animation: false,
      interaction: { mode: 'index', intersect: false },
      plugins: { legend: { display: false }, tooltip: { enabled: false } },
      onHover: (evt, els) => show(els.length ? els[0].index : null),
      scales: {
        x: {
          grid: { display: false },
          border: { color: '#263042' },
          ticks: {
            color: '#94a3b8', font: { size: 11 }, maxTicksLimit: 4, maxRotation: 0, autoSkipPadding: 16,
            callback: (v, i) => new Date(model.days[i] + 'T12:00:00').toLocaleDateString('tr-TR', longSpan ? { month: 'short', year: '2-digit' } : { day: 'numeric', month: 'short' })
          }
        },
        y: {
          border: { display: false },
          grid: { color: c => (mode === 'RETURN' && c.tick.value === 0 ? '#53627a' : '#1b2436') },
          ticks: {
            display: mode === 'RETURN' || !state.privacyMode,
            color: '#94a3b8', font: { size: 11 }, maxTicksLimit: 5,
            callback: v => (mode === 'RETURN' ? `${v < 0 ? '-' : ''}%${Math.abs(v).toLocaleString('tr-TR')}` : compact.format(v))
          }
        }
      }
    },
    plugins: [{
      id: 'growthCrosshair',
      afterDatasetsDraw(chart) {
        const el = chart.getActiveElements()[0];
        if (!el) return;
        const { ctx, chartArea: a } = chart;
        ctx.save();
        ctx.strokeStyle = '#7b8aa3';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(el.element.x, a.top);
        ctx.lineTo(el.element.x, a.bottom);
        ctx.stroke();
        ctx.restore();
      }
    }]
  });
  canvas.onmouseleave = () => show(null);
  canvas.setAttribute('aria-label', mode === 'VALUE'
    ? 'Portföy değeri ve net yatırılan tutar grafiği; değerler aşağıdaki tabloda'
    : `Getiri grafiği: ${model.series.map(s => { const v = s.data[s.data.length - 1]; return `${s.label} ${v == null ? 'yok' : fmtPct(v)}`; }).join(', ')}`);
}

let _growthSig = '';
function renderGrowthChart() {
  const canvas = document.getElementById('growthChart');
  if (!canvas) return;
  const $ = id => document.getElementById(id);
  const view = growthView();
  const txs = orderedTransactions();
  const currName = { TRY: 'TL', USD: 'dolar', EUR: 'euro' }[state.displayCurrency];

  document.querySelectorAll('.growth-tf-btn').forEach(b => b.setAttribute('aria-pressed', b.dataset.growthTf === view.tf));
  document.querySelectorAll('.growth-mode-btn').forEach(b => b.setAttribute('aria-pressed', b.dataset.growthMode === view.mode));
  document.querySelectorAll('.growth-bench-btn').forEach(b => b.setAttribute('aria-pressed', view.benches.includes(b.dataset.bench)));
  $('growthBenchChips').classList.toggle('hidden', view.mode === 'VALUE');

  const empty = msg => {
    _growthSig = '';
    if (ui.growthChart) { ui.growthChart.destroy(); ui.growthChart = null; }
    $('growthBody').classList.add('hidden');
    $('growthEmpty').classList.remove('hidden');
    $('growthEmpty').textContent = msg;
    $('growthHeadline').textContent = '--';
    $('growthHeadline').className = 'growth-headline text-slate-500';
    $('growthPeriod').textContent = GROWTH_RANGES[view.tf].label;
    $('growthSummary').textContent = '';
    $('growthNote').textContent = '';
  };
  if (!txs.length) return empty('İlk işlemini ekleyince getirini burada altın, enflasyon ve borsayla karşılaştırabilirsin.');

  // Eksik veya eskimiş geçmişi arka planda getir, hepsi gelince yeniden çiz
  const from = addDays(txs[0].date, -10);
  const today = localDateStr();
  const keys = growthKeys(txs, view.benches);
  const need = keys.filter(k => {
    const h = growthHist[k];
    return !(h && h.from <= from && h.day === today) && !(growthFailed[k] && Date.now() - growthFailed[k] < 5 * 60000);
  });
  if (need.length) {
    if (!ui.growthLoading) {
      ui.growthLoading = true;
      (async () => {
        for (let i = 0; i < need.length; i += 4) await Promise.all(need.slice(i, i + 4).map(k => loadHistory(k, from)));
      })().finally(() => { ui.growthLoading = false;
        // Euro maliyeti geçmiş EUR/USD kuruna bağlı; veri gelince kartları da yenile
        if (state.displayCurrency === 'EUR') renderAll();
        else renderGrowthChart();
      });
    }
    // İlk yüklemede yarım veriyle yanlış getiri gösterme
    if (need.some(k => !growthHist[k])) {
      if (ui.growthChart) { _growthSig = ''; $('growthSummary').textContent = 'Geçmiş fiyatlar yükleniyor...'; return; }
      return empty('Geçmiş fiyatlar yükleniyor...');
    }
  }

  const sig = JSON.stringify([view, state.displayCurrency, state.privacyMode, state.usdTry, state.pricesUSD.EUR, state.inflationAnnualPct, today,
    keys.map(k => growthHist[k]?.day || 0),
    txs.map(t => [t.date, t.type, t.symbol, t.category, t.qty, t.totalUSD, t.unitUSD, t.fxAtTrade, t.tradeCurrency, state.pricesUSD[t.symbol]])]);
  if (sig === _growthSig && ui.growthChart) return;

  const model = buildGrowthSeries(txs, view);
  if (model.days.length < 2) return empty('Grafik, ilk işleminin ertesi gününden itibaren burada görünür.');
  _growthSig = sig;
  $('growthEmpty').classList.add('hidden');
  $('growthBody').classList.remove('hidden');

  const last = model.days.length - 1;
  const head = $('growthHeadline');
  const period = model.shortened ? `${GROWTH_RANGES.ALL.label} (${fmtDay(model.days[0])})` : GROWTH_RANGES[view.tf].label;
  if (view.mode === 'VALUE') {
    head.textContent = state.privacyMode ? '•••••' : formatRawCurrency(model.value[last], state.displayCurrency);
    head.className = 'growth-headline text-white';
    $('growthPeriod').textContent = `Portföy değeri • ${period}`;
    $('growthSummary').textContent = 'Geçmiş değerler o günün fiyatı ve kuruyla';
  } else {
    const me = model.series[0].data[last];
    head.textContent = fmtPct(me);
    head.className = `growth-headline ${me >= 0 ? 'text-emerald-400' : 'text-rose-400'}`;
    $('growthPeriod').textContent = `${currName} bazında getiri • ${period}`.replace(/^./, c => c.toLocaleUpperCase('tr-TR'));
    $('growthSummary').textContent = growthSummaryText(model) || 'Karşılaştırmak için aşağıdan seç';
  }
  $('growthNote').textContent = [
    model.estimated.length ? `Geçmiş fiyatı bulunamadı, girdiğin fiyatlara göre tahmini: ${model.estimated.join(', ')}.` : '',
    view.mode === 'RETURN' && model.missing.length ? `Verisi alınamadı: ${model.missing.join(', ')}.` : '',
    view.mode === 'RETURN' && view.benches.includes('TUFE') ? 'TÜFE, son yıllık oranın günlere yayılmasıyla hesaplanır.' : ''
  ].filter(Boolean).join(' ');
  drawGrowthChart(model, view.mode);
  renderGrowthTable(model, view.mode, null);
  renderGrowthMetrics(model.metrics);
}

function bindGrowthEvents() {
  document.querySelectorAll('.growth-tf-btn').forEach(b => b.addEventListener('click', () => setGrowthView({ tf: b.dataset.growthTf })));
  document.querySelectorAll('.growth-mode-btn').forEach(b => b.addEventListener('click', () => setGrowthView({ mode: b.dataset.growthMode })));
  const chips = document.getElementById('growthBenchChips');
  chips.innerHTML = Object.entries(BENCHMARKS).map(([k, b]) =>
    `<button type="button" class="growth-btn growth-bench-btn" data-bench="${k}" aria-pressed="false">${esc(b.label)}</button>`).join('');
  chips.addEventListener('click', e => {
    const btn = e.target.closest('.growth-bench-btn');
    if (!btn) return;
    const cur = growthView().benches;
    const k = btn.dataset.bench;
    if (!cur.includes(k) && cur.length >= GROWTH_MAX_BENCH) return showToast(`En fazla ${GROWTH_MAX_BENCH} kıyas seçebilirsin`);
    setGrowthView({ benches: cur.includes(k) ? cur.filter(x => x !== k) : [...cur, k] });
  });
}
