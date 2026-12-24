/* =====================================================================
   KOLAY EKLE — EKRAN GÖRÜNTÜSÜNDEN OTOMATİK İŞLEM OKUMA MOTORU
   1) Opsiyonel Gemini Vision AI (aistudio.google.com ücretsiz anahtar)
   2) Tamamen ücretsiz & anahtarsız yerel tarayıcı OCR (Tesseract.js v5)
   ===================================================================== */
const QA_KEY_STORAGE = 'yatirim_defteri_gemini_key';
let qaCurrentDataUrl = null;
let qaCurrentMime = 'image/png';
let tesseractLoader = null;

function getGeminiKey() {
  try { return (localStorage.getItem(QA_KEY_STORAGE) || '').trim(); } catch (e) { return ''; }
}

function updateQaEngineBadge() {
  const badge = document.getElementById('qaEngineBadge');
  if (!badge) return;
  if (getGeminiKey()) {
    badge.textContent = 'Gemini Vision AI (Yüksek Doğruluk)';
    badge.className = 'mono font-semibold text-blue-400';
  } else {
    badge.textContent = 'Ücretsiz Yerel OCR (Tesseract)';
    badge.className = 'mono font-semibold text-emerald-400';
  }
}

function setQaProgress(visible, text, pct = 0) {
  const box = document.getElementById('qaStatusBox');
  if (!box) return;
  box.classList.toggle('hidden', !visible);
  if (text) document.getElementById('qaStatusText').textContent = text;
  document.getElementById('qaProgressPct').textContent = `%${Math.round(pct)}`;
  document.getElementById('qaProgressBar').style.width = `${Math.min(100, Math.max(0, pct))}%`;
}

function loadTesseractScript() {
  if (window.Tesseract) return Promise.resolve(window.Tesseract);
  if (tesseractLoader) return tesseractLoader;
  tesseractLoader = new Promise((resolve, reject) => {
    const s = document.createElement('script');
    s.src = 'https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js';
    s.onload = () => resolve(window.Tesseract);
    s.onerror = () => reject(new Error('Tesseract.js yüklenemedi'));
    document.head.appendChild(s);
  });
  return tesseractLoader;
}

/* ---------------- GEMİNİ VİSİON AI OKUYUCU ---------------- */
async function parseWithGeminiVision(dataUrl, mime, apiKey) {
  const base64 = dataUrl.split(',')[1];
  const allInst = (typeof INSTITUTION_GROUPS !== 'undefined' ? INSTITUTION_GROUPS.flatMap(g => g.items) : []).join(', ');
  const prompt = `Sen bir finansal yatırım dekontu / borsa ekran görüntüsü okuyucususun.
Bu ekran görüntüsündeki yatırım işlemini HATASIZ olarak ayrıştır ve YALNIZCA geçerli bir JSON nesnesi döndür (markdown veya açıklama yazma):
{
  "symbol": "Ticker sembolü (ABD: AAPL, VOO, SCHD; BIST: THYAO.IS, ASELS.IS; Kripto: BTC, ETH, SOL; Gram Altın: GAU; Ons Altın: XAU; Gümüş: XAG; Döviz: USD, EUR)",
  "category": "US | BIST | CRYPTO | METAL | FOREX",
  "type": "BUY | SELL | DIVIDEND",
  "currency": "TRY | USD | EUR",
  "date": "YYYY-MM-DD (görselde yoksa bugünün tarihi)",
  "qty": 0,
  "unitPrice": 0,
  "fee": 0,
  "total": 0,
  "platform": "Aşağıdaki listeden en yakın kurum adı veya boş string: ${allInst}",
  "note": "Kısa açıklama"
}
Kurallar:
- Sayılar saf JSON number olsun (binlik ayraç koyma, ondalık nokta kullan).
- Türkçe dekontlarda 1.250,50 -> 1250.5 olarak çevir.
- BIST hisselerinin sonuna mutlaka .IS ekle (ör. THYAO.IS).
- Kripto paritelerinden USDT/TRY ekini çıkar (ör. BTCUSDT -> BTC).
- Komisyon yazmıyorsa 0 ver.`;

  const endpoint = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent';
  const res = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-goog-api-key': apiKey
    },
    body: JSON.stringify({
      contents: [{
        parts: [
          { text: prompt },
          { inline_data: { mime_type: mime || 'image/png', data: base64 } }
        ]
      }],
      generationConfig: { temperature: 0.1, responseMimeType: 'application/json' }
    })
  });
  if (!res.ok) {
    const errTxt = await res.text().catch(() => '');
    throw new Error(`Gemini API hatası (${res.status}): ${errTxt.slice(0, 120)}`);
  }
  const json = await res.json();
  const text = json?.candidates?.[0]?.content?.parts?.[0]?.text || '';
  const cleaned = text.replace(/^```json\s*/i, '').replace(/```$/i, '').trim();
  const parsed = JSON.parse(cleaned);
  return { parsed, rawText: cleaned, engine: 'Gemini Vision AI' };
}

