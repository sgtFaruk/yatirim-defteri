/* =====================================================================
   ÇOKLU VERİ SAĞLAYICI KATMANI
   Kripto : Binance + OKX + CoinGecko (paralel, medyan konsensüs)
            → eksik kalanlar: CoinPaprika + CoinMarketCap → KuCoin
   ABD    : Yahoo Finance → CNBC (yedek)
   BIST / Vadeli (altın, gümüş): Yahoo Finance
   ===================================================================== */

// Bilinen kripto sembollerinin CoinGecko kimlikleri (arama ile yenileri eklenir)
const CRYPTO_IDS = {
  BTC: 'bitcoin', ETH: 'ethereum', SOL: 'solana', AVAX: 'avalanche-2', XRP: 'ripple',
  BNB: 'binancecoin', LINK: 'chainlink', ADA: 'cardano', DOGE: 'dogecoin',
  TON: 'the-open-network', SUI: 'sui', RENDER: 'render-token', USDT: 'tether',
  USDC: 'usd-coin', DOT: 'polkadot', TRX: 'tron', LTC: 'litecoin', SHIB: 'shiba-inu',
  PEPE: 'pepe', ARB: 'arbitrum', OP: 'optimism', NEAR: 'near', ATOM: 'cosmos',
  POL: 'polygon-ecosystem-token', APT: 'aptos', FET: 'fetch-ai', INJ: 'injective-protocol'
};
const DEFAULT_CRYPTO = ['BTC', 'ETH', 'SOL', 'AVAX', 'XRP', 'BNB', 'LINK', 'ADA', 'DOGE', 'TON', 'SUI', 'RENDER'];
const STABLECOINS = new Set(['USDT', 'USDC', 'DAI', 'FDUSD']);

function cryptoId(sym) {
  // Bilinen semboller önce: aramada çıkan aynı sembollü başka coin SOL, BTC gibi varlıkların kaynağını değiştirmesin
  return CRYPTO_IDS[sym] || (state.cryptoIds && state.cryptoIds[sym]) || null;
}

async function fetchJSONDirect(url, timeout = 6000) {
  const ctrl = new AbortController();
  const tid = setTimeout(() => ctrl.abort(), timeout);
  try {
    const res = await fetch(url, { signal: ctrl.signal });
    if (!res.ok) return null;
    return await res.json();
  } catch (e) {
    return null;
  } finally {
    clearTimeout(tid);
  }
}

const num = v => { const n = parseFloat(String(v).replace(/[$,%+\s]/g, '')); return isFinite(n) ? n : null; };
const median = arr => { const s = [...arr].sort((a, b) => a - b); const m = Math.floor(s.length / 2); return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; };

/* ---------------- KRİPTO SAĞLAYICILARI ---------------- */
const CryptoProviders = {
  async Binance(syms) {
    const out = {};
    await Promise.all(syms.filter(s => !STABLECOINS.has(s)).map(async s => {
      const d = await fetchJSONDirect(`https://data-api.binance.vision/api/v3/ticker/24hr?symbol=${s}USDT`);
      const p = num(d?.lastPrice);
      if (p) out[s] = { price: p, change: num(d.priceChangePercent) };
    }));
    return out;
  },
  async OKX(syms) {
    const out = {};
    await Promise.all(syms.filter(s => !STABLECOINS.has(s)).map(async s => {
      const d = await fetchJSONDirect(`https://www.okx.com/api/v5/market/ticker?instId=${s}-USDT`);
      const t = d?.data?.[0];
      const p = num(t?.last), o = num(t?.open24h);
      if (p) out[s] = { price: p, change: o ? ((p - o) / o) * 100 : null };
    }));
    return out;
  },
  async CoinGecko(syms) {
    const out = {};
    const pairs = syms.map(s => [s, cryptoId(s)]).filter(([, id]) => id);
    if (!pairs.length) return out;
    const ids = [...new Set(pairs.map(([, id]) => id))].join(',');
    const d = await fetchJSONDirect(`https://api.coingecko.com/api/v3/simple/price?ids=${ids}&vs_currencies=usd&include_24hr_change=true`);
    if (!d) return out;
    pairs.forEach(([s, id]) => {
      if (d[id]?.usd) out[s] = { price: d[id].usd, change: d[id].usd_24h_change ?? null };
    });
    return out;
  },
  async CoinPaprika(syms) {
    const out = {};
    await Promise.all(syms.map(async s => {
      const id = cryptoId(s);
      if (!id) return;
      const d = await fetchJSONDirect(`https://api.coinpaprika.com/v1/tickers/${s.toLowerCase()}-${id}`);
      const q = d?.quotes?.USD;
      if (q?.price) out[s] = { price: q.price, change: q.percent_change_24h ?? null };
    }));
    return out;
  },
  async CoinMarketCap(syms) {
    // CMC'nin herkese açık web verisi; CORS olmadığı için yerel proxy üzerinden
    const out = {};
    const d = await fetchWithCorsFallback('https://api.coinmarketcap.com/data-api/v3/cryptocurrency/listing?start=1&limit=500&convert=USD');
    const list = d?.data?.cryptoCurrencyList || [];
    const want = new Set(syms);
    list.forEach(c => {
      if (!want.has(c.symbol) || out[c.symbol]) return;
      const q = (c.quotes || []).find(x => x.name === 'USD') || c.quotes?.[0];
      if (q?.price) out[c.symbol] = { price: q.price, change: q.percentChange24h ?? null };
    });
    return out;
  },
  async KuCoin(syms) {
    const out = {};
    const d = await fetchWithCorsFallback('https://api.kucoin.com/api/v1/market/allTickers');
    const want = new Set(syms);
    (d?.data?.ticker || []).forEach(t => {
      const [base, quote] = (t.symbol || '').split('-');
      if (quote !== 'USDT' || !want.has(base)) return;
      const p = num(t.last);
      if (p) out[base] = { price: p, change: t.changeRate != null ? num(t.changeRate) * 100 : null };
    });
    return out;
  }
};

