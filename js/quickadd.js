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
    s.src = 'vendor/tesseract/tesseract.min.js';
    s.onload = () => resolve(window.Tesseract);
    s.onerror = () => { tesseractLoader = null; s.remove(); reject(new Error('Tesseract.js yüklenemedi')); };
    document.head.appendChild(s);
  });
  return tesseractLoader;
}

/* ---------------- GEMİNİ VİSİON AI OKUYUCU ---------------- */
// Sırayla denenir: model kapatılır veya yoğun olursa sonrakine geçilir
const GEMINI_MODELS = ['gemini-3.8-flash', 'gemini-3.5-flash-lite'];

async function parseWithGeminiVision(dataUrl, mime, apiKey) {
  const base64 = dataUrl.split(',')[1];
  const allInst = (typeof INSTITUTION_GROUPS !== 'undefined' ? INSTITUTION_GROUPS.flatMap(g => g.items) : []).join(', ');
  const prompt = `Sen bir finansal yatırım dekontu / borsa ekran görüntüsü okuyucususun.
Görseldeki yatırım işlemini oku ve YALNIZCA geçerli bir JSON nesnesi döndür:
{
  "symbol": "Ticker (ABD: AAPL, VOO; BIST: THYAO.IS; TEFAS fonu: 3 harfli kod, TTE; Kripto: BTC; Gram Altın: GAU; Ons Altın: XAU; Gümüş: XAG; Döviz: USD, EUR)",
  "category": "US | TOKENIZED | BIST | CRYPTO | METAL | FOREX",
  "type": "BUY | SELL | DIVIDEND",
  "currency": "TRY | USD | EUR",
  "date": "YYYY-MM-DD",
  "qty": 0, "unitPrice": 0, "fee": 0, "total": 0,
  "platform": "Listeden kurum adı: ${allInst}"
}
Kurallar:
- Görselde yazmayan veya okuyamadığın alana null yaz; ASLA tahmin etme.
- Sayılar saf JSON number olsun: 1.250,50 -> 1250.5
- date işlemin gerçekleştiği gündür; valör/takas tarihi değildir. Bugün ${localDateStr()}.
- unitPrice gerçekleşen/ortalama fiyattır, limit fiyatı değildir.
- fee tüm komisyon, BSMV ve ücretlerin toplamıdır. total komisyon dahil net tutardır; temettüde vergi sonrası net tutardır.
- TEFAS fonları BIST kategorisindedir ve .IS almaz; BIST hisseleri .IS alır.
- Kripto paritesinden USDT/TRY ekini çıkar; USDT işlemlerinde currency USD olur.
- Döviz alımında qty alınan döviz miktarı, unitPrice kur, currency ödenen paradır.
- Fon adındaki "Dividend/Temettü" kelimesi işlemi DIVIDEND yapmaz.`;

  let lastErr;
  for (const model of GEMINI_MODELS) {
    let res;
    try {
      res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-goog-api-key': apiKey },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }, { inline_data: { mime_type: mime || 'image/png', data: base64 } }] }],
          generationConfig: { responseMimeType: 'application/json' }
        })
      });
    } catch (e) { throw new Error('Gemini bağlantısı kurulamadı'); }
    if (!res.ok) {
      const errTxt = await res.text().catch(() => '');
      lastErr = new Error(`Gemini API hatası (${res.status}): ${errTxt.slice(0, 120)}`);
      if (res.status === 401 || res.status === 403) break;
      continue;
    }
    try {
      const json = await res.json();
      const text = (json?.candidates?.[0]?.content?.parts || []).filter(p => !p.thought).map(p => p.text || '').join('');
      let obj = JSON.parse(text.slice(text.search(/[[{]/), Math.max(text.lastIndexOf('}'), text.lastIndexOf(']')) + 1));
      if (Array.isArray(obj)) obj = obj[0];
      if (!obj || typeof obj !== 'object') throw new Error('boş');
      return { parsed: checkGeminiResult(obj), rawText: JSON.stringify(obj, null, 2), engine: 'Gemini Vision AI' };
    } catch (e) { lastErr = new Error('Gemini yanıtı okunamadı'); }
  }
  throw lastErr;
}