/* ---------------- ÜCRETSİZ YEREL OCR + AKILLI AYRIŞTIRICI ---------------- */
const PLATFORM_ALIASES = [
  ['Binance TR', ['binance tr', 'trbinance']],
  ['Binance', ['binance']],
  ['OKX TR', ['okx tr']],
  ['OKX', ['okx']],
  ['Bybit TR', ['bybit tr']],
  ['Bybit', ['bybit']],
  ['KuCoin', ['kucoin']],
  ['Gate.io', ['gate.io', 'gateio']],
  ['MEXC', ['mexc']],
  ['Bitget', ['bitget']],
  ['Coinbase', ['coinbase']],
  ['Kraken', ['kraken']],
  ['BtcTurk', ['btcturk', 'btc turk']],
  ['Paribu', ['paribu']],
  ['Bitexen', ['bitexen']],
  ['Icrypex', ['icrypex']],
  ['CoinTR', ['cointr']],
  ['Bitlo', ['bitlo']],
  ['Midas', ['midas']],
  ['İş Yatırım (TradeMaster)', ['is yatirim', 'trademaster']],
  ['İş Bankası', ['is bankasi', 'isbank', 'iscep']],
  ['Garanti BBVA Yatırım (e-Trader)', ['garanti bbva yatirim', 'e-trader']],
  ['Garanti BBVA', ['garanti bbva', 'garanti']],
  ['Yapı Kredi Yatırım (TradeBOX)', ['yapi kredi yatirim', 'tradebox']],
  ['Yapı Kredi', ['yapi kredi', 'yapikredi']],
  ['Ak Yatırım (TradeAll)', ['ak yatirim', 'tradeall']],
  ['Akbank', ['akbank']],
  ['Ziraat Yatırım', ['ziraat yatirim']],
  ['Ziraat Bankası', ['ziraat bankasi', 'ziraat']],
  ['Vakıf Yatırım', ['vakif yatirim']],
  ['VakıfBank', ['vakifbank', 'vakif bank']],
  ['Halk Yatırım', ['halk yatirim']],
  ['Halkbank', ['halkbank', 'halk bank']],
  ['QNB Invest', ['qnb invest', 'qnb finansinvest']],
  ['QNB (Enpara)', ['qnb', 'enpara']],
  ['Deniz Yatırım', ['deniz yatirim']],
  ['DenizBank', ['denizbank', 'deniz bank']],
  ['TEB', ['teb ', 'turk ekonomi bankasi']],
  ['Kuveyt Türk', ['kuveyt turk', 'kuveytturk']],
  ['Albaraka Türk', ['albaraka']],
  ['Türkiye Finans', ['turkiye finans']],
  ['Gedik Yatırım', ['gedik']],
  ['İnfo Yatırım', ['info yatirim']],
  ['Osmanlı Yatırım', ['osmanli yatirim']],
  ['Oyak Yatırım', ['oyak yatirim']],
  ['Tacirler Yatırım', ['tacirler']],
  ['PhillipCapital', ['phillipcapital', 'phillip capital']],
  ['Interactive Brokers (IBKR)', ['interactive brokers', 'ibkr']],
  ['Trading 212', ['trading 212', 'trading212']],
  ['Papara', ['papara']],
  ['Ledger', ['ledger']],
  ['MetaMask', ['metamask']]
];