async function refreshCryptoPrices(symbols) {
  const syms = [...new Set(symbols)].filter(Boolean);
  if (!syms.length) return 0;
  state.priceSource = state.priceSource || {};
  const collected = {}; // sym -> [{src, price, change}]
  const add = (src, res) => Object.entries(res || {}).forEach(([s, v]) => (collected[s] = collected[s] || []).push({ src, ...v }));

  // 1. katman: üç büyük kaynak paralel
  const tier1 = ['Binance', 'OKX', 'CoinGecko'];
  const r1 = await Promise.allSettled(tier1.map(n => CryptoProviders[n](syms)));
  r1.forEach((r, i) => r.status === 'fulfilled' && add(tier1[i], r.value));

  // 2. katman: eksik kalanlar
  let missing = syms.filter(s => !collected[s]);
  if (missing.length) {
    const tier2 = ['CoinPaprika', 'CoinMarketCap'];
    const r2 = await Promise.allSettled(tier2.map(n => CryptoProviders[n](missing)));
    r2.forEach((r, i) => r.status === 'fulfilled' && add(tier2[i], r.value));
  }
  missing = syms.filter(s => !collected[s]);
  if (missing.length) add('KuCoin', await CryptoProviders.KuCoin(missing).catch(() => ({})));

  Object.entries(collected).forEach(([s, quotes]) => {
    const prices = quotes.map(q => q.price);
    const med = median(prices);
    // %5'ten fazla sapan kaynakları ele (hatalı/eşleşmeyen sembol koruması)
    const good = quotes.filter(q => Math.abs(q.price - med) / med <= 0.05);
    const used = good.length ? good : quotes;
    state.pricesUSD[s] = median(used.map(q => q.price));
    const ch = used.find(q => q.change != null);
    if (ch) state.priceChange[s] = ch.change;
    state.priceSource[s] = used.map(q => q.src).join(' + ');
  });
  if (STABLECOINS.size) syms.filter(s => STABLECOINS.has(s) && !state.pricesUSD[s]).forEach(s => (state.pricesUSD[s] = 1));
  return Object.keys(collected).length;
}

/* ---------------- HİSSE / ETF SAĞLAYICILARI ---------------- */
async function fetchCnbcQuote(symbol) {
  const d = await fetchWithCorsFallback(`https://quote.cnbc.com/quote-html-webservice/restQuote/symbolType/symbol?symbols=${encodeURIComponent(symbol)}&requestMethod=itv&noform=1&partnerId=2&fund=1&exthrs=1&output=json`);
  const q = d?.FormattedQuoteResult?.FormattedQuote?.[0];
  const p = num(q?.last);
  if (p) return { price: p, change: num(q.change_pct) };
  return null;
}