// Yapay zekânın cevabı da yerel okuyucuyla aynı denetimden geçer
function checkGeminiResult(o) {
  const warnings = [];
  const warn = (field, msg) => warnings.push({ field, msg });
  const num = v => Math.max(0, parseLocaleNum(v));
  const pick = (v, list) => (list.includes(v) ? v : '');
  let symbol = String(o.symbol || '').trim().toUpperCase();
  const category = pick(o.category, ['US', 'TOKENIZED', 'BIST', 'CRYPTO', 'METAL', 'FOREX']) || 'US';
  if (category === 'CRYPTO') symbol = symbol.replace(/[-/_]?(USDT|USDC|TRY|TL|USD)$/, m => (m === symbol ? m : ''));
  if (category === 'BIST' && /^[A-Z]{4,6}$/.test(symbol)) symbol += '.IS';
  if (!symbol) warn('symbol', 'Sembol bulunamadı, elle yaz');
  const type = pick(o.type, ['BUY', 'SELL', 'DIVIDEND']) || 'BUY';
  if (type !== o.type) warn('type', 'Alış mı satış mı olduğu net değil');
  const currency = pick(o.currency, ['TRY', 'USD', 'EUR']) || (category === 'BIST' || category === 'METAL' ? 'TRY' : 'USD');
  if (currency !== o.currency) warn('currency', 'Para birimi görselde yazmıyor, kontrol et');
  const d = /^\d{4}-\d{2}-\d{2}$/.test(o.date || '') ? qaParseDate(o.date, false) : null;
  if (!d) warn('date', 'Tarih görselde bulunamadı, bugün yazıldı');
  else if (d.v > localDateStr()) warn('date', 'Tarih ileri bir gün görünüyor');
  let qty = num(o.qty), unitPrice = num(o.unitPrice), total = num(o.total);
  const fee = num(o.fee);
  if (type === 'DIVIDEND') {
    if (!total) warn('total', 'Temettü tutarı okunamadı');
  } else {
    const s = type === 'BUY' ? 1 : -1;
    const gross = qty * unitPrice;
    const near = (a, b) => Math.abs(a - b) <= Math.max(0.02, b * 0.004);
    if (gross > 0 && total > 0) {
      if (fee > 0 && Math.abs(gross - total) < Math.abs(gross + s * fee - total) && near(gross, total)) total = gross + s * fee; // komisyonsuz tutar verilmiş
      if (!near(gross + s * fee, total)) warn('total', 'Adet × fiyat ± komisyon toplamı tutmuyor; rakamları görselle karşılaştır');
    } else if (gross > 0) { total = gross + s * fee; warn('total', 'Toplam görselde yok; adet × fiyattan hesaplandı'); }
    else if (total > 0 && unitPrice > 0) { qty = +((total - s * fee) / unitPrice).toFixed(8); warn('qty', 'Adet görselde yok; toplamdan hesaplandı'); }
    else if (total > 0 && qty > 0) { unitPrice = +((total - s * fee) / qty).toFixed(8); warn('price', 'Birim fiyat görselde yok; toplamdan hesaplandı'); }
    if (!qty) warn('qty', 'Adet okunamadı');
    if (!unitPrice) warn('price', 'Birim fiyat okunamadı');
  }
  const known = typeof INSTITUTION_GROUPS !== 'undefined' ? INSTITUTION_GROUPS.flatMap(g => g.items) : [];
  const platform = known.includes(o.platform) ? o.platform : '';
  return { symbol, category, type, currency, date: d ? d.v : localDateStr(), qty, unitPrice, fee, total, platform, warnings, note: platform ? `${platform} dekontundan okundu` : 'Ekran görüntüsünden okundu' };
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

/* ---- Sayı okuma ---- */
const QA_NUM = /\d[\d.,]*\d|\d/g;

// "1.250" Türkçede bin iki yüz elli, İngilizcede 1,25'tir: ekrandaki diğer sayılardan yazım biçimini çıkar
function qaNumberStyle(text) {
  let tr = 0, en = 0;
  (qaStripDates(text).match(QA_NUM) || []).forEach(s => {
    if (/\.\d{3},\d+$/.test(s) || /^\d+,(\d{1,2}|\d{4,})$/.test(s)) tr++;
    else if (/,\d{3}\.\d+$/.test(s) || /^\d+\.(\d{1,2}|\d{4,})$/.test(s)) en++;
  });
  return tr > en ? 'tr' : en > tr ? 'en' : '';
}

function qaStripDates(s) {
  return s
    .replace(/\b\d{1,4}[./-]\d{1,2}[./-]\d{2,4}\b/g, ' ')
    .replace(/\b\d{1,2}:\d{2}(:\d{2})?\b/g, ' ')
    .replace(/%\s*\d+([.,]\d+)?|\d+([.,]\d+)?\s*%/g, ' ');
}

// Bir sayının olası okunuşları; pen küçüldükçe daha olası
function qaReadings(raw, style, money, marked, lira1 = '') {
  const out = [];
  const add = (v, dec, pen, cut = false) => { if (v > 0 && isFinite(v) && !out.some(o => o.v === v)) out.push({ v, dec, pen, cut, bare: !marked }); };
  const m = raw.match(/^(\d{1,3})([.,])(\d{3})$/);
  if (m && m[1] !== '0') {
    const thousand = style ? (style === 'tr') === (m[2] === '.') : m[2] === '.';
    add(+(m[1] + m[3]), 0, thousand ? 0 : 1);
    add(+`${m[1]}.${m[3]}`, 3, thousand ? 1 : 0);
  } else {
    if (/^\d{1,3}(\.\d{3}){2,}$|^\d{1,3}(,\d{3}){2,}$/.test(raw)) { // "3.016.875": son ayraç ondalık olabilir
      const k = raw.length - 4;
      add(+`${raw.slice(0, k).replace(/[.,]/g, '')}.${raw.slice(k + 1)}`, 3, 1);
    }
    const lastSep = Math.max(raw.lastIndexOf(','), raw.lastIndexOf('.'));
    const tail = lastSep < 0 ? '' : raw.slice(lastSep + 1);
    const same = !(raw.includes(',') && raw.includes('.')) && (raw.match(/[.,]/g) || []).length > 1;
    if (same && tail.length !== 3) add(+`${raw.slice(0, lastSep).replace(/[.,]/g, '')}.${tail}`, tail.length, 0); // "1.250.0"
    else add(parseLocaleNum(raw), tail.length === 3 && (raw.match(/[.,]/g) || []).length > 1 && !/[.].*,|,.*[.]/.test(raw) ? 0 : tail.length, 0);
  }
  // Okuyucu ₺/$ işaretini bazen rakam sanır: "₺312,50" -> "5312,50"
  if (money && !marked && /^\d{2,}/.test(raw)) {
    const cut = raw.slice(1).replace(/^[.,]/, '');
    if (/^[1-9]|^0[.,]/.test(cut)) qaReadings(cut, style, false, true).slice(0, 1).forEach(r => {
      const likely = lira1 && raw[0] === '1';
      if (likely) out.forEach(o => { o.pen += lira1 === 'sure' ? 1.5 : 0; });
      add(r.v, r.dec, likely ? (lira1 === 'sure' ? 0 : 0.5) : 2, true);
    });
  }
  if (money && /^\d{3,}$/.test(raw)) add(+raw / 100, 2, 3); // virgülü okunmamış kuruş
  return out;
}

function qaCandidates(value, style, money, lira1 = '') {
  const s = qaStripDates(value)
    .replace(/\b[\dOolI.,]*\d[\dOolI.,]*\b/g, t => t.replace(/[Oo]/g, '0').replace(/[lI]/g, '1'))
    .replace(/(\d)\s(?=\d{3}[.,]\d)/g, '$1');
  const out = [];
  let i = 0;
  for (const m of s.matchAll(QA_NUM)) {
    const marked = /[₺$€£¢&©®]\s*$/.test(s.slice(0, m.index));
    const unit = (s.slice(m.index + m[0].length).match(/^\s*([A-Za-z]{2,10}|[₺$€])/) || [])[1] || '';
    qaReadings(m[0], style, money, marked || /^\s*(TL|TRY|₺|USD|USDT)\b/.test(s.slice(m.index + m[0].length)), lira1).forEach(r => out.push({ ...r, pen: r.pen + i * 0.3, unit: unit.toUpperCase() }));
    i++;
  }
  return out;
}

/* ---- Tarih okuma ---- */
const QA_MONTHS = {
  ocak: 1, oca: 1, january: 1, jan: 1, subat: 2, sub: 2, february: 2, feb: 2, mart: 3, mar: 3, march: 3,
  nisan: 4, nis: 4, april: 4, apr: 4, mayis: 5, may: 5, haziran: 6, haz: 6, june: 6, jun: 6,
  temmuz: 7, tem: 7, july: 7, jul: 7, agustos: 8, agu: 8, august: 8, aug: 8, eylul: 9, eyl: 9, september: 9, sept: 9, sep: 9,
  ekim: 10, eki: 10, october: 10, oct: 10, kasim: 11, kas: 11, november: 11, nov: 11, aralik: 12, ara: 12, december: 12, dec: 12
};
const QA_MONTH_RE = Object.keys(QA_MONTHS).sort((a, b) => b.length - a.length).join('|');

function qaParseDate(text, english) {
  const n = normalizeTr(text);
  const today = localDateStr();
  const iso = (y, m, d) => {
    y = +y; m = +m; d = +d;
    if (y < 100) y += 2000;
    const t = new Date(y, m - 1, d);
    return y >= 2000 && y < 2100 && t.getMonth() === m - 1 && t.getDate() === d
      ? `${y}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}` : '';
  };
  let m = n.match(/\b(20\d{2})[-./](\d{1,2})[-./](\d{1,2})(?!\d)/);
  if (m) { const v = iso(m[1], m[2], m[3]); if (v) return { v }; }
  m = n.match(/\b(\d{2})1(\d{2})[/1](20\d{2})\b/) || n.match(/\b(\d{2})\/(\d{2})1(20\d{2})\b/); // "21/06" -> "21106"
  if (m) { const v = iso(m[3], m[2], m[1]); if (v) return { v, unsure: true }; }
  m = n.match(/\b(\d{1,2})([-./])(\d{1,2})\2(20\d{2}|\d{2})\b/);
  if (m) {
    const dmy = iso(m[4], m[3], m[1]), mdy = iso(m[4], m[1], m[3]);
    if (!dmy || !mdy || dmy === mdy) { if (dmy || mdy) return { v: dmy || mdy }; }
    else {
      const us = english && m[2] === '/';
      let v = us ? mdy : dmy;
      const other = us ? dmy : mdy;
      if (v > today && other <= today) v = other;
      return { v, unsure: us };
    }
  }
  const withYear = (d, mon, y) => {
    if (y) return iso(y, QA_MONTHS[mon], d);
    const v = iso(today.slice(0, 4), QA_MONTHS[mon], d);
    return v > today ? iso(+today.slice(0, 4) - 1, QA_MONTHS[mon], d) : v; // yıl yazmıyorsa en yakın geçmiş
  };
  m = n.match(new RegExp(`\\b(\\d{1,2})[\\s./-]*(${QA_MONTH_RE})\\b\\.?[\\s,./-]*(20\\d{2})?`));
  if (m) { const v = withYear(m[1], m[2], m[3]); if (v) return { v, unsure: !m[3] }; }
  m = n.match(new RegExp(`\\b(${QA_MONTH_RE})\\.?\\s*(\\d{1,2})\\b(?!:)[\\s,]*(20\\d{2})?`));
  if (m) { const v = withYear(m[2], m[1], m[3]); if (v) return { v, unsure: !m[3] }; }
  m = n.match(new RegExp(`\\b(\\d{1,2})\\s*(${QA_MONTH_RE})[a-z]{0,6}\\s*(20\\d{2})\\b`)); // "22 Eyliil 2026"
  if (m) { const v = iso(m[3], QA_MONTHS[m[2]], m[1]); if (v) return { v }; }
  if (/\b(bugun|today)\b/.test(n)) return { v: today };
  if (/\b(dun|yesterday)\b/.test(n)) {
    const y = new Date(); y.setDate(y.getDate() - 1);
    return { v: `${y.getFullYear()}-${String(y.getMonth() + 1).padStart(2, '0')}-${String(y.getDate()).padStart(2, '0')}` };
  }
  return null;
}

/* ---- Satır etiketleri: ilk uyan geçerlidir ---- */
const QA_LABELS = [
  ['skip', /\b(emir|islem|order|dekont|referans|fis|sira|hesap|musteri|sozlesme|trade)\s*(no|id|numarasi|number)\b|\b(iban|tckn|bakiye\w*|balance|kullanilabilir|available|guncel fiyat|piyasa fiyati|son fiyat|current price|market price|gunluk|degisim|kar\s*\/\s*zarar|telefon|hisse basi|per share)\b/],
  ['lateDate', /\b(valor|takas|settlement|gecerlilik)\b/],
  ['side', /\b(islem|emir|order)\s*(yonu|tipi|turu|side|type)\b|^\s*(yon|side|al\s*\/\s*sat)\b/],
  ['date', /\b(tarih\w*|date|zaman\w*|time|saat)\b/],
  ['symbol', /\b(sembol|symbol|ticker|(hisse|fon|menkul|kiymet)\s*(kodu|adi)|menkul( kiymet)?|kiymet|enstruman|instrument|varlik|parite|pair)\b/],
  ['tax', /\b(stopaj|withholding|vergi|tax)\b/],
  ['fee', /\b(fees?|komisyon\w*|commission|(islem|hizmet) (ucreti|bedeli)|ucret\w*|masraf\w*|bsmv|kesinti\w*)\b/],
  ['limit', /\b(limit|tetik\w*|stop|emir) (fiyat\w*|price)\b/],
  ['price', /\b(fiyat\w*|price|kur|kuru|maliyeti?|rate)\b/],
  ['gross', /\b(islem (tutari|hacmi)|brut\w*|gross|trade value|(filled|order|executed) value|ara toplam|subtotal|hacim)\b/],
  ['qty', /\b(adet|adedi|adeti|miktar\w*|lot|shares?|quantity|qty|filled|executed|gram|nominal|units?)\b/],
  ['net', /\b(toplam (tutar|odenen|odeme|maliyet)\w*|net\b.*|total (cost|amount|proceeds)|genel toplam|odenen\w*|odenecek\w*|tahsil\w*|alinan tutar|satilan tutar|karsiligi)/],
  ['total', /\b(toplam|total|tutar\w*|amount|value)\b/]
];
const qaLabel = text => {
  const n = normalizeTr(text);
  if (/\btotal cost|toplam maliyet/.test(n)) return 'net';
  const hit = QA_LABELS.find(([, re]) => re.test(n));
  return hit ? hit[0] : '';
};

const QA_CRYPTO = new Set(('BTC ETH SOL BNB XRP AVAX LINK TON SUI RENDER DOGE ADA DOT TRX SHIB PEPE LTC BCH MATIC POL UNI ATOM NEAR APT ARB OP FIL ICP ETC XLM HBAR VET ALGO INJ AAVE FET ' +
  'GRT SAND MANA AXS CHZ GALA ENA WLD SEI TIA JUP BONK FLOKI WIF ONDO KAS MKR LDO RUNE STX XMR EOS XTZ THETA HOT').split(' '));
const QA_CRYPTO_PLATFORMS = /Binance|OKX|Bybit|KuCoin|Gate|MEXC|Bitget|Coinbase|Kraken|BtcTurk|Paribu|Bitexen|Icrypex|CoinTR|Bitlo|Ledger|MetaMask/;
const QA_FIAT = { TRY: 'TRY', TL: 'TRY', USD: 'USD', USDT: 'USD', USDC: 'USD', BUSD: 'USD', FDUSD: 'USD', EUR: 'EUR', GBP: 'GBP', CHF: 'CHF' };

const STOP_TICKERS = new Set(('BUY SELL ALIS SATIS ALIŞ SATIŞ ALIM SATIM AL SAT USD TRY EUR GBP CHF TL USDT USDC ETF ETFS TYPE DATE ORDER FEES FEE DAY TIME PRICE TOTAL ' +
  'COST VALUE TRADE MARKET LIMIT FILLED SHARES SHARE AVG STATUS MIDAS BINANCE OKX BYBIT PARIBU BTCTURK ZIRAAT GARANTI BBVA AKBANK QNB TEB BANK BANKA BANKASI ' +
  'BIST NYSE NASDAQ INC CORP LTD PLC AS A.S US USA TR AM PM GMT UTC LTE VPN ID NO VE ADET LOT KUR NET TARIH TOPLAM TUTAR FIYAT HISSE EMIR ISLEM DEKONT BSMV KDV SWIFT IBAN ' +
  'FON FONU TEFAS YATIRIM MENKUL KOMISYON GRAM ALTIN GUMUS DOVIZ OK HD SMS PDF TÜRK TURK HAVA YOLLARI KREDI SPOT LONG SHORT BOT SLD COST').split(' '));

function qaCatalogMatch(tok) {
  if (typeof LOCAL_CATALOG === 'undefined') return null;
  return LOCAL_CATALOG.find(i => i.s === tok) || LOCAL_CATALOG.find(i => i.s === `${tok}.IS`) || null;
}

// rows: [[{ text, x0, x1 }]] — aynı satırdaki sütunlar ayrı hücre
function parseReceiptRows(rows, rawText) {
  // "VOO" bazen "vVOO" okunur
  rows = rows.map(r => r.map(c => ({ ...c, text: c.text.replace(/(^|\s)([a-z])([A-Z]{2,6})(?=\s|$)/g, (m, a, x, t) => (x.toUpperCase() === t[0] ? a + t : m)) })));
  let text = rawText || rows.map(r => r.map(c => c.text).join(' ')).join('\n');
  const norm = normalizeTr(text);
  const english = !/\b(alis|satis|tarih\w*|fiyat\w*|miktar|adet|tutar\w*|toplam|islem|komisyon)\b/.test(norm);
  const style = qaNumberStyle(text);
  const warnings = [];
  const warn = (field, msg) => warnings.push({ field, msg });

  // 1. Etiket -> değer eşleştirmesi (aynı hücre, yandaki hücre veya altındaki hücre)
  const fields = [];
  const free = []; // etiketsiz hücreler
  const used = new Set();
  const hasValue = (c, kind) => {
    if (kind === 'date' || kind === 'lateDate') return !!qaParseDate(c.text, english);
    if (kind === 'symbol') return /\b[A-Z][A-Z0-9]{1,9}\b/.test(c.text);
    if (kind === 'side') return /\b(al|sat|alis|satis|alim|satim|buy|sell)\b/.test(normalizeTr(c.text));
    return /\d/.test(qaStripDates(c.text));
  };
  rows.forEach((row, ri) => row.forEach((c, ci) => {
    if (used.has(c)) return;
    const kind = qaLabel(c.text);
    if (!kind) { free.push(c); return; }
    let val = null;
    const next = row[ci + 1];
    const selfHas = kind === 'symbol'
      ? /(kodu|sembol|symbol|ticker|kiymet|menkul|adi|varlik|parite|pair)\W+\S/.test(normalizeTr(c.text)) && hasValue(c, kind)
      : kind === 'side' ? hasValue({ text: c.text.replace(/al\s*\/\s*sat/i, '') }, kind) : hasValue(c, kind);
    if (selfHas) val = c;
    else if (next && !qaLabel(next.text) && (hasValue(next, kind) || !rows[ri + 1])) val = next;
    else if (rows[ri + 1]) {
      val = rows[ri + 1].filter(b => !used.has(b) && !qaLabel(b.text) && hasValue(b, kind))
        .sort((a, b) => Math.min(Math.abs(a.x0 - c.x0), Math.abs(a.x1 - c.x1)) - Math.min(Math.abs(b.x0 - c.x0), Math.abs(b.x1 - c.x1)))[0] || null;
    }
    if (val && val !== c) used.add(val);
    fields.push({ kind, label: c.text, text: val ? val.text : '', own: val === c });
  }));
  const of = (...k) => fields.filter(f => k.includes(f.kind) && f.text);

  // 2. Kurum
  let platform = '';
  for (const [name, keys] of PLATFORM_ALIASES) {
    if (keys.some(k => new RegExp(`(^|[^a-z0-9])${k.trim().replace(/[.]/g, '\\.')}($|[^a-z0-9])`).test(norm))) { platform = name; break; }
  }

  // 3. İşlem türü
  const BUY = /\b(alis|alim|alimi|alindi|al|buy|bought|bot)\b/, SELL = /\b(satis|satisi|satim|satimi|satildi|sat|sell|sold|sld)\b/;
  const vote = { BUY: 0, SELL: 0 };
  rows.flat().forEach(c => {
    const n = normalizeTr(c.text);
    const b = BUY.test(n), s = SELL.test(n);
    if (b === s) return; // ikisi birden: "Alış / Satış" sekmesi
    const kind = qaLabel(c.text);
    vote[b ? 'BUY' : 'SELL'] += kind === 'side' ? 5 : kind ? 0.5 : n.length < 40 ? 2 : 1;
  });
  of('side').forEach(f => {
    const n = normalizeTr(f.text);
    if (BUY.test(n) !== SELL.test(n)) vote[BUY.test(n) ? 'BUY' : 'SELL'] += 5;
  });
  let type = vote.SELL > vote.BUY ? 'SELL' : 'BUY';
  let typeKnown = vote.SELL !== vote.BUY;
  // "Schwab US Dividend Equity ETF" bir fon adıdır, temettü ödemesi değildir
  const paid = /\b(temettu|kar payi|dividend)\s*(odeme\w*|gelir\w*|alindi|yatirildi|tutar\w*|dagitim\w*|payment|received|paid|income|credit|\/)|\bcash dividend\b/.test(norm);
  const sideStrong = Math.max(vote.BUY, vote.SELL) >= 2;
  if (paid || (!sideStrong && /\b(temettu|kar payi|dividend)\b/.test(norm))) { type = 'DIVIDEND'; typeKnown = true; }
  else if (vote.BUY >= 2 && vote.SELL >= 2 && Math.abs(vote.BUY - vote.SELL) < 3) typeKnown = false;

  // 4. Tarih: işlem tarihi > etiketsiz tarih > valör
  let dateHit = null;
  for (const t of [...of('date').sort((a, b) => /islem|gerceklesme|trade|filled/.test(normalizeTr(b.label)) - /islem|gerceklesme|trade|filled/.test(normalizeTr(a.label))).map(f => f.text), ...free.map(c => c.text), ...of('side', 'symbol').map(f => f.text)]) {
    dateHit = qaParseDate(t, english);
    if (dateHit) break;
  }
  if (!dateHit) {
    dateHit = of('lateDate').map(f => qaParseDate(f.text, english)).find(Boolean);
    if (dateHit) warn('date', 'Yalnızca valör/takas tarihi bulundu, işlem gününü kontrol et');
  } else if (dateHit.unsure) warn('date', 'Tarih belirsiz yazılmış, gün/ay/yılı kontrol et');
  if (!dateHit) warn('date', 'Tarih görselde bulunamadı, bugün yazıldı');
  const date = dateHit ? dateHit.v : localDateStr();
  if (date > localDateStr()) warn('date', 'Tarih ileri bir gün görünüyor');

  // 5. Sembol
  let symbol = '', category = '', quote = '';
  const take = (s, c) => { symbol = s; category = c; };
  const fromToken = tok => {
    tok = tok.replace(/\.(IS|E)$/, '');
    if (!/^[A-Z][A-Z0-9.]{0,9}$/.test(tok) || STOP_TICKERS.has(tok)) return false;
    const hit = qaCatalogMatch(tok);
    if (hit) { take(hit.s, hit.c); return true; }
    if (QA_CRYPTO.has(tok)) { take(tok, 'CRYPTO'); return true; }
    if (tok.length < 2) return false;
    take(tok, '');
    return true;
  };
  text = text.replace(/\b([A-Z][A-Z0-9]{1,9})[Il|1](TRY|TL|USDT|USDC)\b/g, (m, b, q) => (QA_CRYPTO.has(b) ? `${b}/${q}` : m)); // "AVAX/TRY" -> "AVAXITRY"
  const pair = [...text.matchAll(/\b([A-Z][A-Z0-9]{1,9})\s*[/_-]\s*(USDT|USDC|BUSD|FDUSD|TRY|TL|USD|EUR)\b/g), ...text.matchAll(/\b([A-Z][A-Z0-9]{1,9}?)()(USDT|USDC|FDUSD)\b/g)]
    .map(m => [m[1], m[3] || m[2]]).find(([b]) => !STOP_TICKERS.has(b) || QA_FIAT[b]);
  const bankFx = /\bdoviz (alis|satis|alim|satim|al|sat|islem)/.test(norm);
  if (pair && QA_FIAT[pair[0]] && QA_FIAT[pair[0]] !== 'TRY' && !bankFx) {
    if (!of('symbol').some(f => (f.text.match(/\b[A-Z][A-Z0-9]{1,9}\b/g) || []).some(t => !STOP_TICKERS.has(t))) && /[A-Z]{3}/.test(pair[0]) && !free.some(c => /^[A-Z]{2,6}$/.test(c.text) && !STOP_TICKERS.has(c.text))) {
      take(QA_FIAT[pair[0]], 'FOREX'); quote = QA_FIAT[pair[1]];
    }
  } else if (pair && !QA_FIAT[pair[0]]) {
    const metal = { XAU: 'XAU', XAG: 'XAG', GAU: 'GAU', PAXG: '' }[pair[0]];
    take(metal || pair[0], metal ? 'METAL' : 'CRYPTO');
    quote = QA_FIAT[pair[1]];
  }
  if (!symbol) {
    for (const f of of('symbol')) {
      const src = f.own ? f.text.replace(/^[^A-Z]*\b(Sembol|SEMBOL|Symbol|Ticker|Varlık|Enstrüman|(Hisse|Fon|Menkul|Kıymet)( Kodu| Adı| Kıymet)?)\b/i, '') : f.text;
      if ((src.match(/\b[A-Z][A-Z0-9.]{1,9}\b/g) || []).some(fromToken)) {
        if (!category && /fon/.test(normalizeTr(f.label)) && symbol.length === 3) category = 'BIST';
        break;
      }
    }
  }
  if (!symbol) {
    if (/\b(ons altin|xau)\b/.test(norm)) take('XAU', 'METAL');
    else if (/\b(ons gumus)\b/.test(norm)) take('XAG', 'METAL');
    else if (/\b(gram|has|24 ayar|vadesiz) altin|\bgau\b|\baltin (alis|satis|al|sat|alim|satim|gram|hesab\w*|islem\w*)\b/.test(norm)) take('GAU', 'METAL');
    else if (/\b(gram|vadesiz) gumus|\bxag\b|\bgumus (alis|satis|al|sat|alim|satim|gram|hesab\w*|islem\w*)\b/.test(norm)) take('XAG', 'METAL');
    else if (/\bplatin (alis|satis|al|sat|gram)|\bxpt\b/.test(norm)) take('XPT', 'METAL');
  }
  if (!symbol && bankFx) {
    const f = norm.match(/\b(usd|eur|gbp|chf|dolar|euro|sterlin|frank)\b/);
    if (f) take({ dolar: 'USD', euro: 'EUR', sterlin: 'GBP', frank: 'CHF' }[f[1]] || f[1].toUpperCase(), 'FOREX');
  }
  if (!symbol) {
    // Tek başına duran büyük harfli kısaltma en güçlü adaydır; büyük/küçük harf korunur ki "Link" kripto sanılmasın
    const cands = [];
    rows.flat().forEach((c, i) => {
      if (qaLabel(c.text) && !/@|\badet\b|\blot\b|\bshares?\b/i.test(c.text)) return;
      const toks = c.text.replace(/[^A-Za-z0-9.ÇĞİÖŞÜçğıöşü\s]/g, ' ').split(/\s+/).filter(Boolean);
      toks.forEach((tk, j) => {
        const t = tk.replace(/\.$/, '');
        if (!/^[A-Z][A-Z0-9]{0,5}(\.IS|\.E)?$/.test(t) || STOP_TICKERS.has(t.replace(/\.(IS|E)$/, ''))) return;
        const clean = t.replace(/\.(IS|E)$/, '');
        const known = !!qaCatalogMatch(clean) || QA_CRYPTO.has(clean);
        if (clean.length < 2 && !(known && toks.length === 1)) return;
        cands.push({ t, score: (toks.length === 1 ? 4 : 0) + (known ? 3 : 0) + (j === 0 ? 1 : 0) + (clean !== t ? 3 : 0) + (new RegExp(`\\(${clean}\\)`).test(c.text) ? 3 : 0) - i * 0.1 });
      });
    });
    cands.sort((a, b) => b.score - a.score);
    if (cands[0]) {
      const is = cands[0].t.endsWith('.IS') || cands[0].t.endsWith('.E');
      fromToken(cands[0].t);
      if (is && !category) { category = 'BIST'; symbol += '.IS'; }
      if (cands[0].score < 3) warn('symbol', 'Sembol emin olunamadan seçildi, kontrol et');
    }
  }
  if (!symbol && /\b(usd|eur|gbp|chf)\s*\/\s*(try|tl)\b|\b(dolar|euro) (al|sat)/.test(norm)) {
    const f = norm.match(/\b(usd|eur|gbp|chf)\s*\/|\b(dolar|euro) (al|sat)/);
    take(f[1] ? f[1].toUpperCase() : f[2] === 'dolar' ? 'USD' : 'EUR', 'FOREX');
  }

  // Katalogda olmayan ama tek harfi karışmış olabilecek sembol: JEPO -> JEPQ
  if (symbol && !qaCatalogMatch(symbol) && category !== 'CRYPTO' && category !== 'FOREX') {
    const fold = x => x.replace('.IS', '').replace(/[0Q]/g, 'O').replace(/[1L]/g, 'I').replace(/5/g, 'S').replace(/8/g, 'B').replace(/6/g, 'G');
    const near = LOCAL_CATALOG.find(i => i.s.replace('.IS', '').length > 2 && fold(i.s) === fold(symbol));
    if (near) { warn('symbol', `Sembol "${symbol.replace('.IS', '')}" okundu, ${near.s} olarak düzeltildi; kontrol et`); take(near.s, near.c); }
  }

  // 6. Para birimi: önce fiyat satırı, sonra toplam, sonra tüm metin
  const currOf = s => {
    if (/₺|(^|[^A-Za-z])(TL|TRY)\b/.test(s)) return 'TRY';
    if (/\$|(^|[^A-Za-z])(USDT?|USDC|FDUSD)\b/.test(s)) return 'USD';
    if (/€|(^|[^A-Za-z])EUR\b/.test(s)) return 'EUR';
    if (/[£¢&©®]\s*\d|\d\s*[£¢&©®]/.test(s) && !/\bGBP\b/.test(text)) return 'TRY'; // okuyucu ₺ işaretini böyle görür
    return '';
  };
  let currency = quote || '';
  if (category === 'FOREX' && !currency) currency = symbol === 'USD' || /\b(TL|TRY)\b|₺/.test(text) ? 'TRY' : 'USD';
  if (!currency) for (const f of of('price', 'net', 'gross', 'total', 'fee', 'limit')) { currency = currOf(f.text); if (currency) break; }
  if (!currency) currency = currOf(text);
  if (!category && symbol) {
    const letters = /^[A-Z]{4,6}$/.test(symbol);
    if (typeof isTokenizedSymbol === 'function' && isTokenizedSymbol(symbol)) category = 'TOKENIZED';
    else if (QA_CRYPTO_PLATFORMS.test(platform)) category = 'CRYPTO';
    else if (/\b(yatirim fonu|tefas|fon (alim|alis|satim|satis))\b/.test(norm) && /^[A-Z0-9]{3}$/.test(symbol)) category = 'BIST';
    else if (letters && (currency === 'TRY' || (!currency && !english && /\b(hisse|lot|bist)\b/.test(norm)))) { category = 'BIST'; symbol += '.IS'; }
    else category = 'US';
  }
  if (!currency) {
    currency = category === 'BIST' || category === 'METAL' ? 'TRY' : 'USD';
    if (category !== 'BIST') warn('currency', 'Para birimi görselde yazmıyor, kontrol et');
  }
  if (category === 'BIST') currency = 'TRY';
  if (currency !== 'TRY' && currency !== 'USD' && currency !== 'EUR') { currency = 'USD'; warn('currency', 'Bu para birimi desteklenmiyor, tutarları kontrol et'); }

  // 7. Rakamlar
  // Okuyucu ₺ işaretini "1" sanabilir: para değerlerinin hepsi işaretsiz ve 1 ile başlıyorsa ilk 1'e güvenme
  let lira1 = '';
  if (currency === 'TRY') {
    const money = of('price', 'net', 'gross', 'total', 'fee', 'tax').map(f => qaStripDates(f.text)).filter(t => /\d/.test(t));
    const marked = money.filter(t => currOf(t));
    const bare = money.filter(t => !currOf(t));
    if (bare.length && bare.every(t => /^\D*1\d/.test(t))) {
      if (marked.some(t => /[₺£¢&€©®]\s*\d/.test(t))) lira1 = 'sure';
      else if (!marked.length && bare.length > 1) lira1 = 'maybe';
    }
  }
  const cand = (list, money) => list.flatMap((f, i) => qaCandidates(f.text, style, money, money ? lira1 : '').map(c => ({ ...c, pen: c.pen + i * 0.2, kind: f.kind })));
  let Q = cand(of('qty'), false);
  let P = cand([...of('price'), ...of('limit').map(f => ({ ...f, kind: 'limit' }))], true).map(c => (c.kind === 'limit' ? { ...c, pen: c.pen + 1 } : c));
  let T = cand(of('net'), true).concat(cand(of('gross', 'total'), true).map(c => ({ ...c, pen: c.pen + 0.1 })));
  const base = symbol.replace('.IS', '');

  if (category === 'FOREX') {
    // Bankalar iki tutar yazar: "1.000,00 USD" adet, "41.250,00 TL" toplamdır
    const all = Q.concat(T);
    Q = all.filter(c => c.unit === base);
    T = all.filter(c => c.unit !== base);
  }
  const at = text.match(/@\s*[$₺€]?\s*(\d[\d.,]*\d|\d)/);
  if (!P.length && at) P = qaCandidates(at[1], style, true);
  if (!Q.length) {
    const m = text.match(/(\d[\d.,]*\d|\d)\s*(adet|lot|shares?|pay|gram|gr)\b/i) || (base && text.match(new RegExp(`(\\d[\\d.,]*\\d|\\d)\\s*${base}\\b`)));
    if (m) Q = qaCandidates(m[1], style, false);
  }

  const feeRows = of('fee').map(f => {
    const c = qaCandidates(f.text, style, true, lira1);
    if (/^\D*[1-9]0[.,]0+\D*$/.test(f.text) && !currOf(f.text)) c.push({ v: 0, dec: 2, pen: lira1 ? (lira1 === 'sure' ? 0 : 0.5) : 2, unit: '', cut: true, bare: true }); // "₺0,00" -> "10,00"
    c.sort((a, b) => a.pen - b.pen);
    const fits = c.filter(x => x.pen < 2);
    const u = c[0]?.unit || '';
    if (c.length && u && !QA_FIAT[u] && !['₺', '$', '€'].includes(u) && category === 'CRYPTO') {
      if (u === base) return fits.map(x => ({ ...x, inBase: true }));
      warn('fee', `Komisyon ${u} olarak kesilmiş, tutarını ${currency} karşılığıyla yaz`);
      return [];
    }
    return c;
  }).filter(c => c.length);
  let F = [{ v: 0, dec: 9, pen: feeRows.length ? 4 : 0 }];
  if (feeRows.length) {
    const firsts = feeRows.map(c => c[0]);
    if (feeRows.length > 1 && !firsts.some(c => c.inBase)) F.push({ v: firsts.reduce((s, c) => s + c.v, 0), dec: 2, pen: 0, all: true });
    feeRows.forEach(c => c.forEach(x => F.push(feeRows.length > 1 ? { ...x, pen: x.pen + 0.5 } : x)));
  }
  const zeroFee = of('fee').some(f => /\b0([.,]0+)?\b/.test(f.text)) && !feeRows.length;

  let qty = 0, unitPrice = 0, fee = 0, total = 0, verified = false;
  if (type === 'DIVIDEND') {
    const pick = k => cand(of(k), true).sort((a, b) => a.pen - b.pen)[0]?.v || 0;
    total = pick('net') || pick('total') || pick('gross');
    // Brüt - stopaj = net tutuyorsa doğru okunuş odur
    const N = cand(of('net', 'total'), true), G = cand(of('gross'), true), X = cand(of('tax'), true);
    let fit = null;
    N.forEach(a => G.forEach(g => X.forEach(x => {
      const pen = a.pen + g.pen + x.pen + (a.bare && g.bare && x.bare && (a.cut !== g.cut || a.cut !== x.cut) ? 2 : 0);
      if (Math.abs(g.v - x.v - a.v) < 0.015 && (!fit || pen < fit.pen)) fit = { v: a.v, pen };
    })));
    if (fit) total = fit.v;
    else if (N.length && G.length && X.length) warn('total', 'Brüt - vergi = net tutmuyor, tutarı kontrol et');
    else if (lira1) warn('total', 'Tutarın ilk rakamını görselle karşılaştır');
    if (!pick('net') && of('tax').length && total > 0) warn('total', 'Net tutar bulunamadı; vergi düşülmüş tutarı kontrol et');
    if (!total) warn('total', 'Temettü tutarı okunamadı');
  } else {
    // Adet × fiyat ± komisyon = toplam eşitliğini sağlayan okunuşu seç
    const sols = [];
    const trim = (l, n) => l.sort((a, b) => a.pen - b.pen).slice(0, n);
    Q = trim(Q, 10); P = trim(P, 14); T = trim(T, 16); F = trim(F, 10);
    const signs = typeKnown ? [type === 'BUY' ? 1 : -1] : [1, -1];
    Q.forEach(q => P.forEach(p => {
      const gross = q.v * p.v;
      const tol = Math.min(gross * 0.004, 0.011 + q.v * 0.51 * 10 ** -p.dec + (q.dec ? p.v * 0.51 * 10 ** -q.dec : 0));
      T.forEach(t => F.forEach(f => {
        const fv = f.inBase ? f.v * p.v : f.v;
        // İşaret bir satırda rakam sanıldıysa diğer işaretsiz satırda da öyledir
        const mixed = p.bare && ((f.bare && f.cut !== p.cut) || (t.bare && t.cut !== p.cut)) ? 2 : 0;
        const pen = q.pen + p.pen + t.pen + f.pen + mixed;
        signs.forEach(s => {
          if (fv >= gross && s < 0) return;
          const off = d => (Math.abs(d) <= 0.02 ? 0 : 0.6); // kuruşu kuruşuna tutan okunuş önceliklidir
          const net = gross + s * fv - t.v;
          if (Math.abs(net) <= tol) sols.push({ q, p, fv, total: t.v, pen: pen + off(net), s });
          if (fv > 0 && Math.abs(gross - t.v) <= tol) sols.push({ q, p, fv, total: t.v + s * fv, pen: pen + 0.5 + off(gross - t.v), s });
        });
      }));
    }));
    sols.sort((a, b) => a.pen - b.pen);
    const best = sols[0];
    if (best) {
      if (sols.some(x => x.pen <= best.pen + 0.6 && Math.abs(x.p.v / best.p.v - 1) > 0.005)) warn('price', 'Rakamlar iki türlü okunabiliyor, fiyatı görselle karşılaştır');
      if (feeRows.length > 1 && Math.abs(best.fv - (F.find(f => f.all)?.v ?? best.fv)) > 0.005) warn('fee', 'Komisyon ve vergi satırlarının toplamı tutmuyor, kontrol et');
      if (best.fv > best.q.v * best.p.v * 0.05) warn('fee', 'Komisyon alışılmadık yüksek, kontrol et');
      qty = best.q.v; unitPrice = best.p.v; fee = best.fv; total = best.total; verified = true;
      if (!typeKnown && fee > 0 && best.pen < 3) { type = best.s > 0 ? 'BUY' : 'SELL'; }
      if (feeRows.length && fee === 0) { warn('fee', 'Komisyon tutara uymadı, kontrol et'); fee = feeRows[0][0].v; }
    } else {
      const f0 = trim(F, 1)[0];
      qty = Q[0]?.v || 0; unitPrice = P[0]?.v || 0; total = T[0]?.v || 0;
      fee = f0 ? (f0.inBase ? f0.v * unitPrice : f0.v) : 0;
      const s = type === 'BUY' ? 1 : -1;
      const net = Math.max(0, total - s * fee);
      if (qty > 0 && unitPrice > 0 && total > 0) warn('total', 'Adet × fiyat ± komisyon toplamı tutmuyor; rakamları görselle karşılaştır');
      else if (qty > 0 && unitPrice > 0) { total = qty * unitPrice + s * fee; warn('total', 'Toplam görselde yok; adet × fiyattan hesaplandı'); }
      else if (total > 0 && unitPrice > 0) { qty = +(net / unitPrice).toFixed(8); warn('qty', 'Adet görselde yok; toplamdan hesaplandı'); }
      else if (total > 0 && qty > 0) { unitPrice = +(net / qty).toFixed(8); warn('price', 'Birim fiyat görselde yok; toplamdan hesaplandı'); }
      if (!qty) warn('qty', 'Adet okunamadı');
      if (!unitPrice) warn('price', 'Birim fiyat okunamadı');
    }
    if (category === 'FOREX' && symbol === currency) warn('currency', 'Dövizin hangi parayla alındığını kontrol et');
    if (!typeKnown) warn('type', 'Alış mı satış mı olduğu net değil');
  }
  if (!symbol) warn('symbol', 'Sembol bulunamadı, elle yaz');

  const round = v => +Number(v).toFixed(10);
  return {
    symbol, category: category || 'US', type, currency, date,
    qty: round(qty), unitPrice: round(unitPrice), fee: zeroFee ? 0 : round(fee), total: round(total),
    platform, verified, warnings,
    note: platform ? `${platform} dekontundan okundu` : 'Ekran görüntüsünden okundu'
  };
}

function parseReceiptTextLocally(rawText) {
  const rows = rawText.split(/\r?\n/).map(l => l.trim()).filter(Boolean).map(text => [{ text, x0: 0, x1: 0 }]);
  return parseReceiptRows(rows, rawText);
}

// Kelime kutularından satır ve sütunları yeniden kur
function qaRowsFromWords(words) {
  const ws = (words || []).filter(w => w.text.trim() && w.bbox).map(w => ({ t: w.text.trim(), ...w.bbox, h: w.bbox.y1 - w.bbox.y0, m: (w.bbox.y0 + w.bbox.y1) / 2 }));
  if (!ws.length) return [];
  const H = ws.map(w => w.h).sort((a, b) => a - b)[ws.length >> 1];
  const rows = [];
  ws.sort((a, b) => a.m - b.m).forEach(w => {
    const r = rows.find(r => Math.abs(r.m - w.m) < H * 0.6);
    if (r) { r.w.push(w); r.m = r.w.reduce((s, x) => s + x.m, 0) / r.w.length; } else rows.push({ m: w.m, w: [w] });
  });
  return rows.sort((a, b) => a.m - b.m).map(r => {
    const cells = [];
    r.w.sort((a, b) => a.x0 - b.x0).forEach(w => {
      const last = cells[cells.length - 1];
      if (last && w.x0 - last.x1 < H * 1.6) { last.text += ` ${w.t}`; last.x1 = w.x1; } else cells.push({ text: w.t, x0: w.x0, x1: w.x1 });
    });
    return cells;
  });
}

// Koyu temayı beyaza çevir, küçük görseli büyüt, kontrastı artır (en-boy oranı korunur)
function preprocessImageForOCR(dataUrl, strong = false) {
  return new Promise(resolve => {
    const img = new Image();
    img.onload = () => {
      try {
        // Harf boyu okuyucunun en iyi çalıştığı aralığa gelsin; geniş (masaüstü) görüntü küçültülmez
        const targetW = strong ? 1450 : 1080;
        let scale = Math.min(4, targetW / img.width);
        if (img.width > img.height) scale = Math.max(1, scale);
        scale = Math.min(scale, 2400 / img.width, 6000 / img.height, Math.sqrt(12e6 / (img.width * img.height)));
        const c = document.createElement('canvas');
        const w = c.width = Math.max(1, Math.round(img.width * scale));
        const h = c.height = Math.max(1, Math.round(img.height * scale));
        const ctx = c.getContext('2d', { willReadFrequently: true });
        ctx.imageSmoothingQuality = 'high';
        ctx.fillStyle = '#fff';
        ctx.fillRect(0, 0, w, h);
        ctx.drawImage(img, 0, 0, w, h);
        const imgData = ctx.getImageData(0, 0, w, h);
        const d = imgData.data;
        const lum = new Uint8Array(w * h);
        const hist = new Uint32Array(256);
        for (let i = 0, j = 0; i < d.length; i += 4, j++) hist[lum[j] = 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2]]++;
        const at = q => { let s = 0; for (let v = 0; v < 256; v++) if ((s += hist[v]) >= lum.length * q) return v; return 255; };
        const isDark = at(0.5) < 128;
        // İkinci okumada her bölgenin kendi zemin rengi bulunur: yeşil/kırmızı buton üstündeki beyaz yazı da seçilir
        const B = 24, bw = Math.ceil(w / B), bh = Math.ceil(h / B);
        const bg = new Uint8Array(bw * bh);
        if (strong) {
          const bins = new Uint32Array(bw * bh * 32);
          for (let y = 0, j = 0; y < h; y++) for (let x = 0; x < w; x++, j++) bins[(((y / B) | 0) * bw + ((x / B) | 0)) * 32 + (lum[j] >> 3)]++;
          for (let by = 0; by < bh; by++) for (let bx = 0; bx < bw; bx++) {
            let top = 0, val = 0;
            for (let v = 0; v < 32; v++) {
              let n = 0;
              for (let yy = Math.max(0, by - 1); yy <= Math.min(bh - 1, by + 1); yy++) for (let xx = Math.max(0, bx - 1); xx <= Math.min(bw - 1, bx + 1); xx++) n += bins[(yy * bw + xx) * 32 + v];
              if (n > top) { top = n; val = v; }
            }
            bg[by * bw + bx] = val * 8 + 4;
          }
        }
        for (let i = 0, j = 0; i < d.length; i += 4, j++) {
          let g;
          if (strong) g = 255 - Math.max(0, Math.abs(lum[j] - bg[((((j / w) | 0) / B) | 0) * bw + (((j % w) / B) | 0)]) - 10) * 1.7;
          else g = 128 + (isDark ? -1 : 1) * (lum[j] - 128) * 1.35;
          d[i] = d[i + 1] = d[i + 2] = Math.max(0, Math.min(255, g));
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

let qaWorker = null;
function getQaWorker() {
  if (!qaWorker) {
    qaWorker = loadTesseractScript().then(T => T.createWorker(['tur', 'eng'], 1, {
      // Okuma motoru uygulamanın içinden yüklenir; yalnızca dil verisi (kod değil) dışarıdan iner
      workerPath: new URL('vendor/tesseract/worker.min.js', document.baseURI).href,
      corePath: new URL('vendor/tesseract', document.baseURI).href,
      workerBlobURL: false,
      logger: m => { if (m.status === 'recognizing text') setQaProgress(true, 'Dekont okunuyor...', 35 + (m.progress || 0) * 55); }
    }));
    qaWorker.catch(() => { qaWorker = null; }); // bağlantı gelince yeniden denenebilsin
  }
  return qaWorker;
}

async function parseWithLocalOCR(dataUrl) {
  setQaProgress(true, 'Yerel OCR motoru yükleniyor...', 15);
  const worker = await getQaWorker();
  const pass = async strong => {
    setQaProgress(true, strong ? 'Doğrulamak için ikinci kez okunuyor...' : 'Dekont okunuyor...', 35);
    const { data } = await worker.recognize(await preprocessImageForOCR(dataUrl, strong), {}, { text: true, blocks: true });
    const words = data.words || (data.blocks || []).flatMap(b => b.paragraphs.flatMap(p => p.lines.flatMap(l => l.words)));
    const rows = qaRowsFromWords(words);
    const rawText = rows.length ? rows.map(r => r.map(c => c.text).join('  ')).join('\n') : (data.text || '');
    return { parsed: rows.length ? parseReceiptRows(rows, rawText) : parseReceiptTextLocally(rawText), rawText };
  };
  // İki farklı ayarla oku: aynı çıkan değere güven, farklı çıkanı işaretle
  const [a, b] = [await pass(false), await pass(true)];
  const score = p => p.warnings.length - (p.verified ? 3 : 0);
  const [out, other] = score(b.parsed) < score(a.parsed) ? [b, a] : [a, b];
  [['symbol', 'symbol', 'Sembol'], ['type', 'type', 'İşlem türü'], ['date', 'date', 'Tarih'], ['qty', 'qty', 'Adet'], ['unitPrice', 'price', 'Birim fiyat'], ['fee', 'fee', 'Komisyon'], ['total', 'total', 'Toplam']].forEach(([k, field, name]) => {
    const x = out.parsed[k], y = other.parsed[k];
    // Diğer okuma o alanda zaten başarısızsa veya aritmetiği tutmuyorsa sağlam olanı bozma
    const weak = !y || other.parsed.warnings.some(w => w.field === field) || (typeof y === 'number' && out.parsed.verified && !other.parsed.verified);
    if (x !== y && !weak && !out.parsed.warnings.some(w => w.field === field)) out.parsed.warnings.push({ field, msg: `${name} iki okumada farklı çıktı (${typeof y === 'number' ? numToInput(y) : y}), görselle karşılaştır` });
  });
  return { ...out, engine: 'Yerel OCR (Tesseract)' };
}

/* ---------------- DOĞRULAMA & FORM DOLDURMA ---------------- */
const QA_FIELD_IDS = { symbol: 'qaSymbol', type: 'qaType', currency: 'qaCurrency', date: 'qaDate', qty: 'qaQty', price: 'qaPrice', fee: 'qaFee', total: 'qaTotal' };
let qaWarnings = [];
let qaMarket = null; // { state: 'wait' | 'ok' | 'bad' | 'none', msg }
let qaMarketRun = 0;
let qaConfirmedKey = '';

function qaFormValues() {
  const v = id => document.getElementById(id).value;
  return {
    symbol: v('qaSymbol').trim().toUpperCase(), category: v('qaCategory'), type: v('qaType'), currency: v('qaCurrency'), date: v('qaDate'),
    qty: parseLocaleNum(v('qaQty')), price: parseLocaleNum(v('qaPrice')), fee: parseLocaleNum(v('qaFee')), total: parseLocaleNum(v('qaTotal'))
  };
}

// Adet × fiyat ± komisyon = toplam mı? (yuvarlama payıyla) null: karşılaştırılacak veri yok
function qaTotalsMatch(f) {
  if (f.type === 'DIVIDEND' || !(f.qty > 0 && f.price > 0 && f.total > 0)) return null;
  const expected = f.qty * f.price + (f.type === 'BUY' ? f.fee : -f.fee);
  return Math.abs(expected - f.total) <= Math.max(0.02, expected * 0.004);
}

function qaDuplicate(f) {
  return state.transactions.some(t => {
    if (t.symbol !== f.symbol || t.date !== f.date || t.type !== f.type) return false;
    if (f.type !== 'DIVIDEND') return Math.abs(t.qty - f.qty) < 1e-9;
    const rate = t.tradeCurrency === 'TRY' ? t.fxAtTrade : 1;
    return t.tradeCurrency === f.currency && Math.abs(t.totalUSD * rate - f.total) < 0.01;
  });
}

function renderQaChecks() {
  const box = document.getElementById('qaChecks');
  if (!box) return;
  const f = qaFormValues();
  const lines = qaWarnings.map(w => ['bad', w.msg]);
  const match = qaTotalsMatch(f);
  if (match && !qaWarnings.some(w => w.field === 'total')) lines.push(['ok', 'Adet × fiyat ± komisyon toplamla tutuyor']);
  if (match === false && !qaWarnings.some(w => w.field === 'total')) lines.push(['bad', 'Adet × fiyat ± komisyon toplamı tutmuyor']);
  if (qaMarket) lines.push([qaMarket.state, qaMarket.msg]);
  if (qaDuplicate(f)) lines.push(['bad', 'Bu işlem zaten kayıtlı görünüyor']);
  const look = { ok: ['✓', 'text-emerald-400'], bad: ['!', 'text-amber-400'], wait: ['…', 'text-slate-400'], none: ['–', 'text-slate-400'] };
  box.replaceChildren(...lines.map(([k, msg]) => {
    const row = document.createElement('div');
    row.className = `flex gap-2 ${look[k][1]}`;
    const mark = document.createElement('span');
    mark.className = 'w-3 text-center font-bold shrink-0';
    mark.textContent = look[k][0];
    const txt = document.createElement('span');
    txt.textContent = msg;
    row.append(mark, txt);
    return row;
  }));
  box.classList.toggle('hidden', !lines.length);
  Object.entries(QA_FIELD_IDS).forEach(([k, id]) => {
    const flag = qaWarnings.some(w => w.field === k) || (k === 'total' && match === false) || (k === 'price' && qaMarket?.state === 'bad');
    document.getElementById(id).style.borderColor = flag ? '#f59e0b' : '';
  });
}

// Okunan fiyatı o günün piyasa fiyatıyla karşılaştırır: yanlış sembol, tarih veya kaymış virgül burada yakalanır
async function checkQaMarketPrice() {
  const run = ++qaMarketRun;
  const f = qaFormValues();
  qaMarket = null;
  if (!f.symbol || f.type === 'DIVIDEND' || !(f.price > 0) || !f.date) return renderQaChecks();
  const day = f.date.split('-').reverse().join('.');
  qaMarket = { state: 'wait', msg: 'Fiyat o günün piyasasıyla karşılaştırılıyor…' };
  renderQaChecks();
  let res = null;
  try {
    const [h, fx] = await Promise.all([fetchHistoricalClose(f.symbol, f.category, f.date), fetchFxForDate(f.date)]);
    if (h && h.price > 0 && fx.found) {
      const usd = h.curr === 'TRY' ? h.price / fx.usdTry : h.price;
      const ref = f.currency === 'TRY' ? usd * fx.usdTry : f.currency === 'EUR' ? usd / fx.eurUsd : usd;
      const diff = f.price / ref - 1;
      const limit = f.category === 'CRYPTO' || f.category === 'METAL' ? 0.2 : 0.12;
      res = Math.abs(diff) <= limit
        ? { state: 'ok', msg: `Fiyat ${day} piyasa fiyatıyla uyumlu` }
        : { state: 'bad', msg: `Fiyat ${day} piyasasından çok farklı (o gün yaklaşık ${ref.toLocaleString('tr-TR', { maximumSignificantDigits: 6 })} ${f.currency}). Sembolü, tarihi ve fiyatı kontrol et` };
    }
  } catch (e) {}
  if (run !== qaMarketRun) return;
  qaMarket = res || { state: 'none', msg: 'Piyasa fiyatı bulunamadı; sembolü ve fiyatı görselle karşılaştır' };
  renderQaChecks();
}

function qaMoneyInput(v) {
  return v >= 1 ? v.toFixed(2).replace('.', ',') : numToInput(v, 8);
}

function recalcQaTotals() {
  const f = qaFormValues();
  if (f.type !== 'DIVIDEND' && f.qty > 0 && f.price > 0) {
    const gross = f.qty * f.price;
    document.getElementById('qaTotal').value = qaMoneyInput(f.type === 'BUY' ? gross + f.fee : Math.max(0, gross - f.fee));
  }
}

function fillQaResultCard(parsed, rawText, engine) {
  const set = (id, v) => { document.getElementById(id).value = v; };
  document.getElementById('qaParsedSourceTag').textContent = engine;
  set('qaSymbol', (parsed.symbol || '').toUpperCase());
  const rawCat = ['US', 'TOKENIZED', 'BIST', 'CRYPTO', 'METAL', 'FOREX'].includes(parsed.category) ? parsed.category : 'US';
  const effCat = typeof isTokenizedSymbol === 'function' && isTokenizedSymbol(parsed.symbol || '') ? 'TOKENIZED' : rawCat;
  set('qaCategory', effCat);
  set('qaType', ['BUY', 'SELL', 'DIVIDEND'].includes(parsed.type) ? parsed.type : 'BUY');
  set('qaCurrency', ['TRY', 'USD', 'EUR'].includes(parsed.currency) ? parsed.currency : 'TRY');
  set('qaDate', parsed.date || localDateStr());
  set('qaPlatform', parsed.platform || '');
  set('qaQty', parsed.qty > 0 ? numToInput(Number(parsed.qty), 10) : '');
  set('qaPrice', parsed.unitPrice > 0 ? numToInput(Number(parsed.unitPrice), 10) : '');
  set('qaFee', parsed.fee > 0 ? numToInput(Number(parsed.fee), 8) : '0,00');
  set('qaTotal', parsed.total > 0 ? qaMoneyInput(Number(parsed.total)) : '');
  set('qaNote', parsed.note || '');
  document.getElementById('qaRawText').textContent = rawText || '(Boş)';
  document.getElementById('qaResultCard').classList.remove('hidden');
  qaWarnings = parsed.warnings || [];
  qaConfirmedKey = '';
  checkQaMarketPrice();
}

let qaRun = 0;
async function analyzeQaImage() {
  if (!qaCurrentDataUrl) return;
  const run = ++qaRun; // yeni görsel seçilirse eski okumanın sonucu yazılmasın
  const stale = () => run !== qaRun;
  const url = qaCurrentDataUrl, mime = qaCurrentMime;
  const apiKey = getGeminiKey();
  qaMarketRun++;
  document.getElementById('qaResultCard').classList.add('hidden');
  try {
    let result = null;
    if (apiKey) {
      setQaProgress(true, 'Gemini Vision AI ile analiz ediliyor...', 45);
      try {
        result = await parseWithGeminiVision(url, mime, apiKey);
      } catch (err) {
        console.warn('Gemini hatası:', err);
        if (stale()) return;
        showToast(/\((400|401|403)\)/.test(err.message) ? 'Gemini anahtarı kabul edilmedi — yerel OCR deneniyor' : 'AI hatası — yerel OCR deneniyor...');
      }
    }
    if (stale()) return;
    if (!result) result = await parseWithLocalOCR(url);
    if (stale()) return;
    setQaProgress(true, 'Tamamlandı!', 100);
    fillQaResultCard(result.parsed, result.rawText, result.engine);
    setTimeout(() => { if (!stale()) setQaProgress(false, '', 0); }, 600);
    showToast(result.parsed.warnings.length ? 'Okundu — sarı işaretli alanları kontrol et' : 'Ekran görüntüsü okundu — kontrol edip onayla');
  } catch (err) {
    if (stale()) return;
    console.warn('Kolay Ekle hatası:', err);
    setQaProgress(false, '', 0);
    showToast(/yüklenemedi/.test(err?.message || '') ? 'Okuma motoru indirilemedi, internet bağlantını kontrol et' : 'Görsel okunamadı, lütfen tekrar deneyin');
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
  // Şüpheli kayıt ilk dokunuşta uyarır, aynı bilgilerle ikinci dokunuşta kaydeder
  const f = qaFormValues();
  const doubt = date > localDateStr() ? 'Tarih ileri bir gün'
    : qaDuplicate(f) ? 'Bu işlem zaten kayıtlı görünüyor'
    : qaTotalsMatch(f) === false ? 'Adet × fiyat ± komisyon toplamı tutmuyor'
    : qaMarket?.state === 'bad' ? 'Fiyat o günün piyasasından çok farklı' : '';
  const key = JSON.stringify(f);
  if (doubt && qaConfirmedKey !== key) {
    qaConfirmedKey = key;
    return showToast(`${doubt}. Doğruysa tekrar dokun`);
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
  if (category === 'US' || category === 'TOKENIZED' || (category === 'BIST' && symbol.endsWith('.IS'))) {
    fetchStockQuote(symbol, category).then(() => { saveState(); renderAll(); });
  } else if (category === 'CRYPTO') {
    refreshCryptoPrices([symbol]).then(() => { saveState(); renderAll(); });
  } else if (category === 'METAL' && typeof METAL_YAHOO !== 'undefined' && METAL_YAHOO[symbol]) {
    fetchStockQuote(METAL_YAHOO[symbol]).then(() => { saveState(); renderAll(); });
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
  qaRun++;
  qaMarketRun++;
  qaWarnings = [];
  qaMarket = null;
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
    fi.value = ''; // aynı dosya yeniden seçilebilsin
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
  // Elle düzeltilen alanın uyarısı kalkar, denetimler yeniden çalışır
  Object.entries(QA_FIELD_IDS).forEach(([k, id]) => {
    const el = document.getElementById(id);
    const edited = () => {
      qaWarnings = qaWarnings.filter(w => w.field !== k && !(w.field === 'total' && ['qty', 'price', 'fee', 'type'].includes(k)));
      renderQaChecks();
    };
    el?.addEventListener('input', edited);
    el?.addEventListener('change', () => { edited(); if (k !== 'fee' && k !== 'total') checkQaMarketPrice(); });
  });
  document.getElementById('qaCategory')?.addEventListener('change', checkQaMarketPrice);
}

window.addEventListener('DOMContentLoaded', initQuickAdd);