function extractNumberNear(lines, patterns, skipPatterns = []) {
  for (const line of lines) {
    const norm = normalizeTr(line);
    if (skipPatterns.some(sp => sp.test(norm))) continue;
    for (const pat of patterns) {
      if (pat.test(norm)) {
        // Tarihleri, saatleri ve yüzdeleri temizle
        const cleaned = line
          .replace(/\b\d{1,2}[./-]\d{1,2}[./-]\d{2,4}\b/g, ' ')
          .replace(/\b\d{4}[./-]\d{1,2}[./-]\d{1,2}\b/g, ' ')
          .replace(/\b\d{1,2}:\d{2}(:\d{2})?\b/g, ' ')
          .replace(/\d+[.,]?\d*\s*%/g, ' ');
        const nums = cleaned.match(/\d[\d.,]*\d|\d+/g);
        if (nums && nums.length) {
          // "5,192082616 / 5,192082616" veya "$29,05 / Market" gibi satırlarda ilk geçerli sayıyı al
          for (const raw of nums) {
            const val = parseLocaleNum(raw);
            if (val > 0) return val;
          }
        }
      }
    }
  }
  return 0;
}

const STOP_TICKERS = new Set([
  'BUY', 'SELL', 'ALIS', 'SATIS', 'ALIM', 'SATIM', 'USD', 'TRY', 'EUR', 'GBP', 'TL',
  'ETF', 'TYPE', 'DATE', 'ORDER', 'FEES', 'FEE', 'DAY', 'TIME', 'PRICE', 'TOTAL',
  'COST', 'VALUE', 'TRADE', 'MARKET', 'LIMIT', 'FILLED', 'SHARES', 'AVG', 'STATUS',
  'MIDAS', 'BINANCE', 'OKX', 'BYBIT', 'PARIBU', 'BTCTURK', 'ZIRAAT', 'GARANTI', 'AKBANK'
]);