// Yahoo → CNBC. Fiyatı state'e yazar, USD fiyatı döndürür.
// Tokenize Hisse / ETF (xStocks *x, Ondo *on, Binance *B, Backed b*) için dayanak hissenin canlı fiyatını çeker.
async function fetchStockQuote(symbol, category) {
  state.priceSource = state.priceSource || {};
  const isTok = category === 'TOKENIZED';
  const querySym = isTok && typeof tokenizedUnderlying === 'function' ? tokenizedUnderlying(symbol) : symbol;
  const p = await fetchYahooQuote(querySym);
  if (p) {
    if (isTok && querySym !== symbol) {
      state.pricesUSD[symbol] = p;
      if (state.priceChange[querySym] != null) state.priceChange[symbol] = state.priceChange[querySym];
      state.priceSource[symbol] = `Yahoo (${querySym})`;
    } else {
      state.priceSource[symbol] = 'Yahoo';
    }
    return p;
  }
  const isUS = !querySym.endsWith('.IS') && !querySym.includes('=');
  if (!isUS) return null;
  for (const [name, fn] of [['CNBC', fetchCnbcQuote]]) {
    const q = await fn(querySym);
    if (q) {
      state.pricesUSD[symbol] = q.price;
      if (q.change != null) state.priceChange[symbol] = q.change;
      state.priceSource[symbol] = isTok && querySym !== symbol ? `${name} (${querySym})` : name;
      return q.price;
    }
  }
  return null;
}

/* ---------------- BULUT PROXY (CLOUDFLARE WORKER) YARDIMCILARI ---------------- */
const WORKER_URL_STORAGE = 'yatirim_defteri_worker_url';
const DEFAULT_WORKER_URL = 'https://api.yatirimdefteri.workers.dev'; // 7/24 bulut canlı veri (Cloudflare Worker)

function getCloudWorkerUrl() {
  try {
    const saved = (localStorage.getItem(WORKER_URL_STORAGE) || '').trim();
    const raw = saved || DEFAULT_WORKER_URL;
    return raw.replace(/\/+$/, '');
  } catch (e) {
    return DEFAULT_WORKER_URL;
  }
}

function setCloudWorkerUrl(url) {
  try {
    const clean = String(url || '').trim().replace(/\/+$/, '');
    if (clean) localStorage.setItem(WORKER_URL_STORAGE, clean);
    else localStorage.removeItem(WORKER_URL_STORAGE);
  } catch (e) {}
}

/* ---------------- OTOMATİK ENFLASYON (TÜFE) ---------------- */
// 1. kaynak: Yerel sunucu (/api/inflation)
// 2. kaynak: Cloudflare Worker (<worker>/api/inflation)
// 3. kaynak: Dünya Bankası (World Bank) Türkiye yıllık TÜFE API (CORS açık)
async function fetchAutoInflation() {
  if (typeof localProxyAvailable !== 'undefined' && localProxyAvailable) {
    const tcmb = await fetchJSONDirect('/api/inflation', 10000);
    if (tcmb && isFinite(tcmb.annualPct) && tcmb.annualPct > 0) {
      state.inflationAnnualPct = tcmb.annualPct;
      state.inflationMeta = { period: tcmb.period, source: tcmb.source || 'TCMB' };
      return state.inflationAnnualPct;
    }
  }
  const workerBase = getCloudWorkerUrl();
  if (workerBase) {
    const tcmb = await fetchJSONDirect(`${workerBase}/api/inflation`, 10000);
    if (tcmb && isFinite(tcmb.annualPct) && tcmb.annualPct > 0) {
      state.inflationAnnualPct = tcmb.annualPct;
      state.inflationMeta = { period: tcmb.period, source: tcmb.source || 'TCMB (Bulut)' };
      return state.inflationAnnualPct;
    }
  }
  const wb = await fetchJSONDirect('https://api.worldbank.org/v2/country/TUR/indicator/FP.CPI.TOTL.ZG?format=json&mrv=3', 8000);
  const rows = Array.isArray(wb) ? wb[1] : null;
  const valid = (rows || []).find(r => r && r.value != null && isFinite(r.value));
  if (valid) {
    state.inflationAnnualPct = Number(valid.value.toFixed(2));
    state.inflationMeta = { period: valid.date, source: 'World Bank' };
    return state.inflationAnnualPct;
  }
  return null;
}