function parseReceiptTextLocally(rawText) {
  const lines = rawText.split(/\r?\n/).map(l => l.trim()).filter(Boolean);
  const fullNorm = normalizeTr(rawText);
  const fullUpper = rawText.toUpperCase();

  // 1. Kurum / Borsa / Banka tespiti
  let platform = '';
  for (const [name, keys] of PLATFORM_ALIASES) {
    if (keys.some(k => fullNorm.includes(k))) { platform = name; break; }
  }

  // 2. İşlem Türü
  let type = 'BUY';
  if (/\b(temettu|dividend|kar payi)\b/.test(fullNorm)) type = 'DIVIDEND';
  else if (/\b(satis|satim|satildi|sell|sold)\b/.test(fullNorm) && !/\b(alis|alim|alindi|buy|bought)\b/.test(fullNorm)) type = 'SELL';

  // 3. Tarih (YYYY-MM-DD, DD.MM.YYYY, DD/MM/YYYY)
  let date = localDateStr();
  const mIso = rawText.match(/\b(20\d{2})[-./](\d{1,2})[-./](\d{1,2})\b/);
  const mTr = rawText.match(/\b(\d{1,2})[-./](\d{1,2})[-./](20\d{2})\b/);
  if (mIso) {
    date = `${mIso[1]}-${mIso[2].padStart(2, '0')}-${mIso[3].padStart(2, '0')}`;
  } else if (mTr) {
    date = `${mTr[3]}-${mTr[2].padStart(2, '0')}-${mTr[1].padStart(2, '0')}`;
  }

  // 4. Sembol & Kategori tespiti
  let symbol = '';
  let category = 'US';

  if (/\b(gram altin|has altin|24 ayar|gau|altin gram)\b/.test(fullNorm)) {
    symbol = 'GAU'; category = 'METAL';
  } else if (/\b(ons altin|xau)\b/.test(fullNorm)) {
    symbol = 'XAU'; category = 'METAL';
  } else if (/\b(gumus|xag|silver)\b/.test(fullNorm)) {
    symbol = 'XAG'; category = 'METAL';
  } else {
    // Kripto paritesi (BTC/USDT, ETHUSDT, SOL-TRY vb.)
    const cryptoPair = fullUpper.match(/\b([A-Z]{2,6})\s*[/\-]?\s*(USDT|USDC|BUSD)\b/);
    if (cryptoPair && !STOP_TICKERS.has(cryptoPair[1])) {
      symbol = cryptoPair[1];
      category = 'CRYPTO';
    }
  }

  // Yerel katalogdan eşleştirme
  if (!symbol && typeof LOCAL_CATALOG !== 'undefined') {
    for (const item of LOCAL_CATALOG) {
      const clean = item.s.replace('.IS', '');
      if (clean.length >= 2 && new RegExp(`\\b${clean.replace('.', '\\.')}\\b`).test(fullUpper)) {
        symbol = item.s;
        category = item.c;
        break;
      }
    }
  }

  // Katalogda olmayan sembol (ör. üst başlıkta tek başına duran "SCHX", "VTI" vb.)
  if (!symbol) {
    for (const line of lines.slice(0, 5)) {
      const cleanedLine = line.replace(/[^A-Za-z0-9.\s]/g, ' ').trim();
      const tokens = cleanedLine.split(/\s+/).filter(Boolean);
      const candidate = tokens.find(tok => /^[A-Z]{2,6}(\.IS)?$/.test(tok) && !STOP_TICKERS.has(tok));
      if (candidate) {
        symbol = candidate;
        category = candidate.endsWith('.IS') ? 'BIST' : 'US';
        break;
      }
    }
  }

  // 5. Para Birimi
  let currency = category === 'BIST' || category === 'METAL' ? 'TRY' : 'USD';
  if (/\$|\b(usd|usdt)\b/.test(fullNorm)) currency = 'USD';
  else if (/₺|\b(try|tl)\b/.test(fullNorm)) currency = 'TRY';
  else if (/€|\beur\b/.test(fullNorm)) currency = 'EUR';

  // 6. Rakamlar: Adet, Birim Fiyat, Komisyon, Net Toplam
  let qty = extractNumberNear(lines, [
    /filled\s*\/\s*shares/, /\b(shares|adet|miktar|lot|gram|gr|quantity|qty|amount)\b/
  ], [/%/]);
  let unitPrice = extractNumberNear(lines, [
    /avg\.?\s*\/\s*price/, /\b(birim fiyat|alis fiyati|satis fiyati|islem fiyati|ortalama fiyat|fiyat|price)\b/
  ]);
  let fee = extractNumberNear(lines, [/\b(fees?|komisyon|ucret|masraf|commission)\b/]);
  let total = extractNumberNear(lines, [
    /\b(total cost|toplam tutar|net tutar|islem tutari|genel toplam)\b/
  ]) || extractNumberNear(lines, [/\b(toplam|tutar|total|trade value)\b/]);

  // Eksik alanı otomatik tamamla
  if (qty > 0 && unitPrice > 0 && total <= 0) total = +(qty * unitPrice + fee).toFixed(2);
  else if (total > 0 && unitPrice > 0 && qty <= 0) qty = +(Math.max(0, total - fee) / unitPrice).toFixed(6);
  else if (total > 0 && qty > 0 && unitPrice <= 0) unitPrice = +(Math.max(0, total - fee) / qty).toFixed(4);

  return {
    symbol: symbol || '',
    category,
    type,
    currency,
    date,
    qty,
    unitPrice,
    fee,
    total,
    platform,
    note: platform ? `${platform} dekontundan okundu` : 'Ekran görüntüsünden okundu'
  };
}

// Koyu tema ekran görüntülerini OCR öncesi otomatik beyaza çevir + kontrast artır
function preprocessImageForOCR(dataUrl) {
  return new Promise(resolve => {
    const img = new Image();
    img.onload = () => {
      try {
        const scale = img.width < 900 ? 2 : 1;
        const w = Math.min(2000, Math.round(img.width * scale));
        const h = Math.min(3200, Math.round(img.height * scale));
        const c = document.createElement('canvas');
        c.width = w; c.height = h;
        const ctx = c.getContext('2d');
        ctx.drawImage(img, 0, 0, w, h);
        const imgData = ctx.getImageData(0, 0, w, h);
        const d = imgData.data;
        let lumSum = 0;
        const step = 16;
        let count = 0;
        for (let i = 0; i < d.length; i += 4 * step) {
          lumSum += 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2];
          count++;
        }
        const isDark = (lumSum / Math.max(1, count)) < 128;
        for (let i = 0; i < d.length; i += 4) {
          let g = 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2];
          if (isDark) g = 255 - g;
          // Hafif kontrast artışı
          g = Math.max(0, Math.min(255, (g - 128) * 1.35 + 128));
          d[i] = d[i + 1] = d[i + 2] = g;
        }
        ctx.putImageData(imgData, 0, 0);
        resolve(c.toDataURL('image/png'));
      } catch (e) {
        resolve(dataUrl);
      }
    };
    img.onerror = () => resolve(dataUrl);
    img.src = dataUrl;
  });
}

async function parseWithLocalOCR(dataUrl) {
  setQaProgress(true, 'Yerel OCR motoru yükleniyor...', 15);
  const Tesseract = await loadTesseractScript();
  setQaProgress(true, 'Görsel okuma için optimize ediliyor...', 25);
  const preparedUrl = await preprocessImageForOCR(dataUrl);
  setQaProgress(true, 'Ekran görüntüsü metne dönüştürülüyor...', 35);
  const res = await Tesseract.recognize(preparedUrl, 'tur+eng', {
    logger: m => {
      if (m.status === 'recognizing text' && typeof m.progress === 'number') {
        setQaProgress(true, 'Dekont okunuyor...', 35 + m.progress * 60);
      }
    }
  });
  const rawText = res?.data?.text || '';
  const parsed = parseReceiptTextLocally(rawText);
  return { parsed, rawText, engine: 'Yerel OCR (Tesseract)' };
}

/* ---------------- GÖRSEL İŞLEME & FORM DOLDURMA ---------------- */
function recalcQaTotals() {
  const qty = parseLocaleNum(document.getElementById('qaQty').value);
  const price = parseLocaleNum(document.getElementById('qaPrice').value);
  const fee = parseLocaleNum(document.getElementById('qaFee').value);
  const type = document.getElementById('qaType').value;
  if (type !== 'DIVIDEND' && qty > 0 && price > 0) {
    const gross = qty * price;
    const net = type === 'BUY' ? (gross + fee) : Math.max(0, gross - fee);
    document.getElementById('qaTotal').value = net.toFixed(2).replace('.', ',');
  }
}

function fillQaResultCard(parsed, rawText, engine) {
  document.getElementById('qaParsedSourceTag').textContent = engine;
  document.getElementById('qaSymbol').value = (parsed.symbol || '').toUpperCase();
  document.getElementById('qaCategory').value = ['US', 'BIST', 'CRYPTO', 'METAL', 'FOREX'].includes(parsed.category) ? parsed.category : 'US';
  document.getElementById('qaType').value = ['BUY', 'SELL', 'DIVIDEND'].includes(parsed.type) ? parsed.type : 'BUY';
  document.getElementById('qaCurrency').value = ['TRY', 'USD', 'EUR'].includes(parsed.currency) ? parsed.currency : 'TRY';
  document.getElementById('qaDate').value = parsed.date || localDateStr();
  document.getElementById('qaPlatform').value = parsed.platform || '';
  document.getElementById('qaQty').value = parsed.qty > 0 ? numToInput(Number(parsed.qty), 10) : '';
  document.getElementById('qaPrice').value = parsed.unitPrice > 0 ? numToInput(Number(parsed.unitPrice), 10) : '';
  document.getElementById('qaFee').value = parsed.fee > 0 ? Number(parsed.fee).toFixed(2).replace('.', ',') : '0,00';
  document.getElementById('qaTotal').value = parsed.total > 0 ? Number(parsed.total).toFixed(2).replace('.', ',') : '';
  document.getElementById('qaNote').value = parsed.note || '';
  document.getElementById('qaRawText').textContent = rawText || '(Boş)';
  document.getElementById('qaResultCard').classList.remove('hidden');
}

async function analyzeQaImage() {
  if (!qaCurrentDataUrl) return;
  const apiKey = getGeminiKey();
  try {
    let result;
    if (apiKey) {
      setQaProgress(true, 'Gemini Vision AI ile analiz ediliyor...', 45);
      result = await parseWithGeminiVision(qaCurrentDataUrl, qaCurrentMime, apiKey);
    } else {
      result = await parseWithLocalOCR(qaCurrentDataUrl);
    }
    setQaProgress(true, 'Tamamlandı!', 100);
    fillQaResultCard(result.parsed, result.rawText, result.engine);
    setTimeout(() => setQaProgress(false, '', 0), 600);
    showToast('Ekran görüntüsü okundu — kontrol edip onaylayın');
  } catch (err) {
    console.warn('Kolay Ekle hatası:', err);
    // Gemini başarısız olursa otomatik yerel OCR'a düş
    if (apiKey) {
      showToast('AI hatası — yerel OCR deneniyor...');
      try {
        const fallback = await parseWithLocalOCR(qaCurrentDataUrl);
        fillQaResultCard(fallback.parsed, fallback.rawText, fallback.engine);
        setQaProgress(false, '', 0);
        return;
      } catch (e2) {}
    }
    setQaProgress(false, '', 0);
    showToast('Görsel okunamadı, lütfen tekrar deneyin');
  }
}

function handleQaFile(file) {
  if (!file || !file.type.startsWith('image/')) {
    showToast('Lütfen geçerli bir görsel (PNG/JPG) seçin');
    return;
  }
  qaCurrentMime = file.type;
  const reader = new FileReader();
  reader.onload = ev => {
    qaCurrentDataUrl = ev.target.result;
    document.getElementById('qaPreviewImg').src = qaCurrentDataUrl;
    document.getElementById('qaDropPlaceholder').classList.add('hidden');
    document.getElementById('qaPreviewWrap').classList.remove('hidden');
    analyzeQaImage();
  };
  reader.readAsDataURL(file);
}

async function fetchFxForDate(dateStr) {
  const live = { usdTry: state.usdTry, eurUsd: state.pricesUSD.EUR || 1.08, found: true };
  if (!dateStr || dateStr >= localDateStr()) return live;
  const h = await fetchHistoricalFx(dateStr).catch(() => null);
  return h ? { usdTry: h.usdTry, eurUsd: h.eurUsd || live.eurUsd, found: true } : { ...live, found: false };
}

let qaSaving = false;
async function confirmQaSave() {
  const symbol = document.getElementById('qaSymbol').value.trim().toUpperCase();
  const category = document.getElementById('qaCategory').value;
  const type = document.getElementById('qaType').value;
  const currency = document.getElementById('qaCurrency').value;
  const date = document.getElementById('qaDate').value || localDateStr();
  const platform = document.getElementById('qaPlatform').value || '';
  const qty = parseLocaleNum(document.getElementById('qaQty').value);
  const unitInput = parseLocaleNum(document.getElementById('qaPrice').value);
  const feeInput = parseLocaleNum(document.getElementById('qaFee').value);
  let totalInput = parseLocaleNum(document.getElementById('qaTotal').value);
  const note = document.getElementById('qaNote').value.trim();

  if (!symbol) return showToast('Lütfen sembol girin (örn: VOO, THYAO.IS, BTC, GAU)');
  if (type !== 'DIVIDEND' && (qty <= 0 || unitInput <= 0)) return showToast('Lütfen geçerli adet ve birim fiyat girin');
  if (type === 'DIVIDEND' && totalInput <= 0) return showToast('Lütfen temettü tutarını girin');

  if (totalInput <= 0 && type !== 'DIVIDEND') {
    totalInput = type === 'BUY' ? (qty * unitInput + feeInput) : Math.max(0, qty * unitInput - feeInput);
  }

  if (type === 'SELL') {
    const warn = oversellMessage(symbol, date, qty);
    if (warn) return showToast(warn);
  }
  if (qaSaving) return; // kur beklenirken çift dokunuş ikinci kayıt açmasın
  qaSaving = true;
  let rates;
  try { rates = await fetchFxForDate(date); } finally { qaSaving = false; }
  const fx = rates.usdTry;
  let unitUSD, feeUSD, totalUSD;
  if (currency === 'TRY') {
    unitUSD = unitInput / fx; feeUSD = feeInput / fx; totalUSD = totalInput / fx;
  } else if (currency === 'EUR') {
    const eurUsd = rates.eurUsd;
    unitUSD = unitInput * eurUsd; feeUSD = feeInput * eurUsd; totalUSD = totalInput * eurUsd;
  } else {
    unitUSD = unitInput; feeUSD = feeInput; totalUSD = totalInput;
  }

  const catMatch = (typeof LOCAL_CATALOG !== 'undefined') ? LOCAL_CATALOG.find(i => i.s === symbol) : null;
  const name = catMatch ? catMatch.n : symbol;

  state.transactions.unshift({
    id: Date.now().toString(),
    date, type, symbol, name, category,
    qty: type === 'DIVIDEND' ? 0 : qty,
    unitUSD, feeUSD, totalUSD,
    fxAtTrade: fx,
    tradeCurrency: currency,
    platform,
    note: note || 'Kolay Ekle',
    tags: ['kolay-ekle']
  });

  saveState();
  // Yeni varlığın canlı fiyatını hemen tazele
  if (category === 'US' || (category === 'BIST' && symbol.endsWith('.IS'))) {
    fetchStockQuote(symbol).then(() => { saveState(); renderAll(); });
  } else if (category === 'CRYPTO') {
    refreshCryptoPrices([symbol]).then(() => { saveState(); renderAll(); });
  }

  clearQaState();
  switchTab('portfolio');
  renderAll();
  showToast(rates.found ? `${symbol} portföye eklendi!` : `${symbol} eklendi — ${date} kuru alınamadı, güncel kur kullanıldı`);
}

function sendQaToTradeForm() {
  const symbol = document.getElementById('qaSymbol').value.trim().toUpperCase();
  const category = document.getElementById('qaCategory').value;
  if (!symbol) return showToast('Önce geçerli bir sembol girin');
  const catMatch = (typeof LOCAL_CATALOG !== 'undefined') ? LOCAL_CATALOG.find(i => i.s === symbol) : null;
  selectAsset(symbol, catMatch ? catMatch.n : symbol, category);
  setTradeType(document.getElementById('qaType').value);
  setTradeCurrency(document.getElementById('qaCurrency').value);
  document.getElementById('tradeDateInput').value = document.getElementById('qaDate').value;
  document.getElementById('tradePlatformInput').value = document.getElementById('qaPlatform').value;
  document.getElementById('tradeQtyInput').value = document.getElementById('qaQty').value;
  document.getElementById('tradePriceInput').value = document.getElementById('qaPrice').value;
  document.getElementById('tradeFeeInput').value = document.getElementById('qaFee').value;
  document.getElementById('tradeTotalInput').value = document.getElementById('qaTotal').value;
  document.getElementById('tradeNoteInput').value = document.getElementById('qaNote').value;
  ui.userEditedPrice = true;
  onTradeDateChange(); // işlem gününün kurunu getir
  switchTab('trade');
  showToast('Veriler İşlem Ekle formuna aktarıldı');
}

function clearQaState() {
  qaCurrentDataUrl = null;
  document.getElementById('qaFileInput').value = '';
  document.getElementById('qaDropPlaceholder').classList.remove('hidden');
  document.getElementById('qaPreviewWrap').classList.add('hidden');
  document.getElementById('qaResultCard').classList.add('hidden');
  setQaProgress(false, '', 0);
}

function initQuickAdd() {
  updateQaEngineBadge();
  const dz = document.getElementById('qaDropzone');
  const fi = document.getElementById('qaFileInput');
  if (!dz || !fi) return;

  dz.addEventListener('click', e => {
    if (e.target.closest('button')) return;
    fi.click();
  });
  fi.addEventListener('change', e => {
    if (e.target.files?.[0]) handleQaFile(e.target.files[0]);
  });

  dz.addEventListener('dragover', e => { e.preventDefault(); dz.classList.add('border-blue-500'); });
  dz.addEventListener('dragleave', () => dz.classList.remove('border-blue-500'));
  dz.addEventListener('drop', e => {
    e.preventDefault();
    dz.classList.remove('border-blue-500');
    if (e.dataTransfer.files?.[0]) handleQaFile(e.dataTransfer.files[0]);
  });

  // Ctrl+V ile ekran görüntüsü yapıştırma
  window.addEventListener('paste', e => {
    const sec = document.getElementById('tab-quickadd');
    if (!sec || sec.classList.contains('hidden')) return;
    const items = e.clipboardData?.items || [];
    for (const item of items) {
      if (item.type.startsWith('image/')) {
        e.preventDefault();
        handleQaFile(item.getAsFile());
        break;
      }
    }
  });

  document.getElementById('btnToggleAiKey')?.addEventListener('click', () => {
    const p = document.getElementById('qaAiKeyPanel');
    p.classList.toggle('hidden');
    if (!p.classList.contains('hidden')) document.getElementById('qaGeminiKeyInput').value = getGeminiKey();
  });
  document.getElementById('btnSaveGeminiKey')?.addEventListener('click', () => {
    const k = document.getElementById('qaGeminiKeyInput').value.trim();
    try {
      if (k) localStorage.setItem(QA_KEY_STORAGE, k);
      else localStorage.removeItem(QA_KEY_STORAGE);
    } catch (e) {}
    updateQaEngineBadge();
    document.getElementById('qaAiKeyPanel').classList.add('hidden');
    showToast(k ? 'Gemini Vision AI aktif edildi' : 'Yerel OCR moduna geçildi');
  });

  document.getElementById('btnQaReanalyze')?.addEventListener('click', analyzeQaImage);
  document.getElementById('btnQaClear')?.addEventListener('click', clearQaState);
  document.getElementById('btnQaConfirmSave')?.addEventListener('click', confirmQaSave);
  document.getElementById('btnQaSendToForm')?.addEventListener('click', sendQaToTradeForm);
  ['qaQty', 'qaPrice', 'qaFee', 'qaType'].forEach(id => {
    document.getElementById(id)?.addEventListener('input', recalcQaTotals);
    document.getElementById(id)?.addEventListener('change', recalcQaTotals);
  });
}

window.addEventListener('DOMContentLoaded', initQuickAdd);
