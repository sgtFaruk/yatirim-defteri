/* ================= YEREL ENSTRÜMAN KATALOĞU ================= */
const LOCAL_CATALOG = [
  { s: 'VOO', n: 'Vanguard S&P 500 ETF', c: 'US', k: 'sp500 endeks fon etf vanguard' },
  { s: 'SPY', n: 'SPDR S&P 500 ETF Trust', c: 'US', k: 'sp500 endeks fon etf' },
  { s: 'IVV', n: 'iShares Core S&P 500 ETF', c: 'US', k: 'sp500 ishares etf' },
  { s: 'QQQ', n: 'Invesco QQQ Trust (NASDAQ 100)', c: 'US', k: 'nasdaq teknoloji etf' },
  { s: 'QQQM', n: 'Invesco NASDAQ 100 ETF', c: 'US', k: 'nasdaq teknoloji etf' },
  { s: 'SCHD', n: 'Schwab US Dividend Equity ETF', c: 'US', k: 'temettu dividend etf' },
  { s: 'JEPI', n: 'JPMorgan Equity Premium Income', c: 'US', k: 'temettu gelir etf' },
  { s: 'JEPQ', n: 'JPMorgan Nasdaq Equity Premium', c: 'US', k: 'temettu nasdaq etf' },
  { s: 'VTI', n: 'Vanguard Total Stock Market ETF', c: 'US', k: 'toplam borsa etf' },
  { s: 'VXUS', n: 'Vanguard Total International Stock', c: 'US', k: 'uluslararasi etf' },
  { s: 'SMH', n: 'VanEck Semiconductor ETF', c: 'US', k: 'yari iletken cip etf' },
  { s: 'SGOV', n: 'iShares 0-3 Month Treasury Bond', c: 'US', k: 'kisa vadeli tahvil dolar faiz yedek akce' },
  { s: 'BIL', n: 'SPDR Bloomberg 1-3 Month T-Bill ETF', c: 'US', k: 'kisa vadeli tahvil dolar faiz yedek akce' },
  { s: 'SHV', n: 'iShares Short Treasury Bond ETF', c: 'US', k: 'kisa vadeli tahvil dolar faiz yedek akce' },
  { s: 'NVDA', n: 'NVIDIA Corporation', c: 'US', k: 'yapay zeka ekran karti cip' },
  { s: 'AAPL', n: 'Apple Inc.', c: 'US', k: 'iphone teknoloji' },
  { s: 'MSFT', n: 'Microsoft Corporation', c: 'US', k: 'yazilim bulut yapay zeka' },
  { s: 'AMZN', n: 'Amazon.com Inc.', c: 'US', k: 'eticaret bulut aws' },
  { s: 'GOOGL', n: 'Alphabet Inc. (Google)', c: 'US', k: 'google arama yapay zeka' },
  { s: 'META', n: 'Meta Platforms Inc.', c: 'US', k: 'facebook instagram sosyal medya' },
  { s: 'TSLA', n: 'Tesla Inc.', c: 'US', k: 'elektrikli arac otomobil' },
  { s: 'AVGO', n: 'Broadcom Inc.', c: 'US', k: 'yari iletken cip' },
  { s: 'AMD', n: 'Advanced Micro Devices', c: 'US', k: 'islemci cip' },
  { s: 'PLTR', n: 'Palantir Technologies', c: 'US', k: 'yapay zeka savunma yazilim' },
  { s: 'O', n: 'Realty Income Corporation', c: 'US', k: 'aylik temettu gayrimenkul reit' },
  { s: 'KO', n: 'The Coca-Cola Company', c: 'US', k: 'icecek temettu' },
  { s: 'THYAO.IS', n: 'Türk Hava Yolları', c: 'BIST', k: 'bist turk hava yollari havacilik' },
  { s: 'ASELS.IS', n: 'Aselsan Elektronik', c: 'BIST', k: 'bist savunma sanayi' },
  { s: 'TUPRS.IS', n: 'Tüpraş Petrol Rafinerileri', c: 'BIST', k: 'bist enerji petrol temettu' },
  { s: 'BIMAS.IS', n: 'BİM Birleşik Mağazalar', c: 'BIST', k: 'bist perakende market' },
  { s: 'KCHOL.IS', n: 'Koç Holding', c: 'BIST', k: 'bist holding' },
  { s: 'SAHOL.IS', n: 'Sabancı Holding', c: 'BIST', k: 'bist holding' },
  { s: 'AKBNK.IS', n: 'Akbank', c: 'BIST', k: 'bist banka' },
  { s: 'ISCTR.IS', n: 'İş Bankası (C)', c: 'BIST', k: 'bist banka' },
  { s: 'SISE.IS', n: 'Şişecam', c: 'BIST', k: 'bist cam sanayi' },
  { s: 'EREGL.IS', n: 'Erdemir Ereğli Demir Çelik', c: 'BIST', k: 'bist demir celik temettu' },
  { s: 'FROTO.IS', n: 'Ford Otosan', c: 'BIST', k: 'bist otomotiv temettu' },
  { s: 'TCELL.IS', n: 'Turkcell İletişim', c: 'BIST', k: 'bist telekom' },
  { s: 'AFT', n: 'Ak Portföy Yeni Teknolojiler Fonu (TEFAS)', c: 'BIST', k: 'tefas fon teknoloji' },
  { s: 'YAY', n: 'Yapı Kredi Yabancı Teknoloji Fonu (TEFAS)', c: 'BIST', k: 'tefas fon teknoloji' },
  { s: 'TTE', n: 'İş Portföy BIST Teknoloji Ağırlıklı Fon (TEFAS)', c: 'BIST', k: 'tefas fon teknoloji bist' },
  { s: 'MAC', n: 'Marmara Capital Hisse Fonu (TEFAS)', c: 'BIST', k: 'tefas fon hisse' },
  { s: 'IIH', n: 'İstanbul Portföy Üçüncü Hisse Fonu (TEFAS)', c: 'BIST', k: 'tefas fon hisse' },
  { s: 'NNF', n: 'Hedef Portföy Birinci Hisse Fonu (TEFAS)', c: 'BIST', k: 'tefas fon hisse' },
  { s: 'TI2', n: 'İş Portföy BIST 30 Endeksi Hisse Fonu (TEFAS)', c: 'BIST', k: 'tefas fon bist30 hisse' },
  { s: 'IPJ', n: 'İş Portföy Elektrikli Araçlar Karma Fon (TEFAS)', c: 'BIST', k: 'tefas fon elektrikli arac' },
  { s: 'AFA', n: 'Ak Portföy Amerika Yabancı Hisse Fonu (TEFAS)', c: 'BIST', k: 'tefas fon amerika abd' },
  { s: 'GGK', n: 'Garanti Portföy Altın Fonu (TEFAS)', c: 'BIST', k: 'tefas fon altin' },
  { s: 'PPN', n: 'Nurol Portföy Para Piyasası Fonu (TEFAS)', c: 'BIST', k: 'tefas ppf para piyasasi fonu yedek akce nakit' },
  { s: 'TI1', n: 'İş Portföy Para Piyasası Fonu (TEFAS)', c: 'BIST', k: 'tefas ppf para piyasasi fonu yedek akce nakit' },
  { s: 'ALE', n: 'Ak Portföy Para Piyasası Fonu (TEFAS)', c: 'BIST', k: 'tefas ppf para piyasasi fonu yedek akce nakit' },
  { s: 'ZBJ', n: 'Ziraat Portföy Para Piyasası Fonu (TEFAS)', c: 'BIST', k: 'tefas ppf para piyasasi fonu yedek akce nakit' },
  { s: 'HVT', n: 'HSBC Portföy Para Piyasası Fonu (TEFAS)', c: 'BIST', k: 'tefas ppf para piyasasi fonu yedek akce nakit' },
  { s: 'BTC', n: 'Bitcoin', c: 'CRYPTO', k: 'kripto coin btc' },
  { s: 'ETH', n: 'Ethereum', c: 'CRYPTO', k: 'kripto coin eth' },
  { s: 'SOL', n: 'Solana', c: 'CRYPTO', k: 'kripto coin sol' },
  { s: 'BNB', n: 'BNB (Binance Coin)', c: 'CRYPTO', k: 'kripto binance' },
  { s: 'XRP', n: 'Ripple (XRP)', c: 'CRYPTO', k: 'kripto ripple' },
  { s: 'AVAX', n: 'Avalanche', c: 'CRYPTO', k: 'kripto avax' },
  { s: 'LINK', n: 'Chainlink', c: 'CRYPTO', k: 'kripto oracle' },
  { s: 'TON', n: 'Toncoin', c: 'CRYPTO', k: 'kripto telegram' },
  { s: 'SUI', n: 'Sui', c: 'CRYPTO', k: 'kripto sui' },
  { s: 'RENDER', n: 'Render Token', c: 'CRYPTO', k: 'kripto yapay zeka gpu' },
  { s: 'GAU', n: 'Gram Altın (24 Ayar)', c: 'METAL', k: 'altin gram has kulce' },
  { s: 'XAU', n: 'Ons Altın (XAU/USD)', c: 'METAL', k: 'ons altin gold' },
  { s: 'XAG', n: 'Gram Gümüş', c: 'METAL', k: 'gumus gram silver' },
  { s: 'XPT', n: 'Platin (Ons)', c: 'METAL', k: 'platin platinum' },
  { s: 'XPD', n: 'Paladyum (Ons)', c: 'METAL', k: 'paladyum palladium' },
  { s: 'USD', n: 'Amerikan Doları', c: 'FOREX', k: 'dolar doviz nakit' },
  { s: 'EUR', n: 'Euro', c: 'FOREX', k: 'euro avro doviz' },
  { s: 'GBP', n: 'İngiliz Sterlini', c: 'FOREX', k: 'sterlin pound doviz' },
  { s: 'CHF', n: 'İsviçre Frangı', c: 'FOREX', k: 'frank isvicre doviz' },
  // Tokenize Hisse / ETF — xStocks (Backed / xstocks.fi)
  { s: 'NVDAX', n: 'NVIDIA xStock (xStocks)', c: 'TOKENIZED', k: 'xstocks tokenize nvidia nvda hisse' },
  { s: 'AAPLX', n: 'Apple xStock (xStocks)', c: 'TOKENIZED', k: 'xstocks tokenize apple aapl hisse' },
  { s: 'TSLAX', n: 'Tesla xStock (xStocks)', c: 'TOKENIZED', k: 'xstocks tokenize tesla tsla hisse' },
  { s: 'SPYX', n: 'SPDR S&P 500 xStock (xStocks)', c: 'TOKENIZED', k: 'xstocks tokenize spy sp500 etf' },
  { s: 'QQQX', n: 'Invesco QQQ xStock (xStocks)', c: 'TOKENIZED', k: 'xstocks tokenize qqq nasdaq etf' },
  { s: 'MSFTX', n: 'Microsoft xStock (xStocks)', c: 'TOKENIZED', k: 'xstocks tokenize microsoft msft hisse' },
  { s: 'AMZNX', n: 'Amazon xStock (xStocks)', c: 'TOKENIZED', k: 'xstocks tokenize amazon amzn hisse' },
  { s: 'GOOGLX', n: 'Alphabet xStock (xStocks)', c: 'TOKENIZED', k: 'xstocks tokenize google alphabet googl hisse' },
  { s: 'METAX', n: 'Meta Platforms xStock (xStocks)', c: 'TOKENIZED', k: 'xstocks tokenize meta facebook hisse' },
  { s: 'COINX', n: 'Coinbase xStock (xStocks)', c: 'TOKENIZED', k: 'xstocks tokenize coinbase coin hisse' },
  { s: 'MSTRX', n: 'Strategy (MSTR) xStock (xStocks)', c: 'TOKENIZED', k: 'xstocks tokenize microstrategy mstr hisse' },
  { s: 'HOODX', n: 'Robinhood xStock (xStocks)', c: 'TOKENIZED', k: 'xstocks tokenize robinhood hood hisse' },
  { s: 'NFLXX', n: 'Netflix xStock (xStocks)', c: 'TOKENIZED', k: 'xstocks tokenize netflix nflx hisse' },
  { s: 'PLTRX', n: 'Palantir xStock (xStocks)', c: 'TOKENIZED', k: 'xstocks tokenize palantir pltr hisse' },
  { s: 'GLDX', n: 'SPDR Gold xStock (xStocks)', c: 'TOKENIZED', k: 'xstocks tokenize altin gold gld etf' },
  { s: 'SLVX', n: 'iShares Silver xStock (xStocks)', c: 'TOKENIZED', k: 'xstocks tokenize gumus silver slv etf' },
  // Tokenize Hisse / ETF — Ondo Stocks (ondo.finance/ondo-stocks)
  { s: 'NVDAON', n: 'NVIDIA (Ondo Stocks)', c: 'TOKENIZED', k: 'ondo tokenize nvidia nvda hisse' },
  { s: 'AAPLON', n: 'Apple (Ondo Stocks)', c: 'TOKENIZED', k: 'ondo tokenize apple aapl hisse' },
  { s: 'TSLAON', n: 'Tesla (Ondo Stocks)', c: 'TOKENIZED', k: 'ondo tokenize tesla tsla hisse' },
  { s: 'SPYON', n: 'SPDR S&P 500 ETF (Ondo Stocks)', c: 'TOKENIZED', k: 'ondo tokenize spy sp500 etf' },
  { s: 'QQQON', n: 'Invesco QQQ ETF (Ondo Stocks)', c: 'TOKENIZED', k: 'ondo tokenize qqq nasdaq etf' },
  { s: 'VOOON', n: 'Vanguard S&P 500 ETF (Ondo Stocks)', c: 'TOKENIZED', k: 'ondo tokenize voo sp500 etf' },
  { s: 'VTION', n: 'Vanguard Total Stock Market (Ondo)', c: 'TOKENIZED', k: 'ondo tokenize vti vanguard etf' },
  { s: 'IVVON', n: 'iShares Core S&P 500 (Ondo Stocks)', c: 'TOKENIZED', k: 'ondo tokenize ivv sp500 etf' },
  { s: 'SCHDON', n: 'Schwab US Dividend ETF (Ondo Stocks)', c: 'TOKENIZED', k: 'ondo tokenize schd temettu etf' },
  { s: 'QQQMON', n: 'Invesco NASDAQ 100 ETF (Ondo Stocks)', c: 'TOKENIZED', k: 'ondo tokenize qqqm nasdaq etf' },
  { s: 'SMHON', n: 'VanEck Semiconductor ETF (Ondo)', c: 'TOKENIZED', k: 'ondo tokenize smh cip etf' },
  { s: 'SGOVON', n: 'iShares 0-3M Treasury ETF (Ondo)', c: 'TOKENIZED', k: 'ondo tokenize sgov hazine yedek akce etf' },
  { s: 'BILON', n: 'SPDR 1-3M T-Bill ETF (Ondo Stocks)', c: 'TOKENIZED', k: 'ondo tokenize bil hazine yedek akce etf' },
  { s: 'IBITON', n: 'iShares Bitcoin Trust (Ondo Stocks)', c: 'TOKENIZED', k: 'ondo tokenize ibit bitcoin etf' },
  { s: 'MSFTON', n: 'Microsoft (Ondo Stocks)', c: 'TOKENIZED', k: 'ondo tokenize microsoft msft hisse' },
  { s: 'AMZNON', n: 'Amazon (Ondo Stocks)', c: 'TOKENIZED', k: 'ondo tokenize amazon amzn hisse' },
  { s: 'GOOGLON', n: 'Alphabet (Ondo Stocks)', c: 'TOKENIZED', k: 'ondo tokenize google alphabet googl hisse' },
  { s: 'METAON', n: 'Meta Platforms (Ondo Stocks)', c: 'TOKENIZED', k: 'ondo tokenize meta hisse' },
  { s: 'COINON', n: 'Coinbase (Ondo Stocks)', c: 'TOKENIZED', k: 'ondo tokenize coinbase coin hisse' },
  { s: 'MSTRON', n: 'Strategy (Ondo Stocks)', c: 'TOKENIZED', k: 'ondo tokenize microstrategy mstr hisse' },
  { s: 'GLDON', n: 'SPDR Gold ETF (Ondo Stocks)', c: 'TOKENIZED', k: 'ondo tokenize altin gold gld etf' },
  { s: 'SLVON', n: 'iShares Silver ETF (Ondo Stocks)', c: 'TOKENIZED', k: 'ondo tokenize gumus silver slv etf' },
  { s: 'TLTON', n: 'iShares 20+ Year Treasury (Ondo)', c: 'TOKENIZED', k: 'ondo tokenize tlt tahvil etf' },
  // Tokenize Hisse / ETF — Binance bStocks & Backed bTokens
  { s: 'NVDAB', n: 'NVIDIA bStock (Binance)', c: 'TOKENIZED', k: 'binance bstock bstocks tokenize nvidia nvda hisse' },
  { s: 'AAPLB', n: 'Apple bStock (Binance)', c: 'TOKENIZED', k: 'binance bstock bstocks tokenize apple aapl hisse' },
  { s: 'TSLAB', n: 'Tesla bStock (Binance)', c: 'TOKENIZED', k: 'binance bstock bstocks tokenize tesla tsla hisse' },
  { s: 'MSFTB', n: 'Microsoft bStock (Binance)', c: 'TOKENIZED', k: 'binance bstock bstocks tokenize microsoft msft hisse' },
  { s: 'AMZNB', n: 'Amazon bStock (Binance)', c: 'TOKENIZED', k: 'binance bstock bstocks tokenize amazon amzn hisse' },
  { s: 'GOOGLB', n: 'Alphabet bStock (Binance)', c: 'TOKENIZED', k: 'binance bstock bstocks tokenize google googl hisse' },
  { s: 'METAB', n: 'Meta bStock (Binance)', c: 'TOKENIZED', k: 'binance bstock bstocks tokenize meta hisse' },
  { s: 'COINB', n: 'Coinbase bStock (Binance)', c: 'TOKENIZED', k: 'binance bstock bstocks tokenize coinbase coin hisse' },
  { s: 'MSTRB', n: 'Strategy bStock (Binance)', c: 'TOKENIZED', k: 'binance bstock bstocks tokenize microstrategy mstr hisse' },
  { s: 'SPYB', n: 'SPDR S&P 500 bStock (Binance)', c: 'TOKENIZED', k: 'binance bstock bstocks tokenize spy sp500 etf' },
  { s: 'QQQB', n: 'Invesco QQQ bStock (Binance)', c: 'TOKENIZED', k: 'binance bstock bstocks tokenize qqq nasdaq etf' },
  { s: 'BCSPX', n: 'Backed Core S&P 500 (bCSPX)', c: 'TOKENIZED', k: 'backed bstock bstocks tokenize sp500 cspx etf' },
  { s: 'BIB01', n: 'Backed $ Treasury 0-1yr (bIB01)', c: 'TOKENIZED', k: 'backed bstock bstocks tokenize hazine ib01 yedek akce etf' },
  { s: 'BNVDA', n: 'Backed NVIDIA (bNVDA)', c: 'TOKENIZED', k: 'backed bstock bstocks tokenize nvidia nvda hisse' },
  { s: 'BAAPL', n: 'Backed Apple (bAAPL)', c: 'TOKENIZED', k: 'backed bstock bstocks tokenize apple aapl hisse' },
  { s: 'BTSLA', n: 'Backed Tesla (bTSLA)', c: 'TOKENIZED', k: 'backed bstock bstocks tokenize tesla tsla hisse' },
  { s: 'BCOIN', n: 'Backed Coinbase (bCOIN)', c: 'TOKENIZED', k: 'backed bstock bstocks tokenize coinbase coin hisse' }
];

/* ================= DURUM YÖNETİMİ ================= */
const STORAGE_KEY = 'yatirim_defteri_v1';
let state = {
  displayCurrency: 'TRY',
  privacyMode: false,
  usdTry: 38.50,
  eurTry: 41.50,
  dryPowder: { USD: 0, TRY: 0, EUR: 0 },
  pricesUSD: {
    USD: 1.00, EUR: 1.08, GBP: 1.27, CHF: 1.13
  },
  priceChange: {},
  priceSource: {},
  manualPrices: {},
  cryptoIds: {},
  assetLogos: {},
  transactions: [],
  targetWeights: { US: 40, TOKENIZED: 0, BIST: 15, CRYPTO: 15, METAL: 20, FOREX: 10 },
  alerts: {},
  inflationAnnualPct: 30.0,
  inflationMeta: { period: '', source: 'Otomatik' },
  goal: { title: 'Finansal Özgürlük', amount: 1000000, currency: 'TRY' },
  dcaTemplates: [
    { symbol: 'VOO', name: 'Vanguard S&P 500 ETF', category: 'US', amount: 250, currency: 'USD' },
    { symbol: 'GAU', name: 'Gram Altın (24 Ayar)', category: 'METAL', amount: 5000, currency: 'TRY' }
  ],
  kasa: {}, // yıl -> 12 aylık yatırım bütçesi (TL)
  lastBackupDate: null
};

/* ================= TÜM BORSALAR, KRİPTO BORSALARI & BANKALAR ================= */
const INSTITUTION_GROUPS = [
  {
    group: 'Aracı Kurumlar & Borsa Uygulamaları (TR / ABD)',
    items: [
      'Midas', 'İş Yatırım (TradeMaster)', 'Garanti BBVA Yatırım (e-Trader)', 'Yapı Kredi Yatırım (TradeBOX)',
      'Ak Yatırım (TradeAll)', 'Ziraat Yatırım', 'Vakıf Yatırım', 'Halk Yatırım', 'QNB Invest',
      'Deniz Yatırım', 'Gedik Yatırım', 'İnfo Yatırım', 'Osmanlı Yatırım', 'Oyak Yatırım',
      'Tacirler Yatırım', 'Ünlü & Co', 'PhillipCapital', 'Marbaş Menkul', 'Ahlatcı Yatırım',
      'Global Menkul', 'Alnus Yatırım', 'Tera Yatırım', 'İntegral Yatırım', 'Colendi Menkul',
      'Interactive Brokers (IBKR)', 'Trading 212', 'eToro', 'Charles Schwab', 'Fidelity', 'Robinhood'
    ]
  },
  {
    group: 'Kripto Borsaları (Global & Türkiye)',
    items: [
      'Binance', 'Binance TR', 'OKX', 'OKX TR', 'Bybit', 'Bybit TR', 'KuCoin', 'Gate.io',
      'MEXC', 'Bitget', 'Coinbase', 'Kraken', 'HTX (Huobi)', 'Crypto.com', 'Upbit', 'BingX',
      'BtcTurk', 'Paribu', 'Bitexen', 'Icrypex', 'CoinTR', 'Bitlo', 'WhiteBIT TR'
    ]
  },
  {
    group: 'Soğuk Cüzdan, DEX & Web3',
    items: [
      'Jupiter (DEX)', 'Uniswap (DEX)', 'Raydium (DEX)', '1inch (DEX)', 'Ondo Finance', 'Backed Finance',
      'Ledger', 'Trezor', 'MetaMask', 'Trust Wallet', 'Phantom', 'Rabby Wallet', 'Exodus', 'SafePal', 'OKX Wallet'
    ]
  },
  {
    group: 'Türkiye Bankaları',
    items: [
      'Ziraat Bankası', 'İş Bankası', 'Garanti BBVA', 'Yapı Kredi', 'Akbank', 'VakıfBank',
      'Halkbank', 'QNB (Enpara)', 'DenizBank', 'TEB', 'Kuveyt Türk', 'Albaraka Türk',
      'Türkiye Finans', 'Ziraat Katılım', 'Vakıf Katılım', 'Emlak Katılım', 'Dünya Katılım',
      'ING', 'Fibabanka', 'Odeabank', 'Şekerbank', 'Anadolubank', 'Alternatif Bank',
      'Burgan Bank (ON)', 'HSBC', 'ICBC Turkey', 'Papara'
    ]
  },
  {
    group: 'Fiziki & Diğer',
    items: ['Fiziki (Altın / Döviz / Kasa)', 'Diğer']
  }
];

const TOKENIZED_SPECIAL_UNDERLYING = {
  BCSPX: 'CSPX.L',
  BIB01: 'IB01.L',
  BIBTA: 'IBTA.L',
  BERNA: 'ERNA.L',
  BHIGH: 'HYG',
  TENCENTB: '0700.HK',
  'BRK.BX': 'BRK-B',
  'BRK.BON': 'BRK-B'
};

// Tokenize Hisse / ETF (xStocks *x, Ondo *on, Binance *B, Backed b*) sembolünü dayanak hisse/ETF sembolüne çevirir
function tokenizedUnderlying(symbol) {
  const s = String(symbol || '').toUpperCase().trim();
  if (!s) return s;
  if (TOKENIZED_SPECIAL_UNDERLYING[s]) return TOKENIZED_SPECIAL_UNDERLYING[s];
  if (/^[A-Z]{1,5}ON$/.test(s)) return s.slice(0, -2); // Ondo Stocks: NVDAon -> NVDA, Von -> V
  if (/^[A-Z]{1,5}X$/.test(s)) return s.slice(0, -1);  // xStocks: NVDAx -> NVDA, Vx -> V
  if (/^[A-Z]{2,5}B$/.test(s)) return s.slice(0, -1);  // Binance bStocks: NVDAB -> NVDA
  if (/^B[A-Z]{2,5}$/.test(s)) return s.slice(1);      // Backed bTokens: bNVDA -> NVDA
  return s;
}

function isTokenizedSymbol(rawInput) {
  const raw = String(rawInput || '').trim();
  const up = raw.toUpperCase();
  if (!up) return false;
  if (TOKENIZED_SPECIAL_UNDERLYING[up]) return true;
  if (LOCAL_CATALOG.some(a => a.s === up && a.c === 'TOKENIZED')) return true;
  if (LOCAL_CATALOG.some(a => a.s === up && a.c !== 'TOKENIZED')) return false;
  // Kullanıcı NVDAx, VTIon, Von, bNVDA gibi tipik tokenize biçimi yazdıysa tanı
  if (/^[A-Z]{1,5}x$/.test(raw)) return true;
  if (/^[A-Z]{1,5}on$/.test(raw)) return true;
  if (/^b[A-Z]{2,5}$/.test(raw)) return true;
  // Büyük/küçük harf fark etmeksizin dayanak ABD hisse/ETF + ON/X/B eki varsa tanı
  const base = tokenizedUnderlying(up);
  if (base !== up && LOCAL_CATALOG.some(a => a.s === base && a.c === 'US')) return true;
  return false;
}

function populatePlatformSelects() {
  const html = '<option value="">Belirtilmedi</option>' + INSTITUTION_GROUPS.map(g =>
    `<optgroup label="${g.group}">${g.items.map(it => `<option value="${it}">${it}</option>`).join('')}</optgroup>`
  ).join('');
  ['tradePlatformInput', 'editTxPlatform', 'qaPlatform'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.innerHTML = html;
  });
}

let ui = {
  categoryFilter: 'ALL',
  platformFilter: 'ALL',
  sortBy: 'VALUE',
  allocMode: 'CAT',
  selectedAsset: { symbol: 'VOO', name: 'Vanguard S&P 500 ETF', category: 'US' },
  tradeType: 'BUY',
  tradeCurrency: 'USD',
  activeDetailSymbol: null,
  activeDetailTf: '1mo',
  allocChart: null,
  growthChart: null,
  assetChart: null,
  searchTimer: null,
  zListOpen: false
};

// Eski sürümlerden localStorage'da kalmış bayat sabit fiyatları temizle (örn. bölünme öncesi SCHD: 84.50)
const STALE_DEFAULT_PRICES = {
  VOO: 545.20, QQQM: 212.40, SCHD: 84.50, NVDA: 138.50, AAPL: 228.10,
  'THYAO.IS': 8.20, 'ASELS.IS': 2.15,
  BTC: 96500.00, ETH: 3420.00, SOL: 210.00,
  GAU: 92.50, XAU: 2880.00, XAG: 1.05, XPT: 980.00, XPD: 960.00
};

// Bozuk veya elle değiştirilmiş kayıt uygulamayı açılmaz hâle getirmesin: her alan beklenen türe çevrilir
const isPlainObj = v => !!v && typeof v === 'object' && !Array.isArray(v);
const isRealDate = d => /^(19[7-9]\d|2\d{3})-\d{2}-\d{2}$/.test(d) && !isNaN(Date.parse(d)) && new Date(d).toISOString().slice(0, 10) === d;
const cleanMap = (m, fn) => Object.fromEntries(Object.entries(isPlainObj(m) ? m : {}).map(([k, v]) => [k, fn(v)]).filter(([, v]) => v != null));
const posNum = v => (Number(v) > 0 && isFinite(v) ? Number(v) : null);
const finiteNum = v => (v != null && v !== '' && isFinite(v) ? Number(v) : null);
const textOnly = v => (typeof v === 'string' && v ? v : null);
const CURRS = ['TRY', 'USD', 'EUR'];

function cleanTransactions(list) {
  const seen = new Set();
  return (Array.isArray(list) ? list : [])
    .filter(t => isPlainObj(t) && t.symbol && isRealDate(t.date) && TYPE_LABELS[t.type])
    .map((t, i) => {
      let id = String(t.id || `${Date.now()}-${i}`);
      while (seen.has(id)) id += `-${i}`; // aynı kimlik iki işlemi birden siler
      seen.add(id);
      const symbol = String(t.symbol);
      return {
        ...t, id, symbol,
        name: String(t.name || symbol),
        category: CAT_KEYS.includes(t.category) ? t.category : (typeof isTokenizedSymbol === 'function' && isTokenizedSymbol(symbol)) ? 'TOKENIZED' : symbol.endsWith('.IS') ? 'BIST' : 'US',
        qty: posNum(t.qty) || 0,
        unitUSD: posNum(t.unitUSD) || 0,
        feeUSD: finiteNum(t.feeUSD) || 0,
        totalUSD: finiteNum(t.totalUSD) || 0,
        fxAtTrade: posNum(t.fxAtTrade) || 0,
        tradeCurrency: CURRS.includes(t.tradeCurrency) ? t.tradeCurrency : 'USD',
        platform: String(t.platform || ''),
        note: String(t.note || ''),
        tags: Array.isArray(t.tags) ? t.tags.filter(textOnly) : parseTags(t.tags)
      };
    });
}

function sanitizeState(prev) {
  const s = state;
  s.transactions = cleanTransactions(s.transactions);
  if (!CURRS.includes(s.displayCurrency)) s.displayCurrency = 'TRY';
  s.privacyMode = s.privacyMode === true;
  s.usdTry = posNum(s.usdTry) || prev.usdTry;
  s.eurTry = posNum(s.eurTry) || prev.eurTry;
  s.pricesUSD = { USD: 1, EUR: prev.pricesUSD.EUR || 1.08, ...cleanMap(s.pricesUSD, posNum) };
  s.priceChange = cleanMap(s.priceChange, finiteNum);
  ['priceSource', 'cryptoIds', 'assetLogos'].forEach(k => { s[k] = cleanMap(s[k], textOnly); });
  s.manualPrices = cleanMap(s.manualPrices, m => (isPlainObj(m) && posNum(m.val) && CURRS.includes(m.curr) ? { val: Number(m.val), curr: m.curr } : null));
  s.alerts = cleanMap(s.alerts, a => (isPlainObj(a) ? { buy: posNum(a.buy), sell: posNum(a.sell) } : null));
  s.dryPowder = { USD: 0, TRY: 0, EUR: 0, ...cleanMap(s.dryPowder, finiteNum) };
  s.targetWeights = cleanMap(s.targetWeights, finiteNum);
  s.inflationAnnualPct = finiteNum(s.inflationAnnualPct) ?? prev.inflationAnnualPct;
  if (!isPlainObj(s.inflationMeta)) s.inflationMeta = prev.inflationMeta;
  s.goal = {
    title: String(s.goal.title || 'Portföy Hedefi'),
    amount: posNum(s.goal.amount) || 1000000,
    currency: CURRS.includes(s.goal.currency) ? s.goal.currency : 'TRY'
  };
  s.dcaTemplates = (Array.isArray(s.dcaTemplates) ? s.dcaTemplates : [])
    .filter(d => isPlainObj(d) && d.symbol && posNum(d.amount))
    .map(d => ({ ...d, symbol: String(d.symbol), name: String(d.name || d.symbol), amount: Number(d.amount), currency: CURRS.includes(d.currency) ? d.currency : 'USD' }));
  s.kasa = Object.fromEntries(Object.entries(isPlainObj(s.kasa) ? s.kasa : {})
    .filter(([y, arr]) => /^\d{4}$/.test(y) && Array.isArray(arr))
    .map(([y, arr]) => [y, Array.from({ length: 12 }, (_, i) => posNum(arr[i]))])
    .filter(([, arr]) => arr.some(v => v != null)));
  if (!isRealDate(s.lastBackupDate)) s.lastBackupDate = null;
}

function mergeSavedState(parsed) {
  if (!isPlainObj(parsed)) throw new Error('Geçersiz kayıt');
  const prev = state;
  const cleanedPrices = { ...state.pricesUSD, ...(parsed.pricesUSD || {}) };
  Object.entries(STALE_DEFAULT_PRICES).forEach(([sym, staleVal]) => {
    if (cleanedPrices[sym] === staleVal) delete cleanedPrices[sym];
  });
  state = {
    ...state,
    ...parsed,
    dryPowder: { USD: 0, TRY: 0, EUR: 0, ...(parsed.dryPowder || {}) },
    pricesUSD: cleanedPrices,
    priceChange: parsed.priceChange || {},
    priceSource: parsed.priceSource || {},
    manualPrices: parsed.manualPrices || {},
    cryptoIds: parsed.cryptoIds || {},
    assetLogos: parsed.assetLogos || {},
    targetWeights: { ...state.targetWeights, ...(parsed.targetWeights || {}) },
    alerts: parsed.alerts || {},
    inflationAnnualPct: parsed.inflationAnnualPct ?? state.inflationAnnualPct,
    inflationMeta: parsed.inflationMeta || state.inflationMeta,
    goal: { ...state.goal, ...(parsed.goal || {}) },
    dcaTemplates: parsed.dcaTemplates || state.dcaTemplates,
    kasa: parsed.kasa || {}
  };
  sanitizeState(prev);
}

const BROKEN_COPY_KEY = 'yatirim_defteri_bozuk_kopya';
let _lastRaw = null; // bu sekmenin bildiği son kayıt; farklıysa başka sekme yazmıştır

function loadState() {
  let raw = null;
  try {
    raw = localStorage.getItem(STORAGE_KEY);
    _lastRaw = raw;
    raw = raw || localStorage.getItem('portfoy_pro_v6');
    if (!raw) return;
    const parsed = JSON.parse(raw);
    mergeSavedState(parsed);
    if (state.transactions.length < (parsed.transactions?.length || 0)) keepBrokenCopy(raw);
  } catch (e) {
    console.warn('Kayıt okunamadı:', e);
    if (raw) keepBrokenCopy(raw);
  }
}

// Okunamayan kaydın üzerine yazılmadan önce aslı saklanır
function keepBrokenCopy(raw) {
  try {
    if (!localStorage.getItem(BROKEN_COPY_KEY)) localStorage.setItem(BROKEN_COPY_KEY, raw);
    setTimeout(() => showToast('Kayıtların bir kısmı okunamadı, bir kopyası saklandı'), 2500);
  } catch (e) {}
}

let _saveWarned = false;
function saveState() {
  try {
    const raw = JSON.stringify(state);
    localStorage.setItem(STORAGE_KEY, raw);
    _lastRaw = raw;
    _saveWarned = false;
    return true;
  } catch (e) {
    console.warn('Kayıt hatası:', e);
    if (!_saveWarned) setTimeout(() => showToast('Kaydedilemedi: cihazda yer kalmamış olabilir. Hemen yedek al'), 100);
    _saveWarned = true;
    return false;
  }
}

// Uygulama başka bir sekmede de açıksa oradaki yeni kaydı al; eski kayıtla üzerine yazma
function adoptOtherTabState() {
  let raw;
  try { raw = localStorage.getItem(STORAGE_KEY); } catch (e) { return false; }
  if (raw === _lastRaw) return false;
  if (raw == null) { // kayıtlar başka sekmede sıfırlandı
    location.reload();
    return true;
  }
  try { mergeSavedState(JSON.parse(raw)); } catch (e) { return false; }
  _lastRaw = raw;
  paintCurrencyButtons();
  renderDcaTemplates();
  return true;
}

/* ================= FORMATLAMA & GİZLİLİK ================= */
// Yerel takvim günü (toISOString UTC verdiği için gece 00-03 arası dünü gösterir)
function localDateStr(d = new Date()) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

// Tarihe göre sıralı işlemler; aynı gün içindekiler giriş sırasını korur (liste en yeni başta tutulur)
function orderedTransactions(list = state.transactions) {
  return [...list].reverse().sort((a, b) => a.date.localeCompare(b.date));
}

// Belirli bir gün sonunda eldeki adet
function heldQtyAt(symbol, date) {
  let q = 0;
  orderedTransactions().forEach(t => {
    if (t.symbol !== symbol || t.date > date) return;
    if (t.type === 'BUY') q += t.qty;
    else if (t.type === 'SELL') q = Math.max(0, q - t.qty);
  });
  return q;
}

// Eldekini aşan satışların toplam adedi ve ilk sorunlu satış
function oversoldIn(list, symbol) {
  let q = 0, excess = 0, first = null;
  orderedTransactions(list).forEach(t => {
    if (t.symbol !== symbol) return;
    if (t.type === 'BUY') q += t.qty;
    else if (t.type === 'SELL') {
      const over = t.qty - q;
      if (over > t.qty * 1e-9 + 1e-9) { excess += over; first = first || t; }
      q = Math.max(0, q - t.qty);
    }
  });
  return { excess, first };
}

// Liste değişikliği bir satışı karşılıksız bırakıyorsa o satışı döndürür (eskiden kalma sorunlar engel olmaz)
function newOversell(nextList, symbol) {
  const after = oversoldIn(nextList, symbol);
  return after.excess > oversoldIn(state.transactions, symbol).excess + 1e-9 ? after.first : null;
}

// Satış eldeki adedi aşıyorsa uyarı metni, sorun yoksa boş metin döndürür
function oversellMessage(symbol, date, qty) {
  const held = heldQtyAt(symbol, date);
  if (qty <= held * (1 + 1e-9) + 1e-9) {
    // Geçmişe eklenen satış, sonraki bir satışı karşılıksız bırakabilir
    const later = newOversell([{ symbol, date, qty, type: 'SELL' }, ...state.transactions], symbol);
    return later ? `Bu satış eklenirse ${later.date} tarihli ${symbol} satışına yeterli adet kalmıyor` : '';
  }
  return `${date} tarihinde elinizde ${held.toLocaleString('tr-TR', { maximumFractionDigits: 8 })} adet ${symbol} var`;
}

const TYPE_LABELS = { BUY: 'ALIŞ', SELL: 'SATIŞ', DIVIDEND: 'TEMETTÜ' };

// Sayıyı form alanına kayıpsız yaz (ondalık virgül, bilimsel gösterim yok)
function numToInput(n, maxDec = 8) {
  if (!isFinite(n) || !n) return '';
  return n.toFixed(maxDec).replace(/\.?0+$/, '').replace('.', ',');
}

// Birim fiyat: 1 üstü 2 hane, küçük fiyatlarda anlamlı haneleri koru
function priceToInput(p) {
  if (!(p > 0)) return '';
  if (p >= 1) return p.toFixed(2).replace('.', ',');
  if (p >= 0.01) return p.toFixed(4).replace('.', ',');
  return numToInput(Number(p.toPrecision(4)), 14);
}

function parseLocaleNum(val) {
  if (typeof val === 'number') return isFinite(val) ? val : 0;
  if (!val) return 0;
  let s = String(val).trim().replace(/\s+/g, '');
  if (s.includes(',') && s.includes('.')) {
    if (s.lastIndexOf(',') > s.lastIndexOf('.')) s = s.replace(/\./g, '').replace(',', '.');
    else s = s.replace(/,/g, '');
  } else if ((s.match(/,/g) || []).length > 1) {
    s = s.replace(/,/g, '');
  } else if (s.includes(',')) {
    s = s.replace(',', '.');
  } else if (/^-?[1-9]\d{0,2}(\.\d{3})+$/.test(s)) {
    s = s.replace(/\./g, ''); // 15.000 / 1.000.000 -> binlik ayraç
  }
  const n = parseFloat(s);
  return isFinite(n) ? n : 0;
}

function formatMoney(amountUSD, overrideCurr, allowMask = true) {
  if (!isFinite(amountUSD)) amountUSD = 0;
  const curr = overrideCurr || state.displayCurrency;
  if (allowMask && state.privacyMode) {
    if (curr === 'TRY') return '₺•••••';
    if (curr === 'USD') return '$•••••';
    return '€•••••';
  }
  let val, sym;
  if (curr === 'TRY') { val = amountUSD * state.usdTry; sym = '₺'; }
  else if (curr === 'USD') { val = amountUSD; sym = '$'; }
  else { val = amountUSD / (state.pricesUSD.EUR || 1); sym = '€'; }
  const abs = Math.abs(val);
  const dec = (abs === 0 || abs >= 1) ? 2 : 4;
  return (val < 0 ? '-' : '') + sym + abs.toLocaleString('tr-TR', { minimumFractionDigits: dec, maximumFractionDigits: dec });
}

function esc(str) {
  return String(str == null ? '' : str).replace(/[&<>"']/g, ch => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[ch]));
}

function formatRawCurrency(val, curr) {
  let sym;
  if (curr === 'TRY') sym = '₺';
  else if (curr === 'USD') sym = '$';
  else sym = '€';
  const abs = Math.abs(val);
  const dec = (abs === 0 || abs >= 1) ? 2 : 4;
  return (val < 0 ? '-' : '') + sym + abs.toLocaleString('tr-TR', { minimumFractionDigits: dec, maximumFractionDigits: dec });
}

let _toastTimer = null;
function showToast(msg) {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.remove('opacity-0');
  clearTimeout(_toastTimer);
  _toastTimer = setTimeout(() => el.classList.add('opacity-0'), Math.max(2500, msg.length * 60));
}

/* ================= ORİJİNAL LOGO OLUŞTURUCU ================= */
const TEFAS_DOMAINS = {
  AFT: 'akportfoy.com.tr', AFA: 'akportfoy.com.tr',
  YAY: 'yapikrediportfoy.com.tr',
  TTE: 'isportfoy.com.tr', TI2: 'isportfoy.com.tr', IPJ: 'isportfoy.com.tr',
  MAC: 'marmacapital.com',
  IIH: 'istanbulportfoy.com',
  NNF: 'hedefportfoy.com.tr',
  GGK: 'garantibbvaportfoy.com.tr'
};

const FOREX_COUNTRY = { USD: 'us', EUR: 'eu', GBP: 'gb', CHF: 'ch', JPY: 'jp', TRY: 'tr', CAD: 'ca', AUD: 'au' };

// Çalışan logo adresi hatırlanır; her yenilemede baştan denenmez ve ekranda yanıp sönmez ('' = logo yok)
const logoMemo = new Map();

function buildAssetLogoHTML(symbol, category, sizeClass = 'w-9 h-9') {
  const sym = esc((symbol || '?').toUpperCase());
  const cleanSym = sym.replace('.IS', '');
  const initials = cleanSym.slice(0, 4);

  // Kıymetli Madenler: keskin özel külçe/madalyon SVG ikonu
  if (category === 'METAL') {
    const isSilver = sym.includes('XAG') || sym.includes('XPT') || sym.includes('XPD');
    const c1 = isSilver ? '#e2e8f0' : '#fde047';
    const c2 = isSilver ? '#94a3b8' : '#d97706';
    const textCol = isSilver ? 'text-slate-900' : 'text-amber-950';
    return `
      <div class="${sizeClass} rounded-xl flex items-center justify-center shrink-0 shadow-sm relative overflow-hidden border ${isSilver ? 'border-slate-300/50' : 'border-amber-400/50'}"
           style="background:linear-gradient(135deg, ${c1}, ${c2})">
        <svg class="w-5 h-5 opacity-25 absolute -bottom-1 -right-1" viewBox="0 0 24 24" fill="currentColor">
          <path d="M4 17l3-8h10l3 8H4zm4.5-6l-1.5 4h10l-1.5-4h-7z"/>
        </svg>
        <span class="text-[10px] font-extrabold mono ${textCol} relative z-10">${initials}</span>
      </div>
    `;
  }

  // Döviz: FlagCDN gerçek yüksek çözünürlüklü ülke bayrakları
  if (category === 'FOREX') {
    const cc = FOREX_COUNTRY[cleanSym];
    const flagUrl = cc ? `https://flagcdn.com/w80/${cc}.png` : '';
    const seen = logoMemo.get(`FOREX:${cleanSym}`);
    return `
      <div class="${sizeClass} rounded-xl bg-[#1a2233] border border-[#2c3852] flex items-center justify-center overflow-hidden relative shrink-0 shadow-sm">
        <span class="text-[10px] font-bold text-emerald-300 mono">${initials.slice(0, 3)}</span>
        ${flagUrl && seen !== '' ? `<img src="${flagUrl}" data-logo-key="FOREX:${cleanSym}" alt="${cleanSym}" class="asset-logo-img w-full h-full object-cover absolute inset-0 transition-opacity duration-150 ${seen ? '' : 'opacity-0'}" />` : ''}
      </div>
    `;
  }

  // Çoklu ücretsiz orijinal logo kaynakları
  const urls = [];
  if (state.assetLogos && state.assetLogos[sym]) urls.push(state.assetLogos[sym]);

  if (category === 'CRYPTO') {
    const lc = cleanSym.toLowerCase();
    urls.push(
      `https://assets.parqet.com/logos/crypto/${cleanSym}?format=png`,
      `https://cdn.jsdelivr.net/gh/spothq/cryptocurrency-icons@master/128/color/${lc}.png`
    );
  } else if (category === 'BIST') {
    if (sym.endsWith('.IS')) {
      urls.push(
        `https://assets.parqet.com/logos/symbol/${sym}?format=png`,
        `https://eodhd.com/img/logos/IS/${cleanSym}.png`
      );
    } else if (TEFAS_DOMAINS[cleanSym]) {
      urls.push(`https://www.google.com/s2/favicons?domain=${TEFAS_DOMAINS[cleanSym]}&sz=128`);
    }
  } else {
    // ABD Hisse/ETF veya Tokenize Hisse/ETF (dayanak hissenin orijinal logosu)
    const logoSym = category === 'TOKENIZED' ? tokenizedUnderlying(cleanSym).replace(/\.[A-Z]+$/, '') : cleanSym;
    urls.push(
      `https://assets.parqet.com/logos/symbol/${logoSym}?format=png`,
      `https://raw.githubusercontent.com/nvstly/icons/main/ticker_icons/${logoSym}.png`,
      `https://financialmodelingprep.com/image-stock/${logoSym}.png`
    );
  }

  const fallbackGrad = category === 'CRYPTO'
    ? 'from-violet-600/30 to-indigo-700/30 border-violet-400/40 text-violet-200'
    : category === 'BIST'
      ? (sym.endsWith('.IS') ? 'from-rose-500/25 to-red-700/25 border-rose-400/40 text-rose-200' : 'from-fuchsia-500/25 to-purple-600/25 border-fuchsia-400/40 text-fuchsia-200')
      : 'from-blue-600/30 to-cyan-700/30 border-blue-400/40 text-blue-200';

  const logoKey = `${category}:${sym}`;
  const known = logoMemo.get(logoKey);
  const first = known ?? (urls[0] || '');
  const rest = known ? '' : urls.slice(1).join('|');

  return `
    <div class="${sizeClass} rounded-xl bg-gradient-to-br ${fallbackGrad} border flex items-center justify-center overflow-hidden relative shrink-0 shadow-sm">
      <span class="text-[10px] font-bold mono tracking-tight">${esc(initials)}</span>
      ${first ? `<img src="${esc(first)}" data-fallbacks="${esc(rest)}" data-logo-key="${esc(logoKey)}" alt="${esc(cleanSym)}"
           class="asset-logo-img w-full h-full object-contain p-0.5 absolute inset-0 transition-opacity duration-150 bg-white ${known ? '' : 'opacity-0'}" />` : ''}
    </div>
  `;
}

function attachLogoListeners(root = document) {
  root.querySelectorAll('.asset-logo-img').forEach(img => {
    const key = img.dataset.logoKey;
    img.onload = () => {
      if (img.naturalWidth > 4 && img.naturalHeight > 4) {
        img.style.opacity = '1';
        if (key) logoMemo.set(key, img.getAttribute('src'));
      } else img.onerror();
    };
    img.onerror = () => {
      const list = (img.getAttribute('data-fallbacks') || '').split('|').filter(Boolean);
      if (list.length) {
        const next = list.shift();
        img.setAttribute('data-fallbacks', list.join('|'));
        img.src = next;
      } else {
        if (key) {
          if (navigator.onLine === false || logoMemo.get(key)) logoMemo.delete(key); // bağlantı sorunu olabilir, sonra yeniden dene
          else logoMemo.set(key, '');
        }
        img.remove();
      }
    };
  });
}

/* ================= YEDEKLI PROXY FETCH ================= */
// Öncelik: 1) Yerel sunucu (/api/proxy) -> 2) Cloudflare Worker (<worker>/api/proxy). Tanınmayan aracı sitelere istek gönderilmez.
let localProxyAvailable = location.protocol.startsWith('http') && (location.hostname === 'localhost' || location.hostname === '127.0.0.1');
async function fetchWithCorsFallback(targetUrl) {
  if (localProxyAvailable) {
    try {
      const ctrl = new AbortController();
      const tid = setTimeout(() => ctrl.abort(), 10000);
      const res = await fetch(`/api/proxy?url=${encodeURIComponent(targetUrl)}`, { signal: ctrl.signal });
      clearTimeout(tid);
      if (res.ok) return await res.json();
      if (res.status === 404) localProxyAvailable = false;
      else return null;
    } catch (e) {
      localProxyAvailable = false;
    }
  }
  const workerBase = typeof getCloudWorkerUrl === 'function' ? getCloudWorkerUrl() : '';
  if (workerBase) {
    try {
      const ctrl = new AbortController();
      const tid = setTimeout(() => ctrl.abort(), 10000);
      const res = await fetch(`${workerBase}/api/proxy?url=${encodeURIComponent(targetUrl)}`, { signal: ctrl.signal });
      clearTimeout(tid);
      if (res.ok) return await res.json();
      return null;
    } catch (e) {
      return null;
    }
  }
  return null;
}

/* ================= CANLI FİYATLAR & TARİHSEL VERİ ================= */
// Para biriminin USD karşılığı (bilinmiyorsa null)
function currencyToUSD(curr) {
  if (!curr || curr === 'USD') return 1;
  if (curr === 'TRY') return 1 / (state.usdTry || 38.5);
  if (curr === 'GBp' || curr === 'GBX') return currencyToUSD('GBP') / 100;
  if (ui.fxRates && ui.fxRates[curr] > 0) return 1 / ui.fxRates[curr];
  return ['EUR', 'GBP', 'CHF'].includes(curr) ? (state.pricesUSD[curr] || null) : null;
}

// Elle girilen fiyatlar girildiği para biriminde sabit kalır; kur değişince USD karşılığı yenilenir
function applyManualPrices() {
  Object.entries(state.manualPrices || {}).forEach(([sym, m]) => {
    const rate = currencyToUSD(m.curr);
    if (rate && m.val > 0 && state.priceSource[sym] === 'Manuel') state.pricesUSD[sym] = m.val * rate;
  });
}

const METAL_YAHOO = { GAU: 'GC=F', XAU: 'GC=F', XAG: 'SI=F', XPT: 'PL=F', XPD: 'PA=F' };

let _refreshPromise = null;
let _refreshSilent = true;
let _lastRefreshAt = 0;
let _fxAt = 0, _inflationAt = 0; // kur günde bir, TÜFE ayda bir değişir; her 30 sn'de sorulmaz
const FX_EVERY_MS = 10 * 60000, INFLATION_EVERY_MS = 6 * 3600000;

// silent: bildirim göstermez. light: yalnızca eldeki ve seçili varlıkları sorar (30 sn'lik otomatik yenileme)
function refreshAllPrices(opts = {}) {
  const silent = !!opts.silent;
  if (_refreshPromise) {
    if (!silent) _refreshSilent = false; // kullanıcı elle yeniledi, süren yenileme sonucu bildirsin
    return _refreshPromise;
  }
  _refreshSilent = silent;
  _refreshPromise = doRefreshAllPrices(!!opts.light).finally(() => { _refreshPromise = null; });
  return _refreshPromise;
}

function markPricesUpdated(ok) {
  const el = document.getElementById('lastUpdateText');
  if (ok) _lastRefreshAt = Date.now();
  if (!_lastRefreshAt) { el.textContent = 'Fiyat alınamadı'; return; }
  const time = new Date(_lastRefreshAt).toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  el.textContent = `${ok ? 'Canlı' : 'Son'} • ${time}`;
}

async function doRefreshAllPrices(light = false) {
  if (adoptOtherTabState()) renderAll();
  rollTradeDate();
  const icon = document.getElementById('refreshIcon');
  if (icon) icon.classList.add('animate-spin');

  try {
    // Kur servisi çökse bile diğer fiyatlar güncellenmeye devam etsin
    let anyOk = false;
    const held = new Set(computePortfolioAnalytics().holdings.map(h => h.symbol));
    const wanted = t => !light || held.has(t.symbol);
    const fxDue = !light || Date.now() - _fxAt > FX_EVERY_MS;
    const fxData = fxDue ? await fetchJSONDirect('https://open.er-api.com/v6/latest/USD', 8000) : null;
    if (posNum(fxData?.rates?.TRY)) {
      anyOk = true;
      _fxAt = Date.now();
      ui.fxRates = fxData.rates;
      state.usdTry = fxData.rates.TRY;
      if (fxData.rates.EUR) {
        state.pricesUSD.EUR = 1 / fxData.rates.EUR; // 1 EUR in USD
        state.eurTry = state.usdTry * state.pricesUSD.EUR; // 1 EUR in TRY
      }
      if (fxData.rates.GBP) state.pricesUSD.GBP = 1 / fxData.rates.GBP;
      if (fxData.rates.CHF) state.pricesUSD.CHF = 1 / fxData.rates.CHF;
      applyManualPrices();
      syncTradeFxWithLive();
    }

    // Kripto: Binance + OKX + CoinGecko (+ yedekler) — providers.js
    const cryptoSyms = new Set(light ? [] : DEFAULT_CRYPTO);
    state.transactions.forEach(t => { if (t.category === 'CRYPTO' && wanted(t)) cryptoSyms.add(t.symbol); });
    if (ui.selectedAsset.category === 'CRYPTO') cryptoSyms.add(ui.selectedAsset.symbol);
    const cryptoTask = refreshCryptoPrices([...cryptoSyms]).then(n => { if (n) anyOk = true; }).catch(e => console.warn('Kripto', e));
    const infTask = !light || Date.now() - _inflationAt > INFLATION_EVERY_MS
      ? fetchAutoInflation().then(v => { if (v) _inflationAt = Date.now(); }).catch(() => null) : null;

    const isLiveStock = (sym, cat) => cat === 'US' || cat === 'TOKENIZED' || (cat === 'BIST' && sym.endsWith('.IS'));
    const stockFetchMap = new Map(); // sym -> category
    if (!light) ['VOO', 'QQQM', 'NVDA', 'THYAO.IS', 'GC=F', 'SI=F'].forEach(s => stockFetchMap.set(s, s.endsWith('.IS') ? 'BIST' : 'US'));
    state.transactions.filter(wanted).forEach(t => {
      if (isLiveStock(t.symbol, t.category)) stockFetchMap.set(t.symbol, t.category);
      else if (t.category === 'METAL' && METAL_YAHOO[t.symbol]) stockFetchMap.set(METAL_YAHOO[t.symbol], 'METAL');
    });
    if (isLiveStock(ui.selectedAsset.symbol, ui.selectedAsset.category)) {
      stockFetchMap.set(ui.selectedAsset.symbol, ui.selectedAsset.category);
    } else if (METAL_YAHOO[ui.selectedAsset.symbol]) {
      stockFetchMap.set(METAL_YAHOO[ui.selectedAsset.symbol], 'METAL');
    }

    // Hisseleri 4'erli gruplar halinde paralel çek
    const list = [...stockFetchMap.entries()];
    for (let i = 0; i < list.length; i += 4) {
      await Promise.all(list.slice(i, i + 4).map(([s, c]) => fetchStockQuote(s, c).then(p => { if (p) anyOk = true; }).catch(() => null)));
    }
    await Promise.all([cryptoTask, infTask]);

    adoptOtherTabState(); // istekler sürerken başka sekmede işlem eklenmiş olabilir
    saveState();
    renderAll();
    syncTradePriceWithLive(!ui.userEditedPrice);
    const asked = fxDue || list.length || cryptoSyms.size;
    if (asked) markPricesUpdated(anyOk);
    if (!_refreshSilent) showToast(anyOk ? 'Fiyatlar güncellendi' : 'Fiyatlar alınamadı — internet bağlantınızı kontrol edin');
  } catch (e) {
    console.warn(e);
  } finally {
    if (icon) icon.classList.remove('animate-spin');
  }
}

// Uygulama gece açık kaldıysa formdaki otomatik tarih yeni güne geçsin; elle seçilen tarihe dokunma
function rollTradeDate() {
  const el = document.getElementById('tradeDateInput');
  const today = localDateStr();
  if (!ui.autoTradeDate || ui.autoTradeDate === today || el.value !== ui.autoTradeDate) return;
  ui.autoTradeDate = today;
  el.value = today;
}

// İşlem tarihi bugünse "İşlem Günü Kur" alanını canlı kurla eşitle
function syncTradeFxWithLive() {
  const dateEl = document.getElementById('tradeDateInput');
  const today = localDateStr();
  if (!dateEl || (dateEl.value && dateEl.value < today) || ui.userEditedFx) return;
  document.getElementById('tradeFxInput').value = state.usdTry.toFixed(2).replace('.', ',');
  const tag = document.getElementById('histStatusTag');
  if (tag) tag.textContent = 'Güncel Kur';
  syncTradePriceWithLive(!ui.userEditedPrice);
}

async function fetchYahooQuote(symbol) {
  const target = `https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(symbol)}?interval=1d&range=5d`;
  const data = await fetchWithCorsFallback(target);
  const result = data?.chart?.result?.[0];
  const meta = result?.meta;
  if (meta && meta.regularMarketPrice) {
    let price = meta.regularMarketPrice;
    // Önceki kapanış: Yahoo artık previousClose göndermiyor; günlük kapanışlardan bul
    let prevClose = meta.previousClose;
    if (!prevClose) {
      const ts = result.timestamp || [];
      const closes = result.indicators?.quote?.[0]?.close || [];
      const todayStart = (meta.currentTradingPeriod?.regular?.start) || 0;
      for (let i = ts.length - 1; i >= 0; i--) {
        if (closes[i] != null && ts[i] < todayStart) { prevClose = closes[i]; break; }
      }
    }
    // .IS hisseleri TL, yurt dışı borsalar EUR/GBP/JPY vb. döner; hepsini USD'ye çevir
    const toUSD = currencyToUSD(symbol.endsWith('.IS') ? 'TRY' : meta.currency);
    if (!toUSD) return null;
    price = price * toUSD;
    if (symbol === 'GC=F') {
      state.pricesUSD.XAU = price;
      state.pricesUSD.GAU = price / 31.1034768;
    } else if (symbol === 'SI=F') {
      state.pricesUSD.XAG = price / 31.1034768;
    } else {
      state.pricesUSD[symbol] = price;
      if (symbol === 'PL=F') state.pricesUSD.XPT = price;
      if (symbol === 'PA=F') state.pricesUSD.XPD = price;
    }
    // Price change %
    const change = prevClose > 0 ? ((meta.regularMarketPrice - prevClose) / prevClose) * 100 : 0;
    state.priceChange[symbol] = change;
    state.priceSource = state.priceSource || {};
    Object.entries(METAL_YAHOO).forEach(([metal, fut]) => {
      if (fut !== symbol) return;
      state.priceChange[metal] = change;
      state.priceSource[metal] = 'Yahoo (vadeli)';
    });
    return price;
  }
  return null;
}

async function fetchAssetHistory(symbol, range, category) {
  // Sembolü Yahoo Finance grafik sembolüne doğru eşle (Kripto: -USD, Maden: vadeli, Döviz: =X)
  let ySym = symbol;
  let gramDiv = 1;
  if (category === 'CRYPTO') {
    ySym = symbol.includes('-') ? symbol : `${symbol}-USD`;
  } else if (category === 'TOKENIZED') {
    ySym = tokenizedUnderlying(symbol);
  } else if (category === 'METAL' || symbol === 'GAU' || symbol === 'XAU' || symbol === 'XAG' || symbol === 'XPT' || symbol === 'XPD') {
    if (symbol === 'GAU') { ySym = 'GC=F'; gramDiv = 31.1034768; }
    else if (symbol === 'XAU') { ySym = 'GC=F'; }
    else if (symbol === 'XAG') { ySym = 'SI=F'; gramDiv = 31.1034768; }
    else if (symbol === 'XPT') { ySym = 'PL=F'; }
    else if (symbol === 'XPD') { ySym = 'PA=F'; }
  } else if (category === 'FOREX') {
    if (symbol === 'USD') ySym = 'TRY=X';
    else ySym = `${symbol}USD=X`;
  }

  const target = `https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(ySym)}?interval=1d&range=${range}`;
  const data = await fetchWithCorsFallback(target);
  const result = data?.chart?.result?.[0];
  if (!result) return null;
  const meta = result.meta;
  const timestamps = result.timestamp || [];
  const closes = result.indicators?.quote?.[0]?.close || [];
  const toUSD = ySym === 'TRY=X' ? 1 : currencyToUSD(ySym.endsWith('.IS') ? 'TRY' : meta.currency);
  if (!toUSD) return null;
  const points = [];
  for (let i = 0; i < timestamps.length; i++) {
    if (closes[i] != null) {
      let px = (closes[i] * toUSD) / gramDiv;
      points.push({ t: timestamps[i] * 1000, y: px });
    }
  }
  return { points, currency: meta.currency, symbol };
}

// Geçmiş gün kuru: { usdTry, eurUsd } veya null
async function fetchHistoricalFx(dateStr) {
  const d = await fetchJSONDirect(`https://api.frankfurter.dev/v1/${dateStr}?base=USD&symbols=TRY,EUR`, 8000);
  if (d?.rates?.TRY) return { usdTry: d.rates.TRY, eurUsd: d.rates.EUR ? 1 / d.rates.EUR : null };
  const c = await fetchJSONDirect(`https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@${dateStr}/v1/currencies/usd.json`, 8000);
  if (c?.usd?.try) return { usdTry: c.usd.try, eurUsd: c.usd.eur ? 1 / c.usd.eur : null };
  return null;
}

// Geçmiş gün kapanışı, varlığın kendi para biriminde: { price, curr } veya null
async function fetchHistoricalClose(sym, cat, dateStr) {
  let ySym = sym;
  if (cat === 'METAL') ySym = METAL_YAHOO[sym];
  else if (cat === 'TOKENIZED') ySym = tokenizedUnderlying(sym);
  else if (cat === 'CRYPTO') ySym = `${sym}-USD`;
  else if (cat === 'FOREX') {
    if (sym === 'USD') return { price: 1, curr: 'USD' };
    ySym = `${sym}USD=X`;
  } else if (cat === 'BIST' && !sym.endsWith('.IS')) return null; // TEFAS fonu Yahoo'da yok
  if (!ySym) return null;
  const endOfDay = Math.floor(new Date(dateStr + 'T23:59:59Z').getTime() / 1000);
  const target = `https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(ySym)}?period1=${endOfDay - 86400 * 10}&period2=${endOfDay}&interval=1d`;
  const res = (await fetchWithCorsFallback(target))?.chart?.result?.[0];
  const ts = res?.timestamp || [];
  const closes = res?.indicators?.quote?.[0]?.close || [];
  for (let i = ts.length - 1; i >= 0; i--) {
    if (closes[i] == null || ts[i] > endOfDay) continue;
    const curr = ySym.endsWith('.IS') ? 'TRY' : (res.meta?.currency || 'USD');
    const price = (sym === 'GAU' || sym === 'XAG') ? closes[i] / 31.1034768 : closes[i];
    if (curr === 'TRY' || curr === 'USD') return { price, curr };
    const rate = currencyToUSD(curr);
    return rate ? { price: price * rate, curr: 'USD' } : null;
  }
  return null;
}

async function onTradeDateChange() {
  const dateStr = document.getElementById('tradeDateInput').value;
  if (!dateStr) return;
  ui.autoTradeDate = dateStr === localDateStr() ? dateStr : null;
  const tag = document.getElementById('histStatusTag');
  const seq = ui.histSeq = (ui.histSeq || 0) + 1;
  const { symbol, category } = ui.selectedAsset;
  ui.userEditedFx = false;
  ui.hist = null;

  if (dateStr >= localDateStr()) {
    document.getElementById('tradeFxInput').value = state.usdTry.toFixed(2).replace('.', ',');
    tag.textContent = 'Güncel Kur';
    syncTradePriceWithLive(!ui.userEditedPrice);
    return;
  }

  tag.textContent = 'Tarih çekiliyor...';
  syncTradePriceWithLive(!ui.userEditedPrice);
  const [fx, close] = await Promise.all([
    fetchHistoricalFx(dateStr).catch(() => null),
    fetchHistoricalClose(symbol, category, dateStr).catch(() => null)
  ]);
  if (seq !== ui.histSeq) return; // bu arada tarih veya varlık değişti

  if (fx && !ui.userEditedFx) document.getElementById('tradeFxInput').value = fx.usdTry.toFixed(2).replace('.', ',');
  tag.textContent = fx ? `${dateStr} Kuru` : 'Kuru elle girin';
  ui.hist = { symbol, date: dateStr, close, eurUsd: fx?.eurUsd || null };
  syncTradePriceWithLive(!ui.userEditedPrice);
}

/* ================= 4 KATMANLI ENSTRÜMAN ARAMA ================= */
function normalizeTr(str) {
  return (str || '').toLowerCase()
    .replace(/ı/g, 'i').replace(/ğ/g, 'g').replace(/ü/g, 'u')
    .replace(/ş/g, 's').replace(/ö/g, 'o').replace(/ç/g, 'c').replace(/\u0307/g, '');
}

async function runMarketSearch() {
  const rawQ = document.getElementById('marketSearchInput').value.trim();
  const box = document.getElementById('searchResultsList');
  if (!rawQ) { box.innerHTML = ''; return; }

  const qNorm = normalizeTr(rawQ);
  const qUpper = rawQ.toUpperCase();
  const isStale = () => document.getElementById('marketSearchInput').value.trim() !== rawQ;

  const localMatches = LOCAL_CATALOG.filter(item =>
    normalizeTr(item.s).includes(qNorm) ||
    normalizeTr(item.n).includes(qNorm) ||
    normalizeTr(item.k).includes(qNorm)
  ).slice(0, 8);

  const combined = new Map();
  localMatches.forEach(m => combined.set(m.s, { symbol: m.s, name: m.n, category: m.c }));
  renderSearchList(Array.from(combined.values()), qUpper);

  try {
    const cgRes = await fetch(`https://api.coingecko.com/api/v3/search?query=${encodeURIComponent(rawQ)}`);
    if (cgRes.ok) {
      const cgData = await cgRes.json();
      if (isStale()) return;
      (cgData?.coins || []).slice(0, 4).forEach(c => {
        const sym = (c.symbol || '').toUpperCase();
        if (sym && !combined.has(sym)) {
          const isTokCoin = isTokenizedSymbol(c.symbol || '') || /\b(ondo|xstock|xstocks|bstock|bstocks|backed|tokenized)\b/i.test(c.name || '');
          combined.set(sym, { symbol: sym, name: c.name, category: isTokCoin ? 'TOKENIZED' : 'CRYPTO' });
          if (c.id) { state.cryptoIds = state.cryptoIds || {}; state.cryptoIds[sym] = state.cryptoIds[sym] || c.id; }
          if (c.large || c.thumb) { state.assetLogos = state.assetLogos || {}; state.assetLogos[sym] = c.large || c.thumb; }
        }
      });
      renderSearchList(Array.from(combined.values()), qUpper);
    }
  } catch (e) {}

  try {
    const yUrl = `https://query1.finance.yahoo.com/v1/finance/search?q=${encodeURIComponent(rawQ)}&quotesCount=6&newsCount=0`;
    const yData = await fetchWithCorsFallback(yUrl);
    if (isStale()) return;
    (yData?.quotes || []).forEach(item => {
      if (!item.symbol) return;
      const cleanSym = item.symbol.replace('-USD', '').toUpperCase();
      const cat = cleanSym.endsWith('.IS') ? 'BIST' : item.quoteType === 'CRYPTOCURRENCY' ? 'CRYPTO' : 'US';
      if (!combined.has(cleanSym)) {
        combined.set(cleanSym, { symbol: cleanSym, name: item.shortname || item.longname || cleanSym, category: cat });
      }
    });
    renderSearchList(Array.from(combined.values()), qUpper);
  } catch (e) {}
}

function renderSearchList(items, qUpper) {
  const box = document.getElementById('searchResultsList');
  let html = items.map(item => `
    <button type="button" data-sym="${esc(item.symbol)}" data-name="${esc(item.name)}" data-cat="${esc(item.category)}"
            class="search-result-btn w-full flex items-center justify-between p-2 rounded-lg bg-[#0d1117] hover:bg-[#182030] border border-[#1e2636] text-left transition">
      <div class="flex items-center gap-2.5 min-w-0">
        ${buildAssetLogoHTML(item.symbol, item.category, 'w-7 h-7')}
        <div class="truncate">
          <div class="text-xs font-bold">${esc(item.symbol)}</div>
          <div class="text-[11px] text-slate-400 truncate">${esc(item.name)}</div>
        </div>
      </div>
      <span class="text-[10px] px-2 py-0.5 rounded bg-blue-500/10 text-blue-400 shrink-0 ml-2">${esc(item.category)}</span>
    </button>
  `).join('');

  if (/^[A-Z0-9.-]{1,12}$/.test(qUpper) && !items.some(i => i.symbol === qUpper)) {
    const rawIn = document.getElementById('marketSearchInput')?.value || qUpper;
    const isBist = qUpper.endsWith('.IS');
    const isTok = isTokenizedSymbol(rawIn);
    const autoCat = isTok ? 'TOKENIZED' : isBist ? 'BIST' : 'US';
    const catTag = isTok ? 'Tokenize Hisse / ETF' : 'Canlı piyasa fiyatını otomatik sorgula';
    html += `
      <button type="button" data-sym="${qUpper}" data-name="${qUpper}" data-cat="${autoCat}"
              class="search-result-btn w-full flex items-center justify-between p-2 rounded-lg bg-blue-950/30 hover:bg-blue-900/40 border border-blue-500/30 text-left">
        <div class="flex items-center gap-2.5">
          ${buildAssetLogoHTML(qUpper, autoCat, 'w-7 h-7')}
          <div>
            <div class="text-xs font-bold text-blue-300">"${qUpper}" Sembolünü Doğrudan Seç</div>
            <div class="text-[11px] text-slate-400">${catTag}</div>
          </div>
        </div>
        <span class="text-[10px] px-2 py-0.5 rounded bg-blue-600 text-white">Seç</span>
      </button>
    `;
  }

  box.innerHTML = html;
  attachLogoListeners(box);
}

/* ================= DCA ŞABLONLARI & İŞLEM FORMU ================= */
function renderDcaTemplates() {
  const wrap = document.getElementById('dcaTemplatesList');
  if (!wrap) return;
  wrap.innerHTML = state.dcaTemplates.map((tpl, idx) => `
    <button type="button" data-dca-idx="${idx}" class="dca-tpl-btn px-2 py-1 rounded-md bg-blue-500/10 border border-blue-500/30 text-blue-300 hover:bg-blue-500/20">
      ⚡ ${esc(tpl.symbol)} (${tpl.currency === 'TRY' ? '₺' : tpl.currency === 'EUR' ? '€' : '$'}${esc(tpl.amount)})
    </button>
  `).join('');
}

function applyDcaTemplate(idx) {
  const tpl = state.dcaTemplates[idx];
  if (!tpl) return;
  selectAsset(tpl.symbol, tpl.name, tpl.category);
  setTradeType('BUY');
  setTradeCurrency(tpl.currency);
  document.getElementById('tradeQtyInput').value = '';
  document.getElementById('tradeFeeInput').value = '';
  document.getElementById('tradeTotalInput').value = numToInput(Number(tpl.amount), 2);
  ui.totalDriven = true; // fiyat sonradan gelirse adet tutara göre hesaplansın
  onTotalInputManual();
  showToast(`${tpl.symbol} düzenli alım şablonu uygulandı`);
}

function saveCurrentAsDcaTemplate() {
  const total = parseLocaleNum(document.getElementById('tradeTotalInput').value);
  if (total <= 0) return showToast('Önce toplam tutar girin');
  state.dcaTemplates.push({
    symbol: ui.selectedAsset.symbol,
    name: ui.selectedAsset.name,
    category: ui.selectedAsset.category,
    amount: total,
    currency: ui.tradeCurrency
  });
  saveState();
  renderDcaTemplates();
  showToast('Düzenli alım şablonu kaydedildi');
}

function selectAsset(symbol, name, category) {
  ui.selectedAsset = { symbol, name, category };
  ui.userEditedPrice = false;
  ui.totalDriven = false;
  clearTimeout(ui.searchTimer);
  document.getElementById('tradeAssetTitle').textContent = `${symbol} — ${name}`;
  const catNames = { US: 'ABD Hisse / ETF', TOKENIZED: 'Tokenize Hisse / ETF', BIST: 'BİST Hisse / TEFAS Fon', CRYPTO: 'Kripto', METAL: 'Kıymetli Madenler', FOREX: 'Döviz' };
  document.getElementById('tradeAssetCatLabel').textContent = catNames[category] || category;

  const logoWrap = document.getElementById('tradeAssetLogo');
  logoWrap.innerHTML = buildAssetLogoHTML(symbol, category, 'w-9 h-9');
  attachLogoListeners(logoWrap);

  document.getElementById('searchResultsList').innerHTML = '';
  document.getElementById('marketSearchInput').value = '';
  if (!state.pricesUSD[symbol]) {
    document.getElementById('tradePriceInput').value = '';
    document.getElementById('tradeTotalInput').value = '';
  }

  if (category === 'BIST' && ui.tradeCurrency !== 'TRY') {
    setTradeCurrency('TRY');
  }

  if (category === 'US' || category === 'TOKENIZED' || (category === 'BIST' && symbol.endsWith('.IS'))) {
    // Her seçimde canlı fiyat ve günlük değişimi tazele (Yahoo → CNBC)
    fetchStockQuote(symbol, category).then(p => {
      if (p && ui.selectedAsset.symbol === symbol) {
        saveState();
        syncTradePriceWithLive(!ui.userEditedPrice);
        renderAll();
      }
    });
  } else if (category === 'CRYPTO') {
    refreshCryptoPrices([symbol]).then(() => {
      if (ui.selectedAsset.symbol === symbol) {
        saveState();
        syncTradePriceWithLive(!ui.userEditedPrice);
        renderAll();
      }
    });
  }
  if (category === 'METAL' && METAL_YAHOO[symbol]) {
    fetchStockQuote(METAL_YAHOO[symbol]).then(p => {
      if (p && ui.selectedAsset.symbol === symbol) {
        saveState();
        syncTradePriceWithLive(!ui.userEditedPrice);
        renderAll();
      }
    });
  }
  if (isPastTradeDate()) onTradeDateChange();
  else syncTradePriceWithLive(true);
}

function isPastTradeDate() {
  const d = document.getElementById('tradeDateInput').value;
  return !!d && d < localDateStr();
}

// İşlem günündeki EUR/USD (geçmiş tarihte o günün kuru, yoksa güncel)
function tradeEurUsd() {
  const d = document.getElementById('tradeDateInput').value;
  return (isPastTradeDate() && ui.hist?.date === d && ui.hist.eurUsd) || state.pricesUSD.EUR || 1;
}

// Forma yazılacak birim fiyat (işlem para biriminde); bilinmiyorsa 0
function suggestedTradePrice() {
  const { symbol, category } = ui.selectedAsset;
  const fx = parseLocaleNum(document.getElementById('tradeFxInput').value) || state.usdTry;
  let price, curr;
  if (isPastTradeDate()) {
    const h = ui.hist;
    if (!h?.close || h.symbol !== symbol || h.date !== document.getElementById('tradeDateInput').value) return 0;
    ({ price, curr } = h.close);
  } else if (category === 'BIST') {
    price = (state.pricesUSD[symbol] || 0) * state.usdTry;
    curr = 'TRY';
  } else {
    price = state.pricesUSD[symbol] || 0;
    curr = 'USD';
  }
  if (curr === ui.tradeCurrency) return price;
  const usd = curr === 'TRY' ? price / fx : price;
  if (ui.tradeCurrency === 'TRY') return usd * fx;
  return ui.tradeCurrency === 'EUR' ? usd / tradeEurUsd() : usd;
}

function syncTradePriceWithLive(overwriteInput = true) {
  const sym = ui.selectedAsset.symbol;
  const usdPrice = state.pricesUSD[sym] || 0;
  let shownPrice;
  if (ui.tradeCurrency === 'TRY') shownPrice = usdPrice * state.usdTry;
  else if (ui.tradeCurrency === 'EUR') shownPrice = usdPrice / state.pricesUSD.EUR;
  else shownPrice = usdPrice;
  const currSym = ui.tradeCurrency === 'TRY' ? '₺' : ui.tradeCurrency === 'USD' ? '$' : '€';

  document.getElementById('tradeLivePriceLabel').textContent = formatRawCurrency(shownPrice, ui.tradeCurrency);
  document.getElementById('tradePriceLabel').textContent = `Birim Fiyat (${currSym})`;
  document.getElementById('tradeFeeLabel').textContent = `Komisyon (${currSym})`;
  document.getElementById('tradeTotalLabel').textContent = `Net Toplam (${currSym})`;

  const change = state.priceChange[sym];
  const chEl = document.getElementById('tradeLiveChangeLabel');
  if (change != null) {
    chEl.textContent = (change >= 0 ? '+' : '') + change.toFixed(2) + '%';
    chEl.className = `text-[11px] mono ${change >= 0 ? 'change-up' : 'change-down'}`;
  } else {
    chEl.textContent = '--%';
    chEl.className = 'text-[11px] mono text-slate-500';
  }

  if (overwriteInput) {
    const p = suggestedTradePrice();
    if (p > 0) {
      document.getElementById('tradePriceInput').value = priceToInput(p);
      if (ui.totalDriven) onTotalInputManual();
      else recalcTradeTotals();
    } else if (isPastTradeDate()) {
      // O günün fiyatı bilinmiyorsa bugünkü fiyatı yanlışlıkla kullanma
      document.getElementById('tradePriceInput').value = '';
      if (!ui.totalDriven) document.getElementById('tradeTotalInput').value = '';
    }
  }
}

function setTradeCurrency(curr) {
  ui.tradeCurrency = curr;
  document.getElementById('btnTradeCurrUSD').className = curr === 'USD' ? 'trade-curr-btn px-2.5 py-1 rounded-md bg-blue-600 text-white' : 'trade-curr-btn px-2.5 py-1 rounded-md text-slate-400 hover:text-white';
  document.getElementById('btnTradeCurrTRY').className = curr === 'TRY' ? 'trade-curr-btn px-2.5 py-1 rounded-md bg-blue-600 text-white' : 'trade-curr-btn px-2.5 py-1 rounded-md text-slate-400 hover:text-white';
  document.getElementById('btnTradeCurrEUR').className = curr === 'EUR' ? 'trade-curr-btn px-2.5 py-1 rounded-md bg-blue-600 text-white' : 'trade-curr-btn px-2.5 py-1 rounded-md text-slate-400 hover:text-white';
  syncTradePriceWithLive(true);
}

function setTradeType(type) {
  ui.tradeType = type;
  const styles = {
    BUY: 'trade-type-btn py-1.5 rounded-lg bg-emerald-600 text-white transition',
    SELL: 'trade-type-btn py-1.5 rounded-lg bg-rose-600 text-white transition',
    DIVIDEND: 'trade-type-btn py-1.5 rounded-lg bg-amber-600 text-white transition'
  };
  ['BUY', 'SELL', 'DIVIDEND'].forEach(t => {
    document.getElementById('btnType' + t).className = t === type ? styles[t] : 'trade-type-btn py-1.5 rounded-lg text-slate-400 hover:text-white transition';
  });
  document.getElementById('qtyPriceRow').style.display = type === 'DIVIDEND' ? 'none' : 'grid';
  recalcTradeTotals();
}

function recalcTradeTotals() {
  const qty = parseLocaleNum(document.getElementById('tradeQtyInput').value);
  const price = parseLocaleNum(document.getElementById('tradePriceInput').value);
  const fee = parseLocaleNum(document.getElementById('tradeFeeInput').value);
  if (ui.tradeType !== 'DIVIDEND' && qty > 0 && price > 0) {
    const gross = qty * price;
    const net = ui.tradeType === 'BUY' ? (gross + fee) : Math.max(0, gross - fee);
    document.getElementById('tradeTotalInput').value = net.toFixed(2).replace('.', ',');
  }
}

function onTotalInputManual() {
  const total = parseLocaleNum(document.getElementById('tradeTotalInput').value);
  const price = parseLocaleNum(document.getElementById('tradePriceInput').value);
  const fee = parseLocaleNum(document.getElementById('tradeFeeInput').value);
  if (total > 0 && price > 0 && ui.tradeType !== 'DIVIDEND') {
    const gross = ui.tradeType === 'BUY' ? Math.max(0, total - fee) : (total + fee);
    document.getElementById('tradeQtyInput').value = numToInput(gross / price, 8);
  }
}

function parseTags(str) {
  return [...new Set(String(str || '').split(',').map(s => s.trim().replace(/^#+/, '').toLowerCase()).filter(Boolean))];
}

// Yanlış yazılan yıl (0026) veya ileri tarih getiri hesabını bozar
function tradeDateError(date) {
  if (!isRealDate(date)) return 'İşlem tarihi geçersiz, yılı kontrol et';
  return date > localDateStr() ? 'İleri tarihli işlem eklenemez' : '';
}

function submitTrade() {
  const date = document.getElementById('tradeDateInput').value || localDateStr();
  const fx = parseLocaleNum(document.getElementById('tradeFxInput').value) || state.usdTry;
  const qty = parseLocaleNum(document.getElementById('tradeQtyInput').value);
  const unitInput = parseLocaleNum(document.getElementById('tradePriceInput').value);
  const feeInput = parseLocaleNum(document.getElementById('tradeFeeInput').value);
  const totalInput = parseLocaleNum(document.getElementById('tradeTotalInput').value);
  const note = document.getElementById('tradeNoteInput').value.trim();
  const tags = parseTags(document.getElementById('tradeTagsInput')?.value);
  const platform = (document.getElementById('tradePlatformInput')?.value || '').trim();
  const syncCash = document.getElementById('syncDryPowderCheck').checked;

  if (ui.tradeType !== 'DIVIDEND' && (qty <= 0 || unitInput <= 0)) {
    showToast('Lütfen geçerli adet ve birim fiyat girin');
    return;
  }
  if (ui.tradeType === 'DIVIDEND' && totalInput <= 0) {
    showToast('Lütfen temettü tutarını girin');
    return;
  }
  const badDate = tradeDateError(date);
  if (badDate) return showToast(badDate);
  if (ui.tradeType === 'SELL') {
    const warn = oversellMessage(ui.selectedAsset.symbol, date, qty);
    if (warn) return showToast(warn);
  }

  // Convert everything to USD for internal storage
  let unitUSD, feeUSD, totalUSD;
  if (ui.tradeCurrency === 'TRY') {
    unitUSD = unitInput / fx;
    feeUSD = feeInput / fx;
    totalUSD = totalInput / fx;
  } else if (ui.tradeCurrency === 'EUR') {
    const eurUsd = tradeEurUsd();
    unitUSD = unitInput * eurUsd;
    feeUSD = feeInput * eurUsd;
    totalUSD = totalInput * eurUsd;
  } else {
    unitUSD = unitInput;
    feeUSD = feeInput;
    totalUSD = totalInput;
  }

  if (totalUSD <= 0 && ui.tradeType !== 'DIVIDEND') {
    totalUSD = ui.tradeType === 'BUY' ? (qty * unitUSD + feeUSD) : Math.max(0, qty * unitUSD - feeUSD);
  }

  if (syncCash) {
    const rawAmount = ui.tradeCurrency === 'TRY' ? totalInput : (ui.tradeCurrency === 'EUR' ? totalInput : totalUSD);
    if (ui.tradeType === 'BUY') {
      state.dryPowder[ui.tradeCurrency] = Math.max(0, (state.dryPowder[ui.tradeCurrency] || 0) - rawAmount);
    } else {
      state.dryPowder[ui.tradeCurrency] = (state.dryPowder[ui.tradeCurrency] || 0) + rawAmount;
    }
  }

  state.transactions.unshift({
    id: Date.now().toString(),
    date,
    type: ui.tradeType,
    symbol: ui.selectedAsset.symbol,
    name: ui.selectedAsset.name,
    category: ui.selectedAsset.category,
    qty: ui.tradeType === 'DIVIDEND' ? 0 : qty,
    unitUSD,
    feeUSD,
    totalUSD,
    fxAtTrade: fx,
    tradeCurrency: ui.tradeCurrency,
    platform,
    note,
    tags
  });

  const saved = saveState();
  document.getElementById('tradeQtyInput').value = '';
  document.getElementById('tradeFeeInput').value = '';
  document.getElementById('tradeTotalInput').value = '';
  document.getElementById('tradeNoteInput').value = '';
  if (document.getElementById('tradeTagsInput')) document.getElementById('tradeTagsInput').value = '';
  ui.userEditedPrice = false;
  ui.userEditedFx = false;
  ui.totalDriven = false;
  if (saved) showToast('İşlem Z-Raporuna işlendi');
  switchTab('portfolio');
  renderAll();
}

/* ================= PORTFÖY ANALİTİĞI ================= */
// Canlı fiyat yoksa son işlem fiyatı kullanılır. BIST/TEFAS'ta TL fiyatı sabit kalır,
// böylece fiyatı girilmemiş fon dolar kuruyla birlikte büyümüş görünmez.
function currentPriceUSD(h) {
  const live = state.pricesUSD[h.symbol];
  if (live > 0) return live;
  if (h.category === 'BIST' && h.lastUnitTRY > 0) return h.lastUnitTRY / state.usdTry;
  return h.lastUnitUSD || (h.qty > 0 ? h.costUSD / h.qty : 0);
}

// 1 USD'nin seçili para birimindeki güncel karşılığı
function displayRate() {
  return state.displayCurrency === 'TRY' ? state.usdTry : state.displayCurrency === 'EUR' ? 1 / (state.pricesUSD.EUR || 1) : 1;
}

// İşlem günündeki USD -> seçili para birimi kuru; maliyet bugünkü kurla değil bununla ölçülür
function txDisplayRate(tx) {
  if (state.displayCurrency === 'TRY') return tx.fxAtTrade || state.usdTry;
  if (state.displayCurrency === 'EUR') return 1 / (historicalEurUsd(tx.date) || state.pricesUSD.EUR || 1);
  return 1;
}

// İşlem tutarı, işlem günündeki kurla seçili para biriminde
function txAmount(tx) {
  return tx.totalUSD * txDisplayRate(tx);
}

// Tutar zaten seçili para biriminde
function formatDisplay(val) {
  return state.privacyMode ? formatMoney(0) : formatRawCurrency(isFinite(val) ? val : 0, state.displayCurrency);
}

// Alanların sonundaki D: seçili para birimi (display)
function computePortfolioAnalytics() {
  let realizedPnlD = 0;
  const realizedByMonth = {}; // 'YYYY-MM' -> o ayki satışların kâr/zararı
  let totalDividendsD = 0;
  const map = {};
  let realizedPnlUSD = 0;
  let totalDividendsUSD = 0;
  const ordered = orderedTransactions();
  const nowMs = Date.now();
  const inflation = 1 + (Number(state.inflationAnnualPct) || 0) / 100;

  ordered.forEach(tx => {
    if (!map[tx.symbol]) {
      map[tx.symbol] = {
        symbol: tx.symbol,
        name: tx.name,
        category: tx.category,
        qty: 0,
        costUSD: 0,
        costD: 0,
        dividendsD: 0,
        realizedD: 0,
        netCostD: 0, // maliyet - temettü: yalnızca başabaş fiyatı için
        costInflTRY: 0, // bugünün parasıyla TL maliyet
        dividendsUSD: 0,
        realizedUSD: 0,
        dryPowderQty: 0,
        platforms: {}
      };
    }
    const h = map[tx.symbol];
    const txFx = tx.fxAtTrade || state.usdTry;
    const plat = tx.platform || '';
    if (tx.unitUSD > 0 && tx.type !== 'DIVIDEND') {
      h.lastUnitUSD = tx.unitUSD;
      h.lastUnitTRY = tx.unitUSD * txFx;
    }
    const amtD = txAmount(tx);
    const isDryTagged = (tx.tags || []).some(tg => tg === 'yedek-akce' || tg === 'yedekakce' || tg === 'yedek');
    if (tx.type === 'BUY') {
      h.qty += tx.qty;
      h.costUSD += tx.totalUSD;
      h.costD += amtD;
      h.netCostD += amtD;
      const years = Math.max(0, (nowMs - new Date(tx.date + 'T00:00:00').getTime()) / (365.25 * 86400000));
      h.costInflTRY += tx.totalUSD * txFx * Math.pow(inflation, years);
      if (isDryTagged) h.dryPowderQty += tx.qty;
      if (plat) h.platforms[plat] = (h.platforms[plat] || 0) + tx.qty;
    } else if (tx.type === 'SELL') {
      if (h.qty > 0) {
        const avgUSD = h.costUSD / h.qty;
        const soldQty = Math.min(h.qty, tx.qty);
        const dryRatio = h.qty > 0 ? (h.dryPowderQty / h.qty) : 0;
        const costBasisSold = avgUSD * soldQty;
        // Kayıtta eldekinden fazla satış varsa gelirin yalnızca karşılığı olan kısmını say
        const pnl = tx.totalUSD * (tx.qty > 0 ? soldQty / tx.qty : 0) - costBasisSold;
        h.realizedUSD += pnl;
        const costSoldD = (h.costD / h.qty) * soldQty;
        const pnlD = amtD * (tx.qty > 0 ? soldQty / tx.qty : 0) - costSoldD;
        h.realizedD += pnlD;
        realizedPnlD += pnlD;
        const month = tx.date.slice(0, 7);
        realizedByMonth[month] = (realizedByMonth[month] || 0) + pnlD;
        h.costD -= costSoldD;
        const keep = 1 - soldQty / h.qty;
        h.netCostD *= keep;
        h.costInflTRY *= keep;
        realizedPnlUSD += pnl;
        h.qty -= soldQty;
        h.dryPowderQty = Math.max(0, isDryTagged ? (h.dryPowderQty - soldQty) : (h.dryPowderQty - soldQty * dryRatio));
        h.costUSD -= costBasisSold;
        if (plat && h.platforms[plat]) {
          h.platforms[plat] = Math.max(0, h.platforms[plat] - soldQty);
        }
        // Kurum yazılmadan satıldıysa kurumlardaki toplam eldeki adedi aşmasın
        const placed = Object.values(h.platforms).reduce((s, q) => s + q, 0);
        const fit = placed > h.qty ? Math.max(0, h.qty) / placed : 1;
        Object.keys(h.platforms).forEach(p => {
          h.platforms[p] *= fit;
          if (h.platforms[p] <= 0.000001) delete h.platforms[p];
        });
      }
    } else if (tx.type === 'DIVIDEND') {
      h.dividendsUSD += tx.totalUSD;
      h.dividendsD += amtD;
      totalDividendsD += amtD;
      // Temettü ayrı gelirdir; ortalama maliyeti düşürmez, yoksa kâra iki kez sayılır
      h.netCostD = Math.max(0, h.netCostD - amtD);
      totalDividendsUSD += tx.totalUSD;
    }
  });

  const holdings = Object.values(map).filter(h => h.qty > 0.000001);
  return { holdings, allAssetsMap: map, realizedPnlUSD, totalDividendsUSD, realizedPnlD, realizedByMonth, totalDividendsD, ordered };
}

function getYearlySummary() {
  const months = {};
  const ordered = orderedTransactions();
  ordered.forEach(tx => {
    const y = tx.date.slice(0, 4); // yılı al
    if (!months[y]) months[y] = { buy: 0, sell: 0, div: 0 };
    if (tx.type === 'BUY') months[y].buy += txAmount(tx);
    else if (tx.type === 'SELL') months[y].sell += txAmount(tx);
    else if (tx.type === 'DIVIDEND') months[y].div += txAmount(tx);
  });
  // Yılları sırala (en yeni üstte)
  return Object.entries(months).sort((a, b) => b[0] - a[0]).map(([y, v]) => ({
    year: y,
    buy: v.buy,
    sell: v.sell,
    div: v.div,
    net: v.sell + v.div - v.buy
  }));
}

function syncPrivacyIcon() {
  const icon = document.getElementById('privacyIcon');
  const btn = document.getElementById('btnPrivacyToggle');
  if (!icon) return;
  if (state.privacyMode) {
    icon.innerHTML = '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21"/>';
    if (btn) {
      btn.setAttribute('aria-pressed', 'true');
      btn.classList.add('text-blue-400', 'border-blue-500/40');
      btn.classList.remove('text-slate-300', 'border-[#1e2636]');
    }
  } else {
    icon.innerHTML = '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/>';
    if (btn) {
      btn.setAttribute('aria-pressed', 'false');
      btn.classList.remove('text-blue-400', 'border-blue-500/40');
      btn.classList.add('text-slate-300', 'border-[#1e2636]');
    }
  }
}

function renderAll() {
  document.getElementById('liveRateBadge').textContent = `USD ₺${state.usdTry.toFixed(2)} • EUR ₺${state.eurTry.toFixed(2)}`;
  syncPrivacyIcon();
  checkBackupReminder();

  const { holdings, realizedPnlD, totalDividendsD, ordered } = computePortfolioAnalytics();

  let totalValUSD = 0;
  let totalCostUSD = 0;
  let totalCostD = 0;
  const rateNow = displayRate();
  const catTotals = { US: 0, TOKENIZED: 0, BIST: 0, CRYPTO: 0, METAL: 0, FOREX: 0 };

  holdings.forEach(h => {
    const liveUSD = currentPriceUSD(h);
    h.liveUSD = liveUSD;
    h.valUSD = h.qty * liveUSD;
    h.pnlUSD = h.valUSD - h.costUSD;
    h.realUsdPct = h.costUSD > 0 ? (h.pnlUSD / h.costUSD) * 100 : 0;
    h.pnlD = h.valUSD * rateNow - h.costD;
    h.pnlPct = h.costD > 0 ? (h.pnlD / h.costD) * 100 : 0;
    totalValUSD += h.valUSD;
    totalCostUSD += h.costUSD;
    totalCostD += h.costD;
    h.displayCategory = h.category;
    if (catTotals[h.category] !== undefined) catTotals[h.category] += h.valUSD;
  });

  const totalPnlD = totalValUSD * rateNow - totalCostD;
  const totalPnlPct = totalCostD > 0 ? (totalPnlD / totalCostD) * 100 : 0;

  document.getElementById('totalPortfolioValue').textContent = formatMoney(totalValUSD);
  document.getElementById('totalCostValue').textContent = formatDisplay(totalCostD);

  // Günlük Portföy Değişimi (Bugün +/- tutar ve ağırlıklı %)
  const dailyEl = document.getElementById('dailyChangeBadge');
  if (dailyEl) {
    let dailyDeltaUSD = 0;
    let dailyPrevTotalUSD = 0;
    let dailyCovered = 0;
    holdings.forEach(h => {
      if (!(h.valUSD > 0)) return;
      const ch = state.priceChange[h.symbol];
      if (ch != null && isFinite(ch) && ch > -100) {
        const prevUSD = h.valUSD / (1 + ch / 100);
        dailyDeltaUSD += (h.valUSD - prevUSD);
        dailyPrevTotalUSD += prevUSD;
        dailyCovered++;
      } else {
        dailyPrevTotalUSD += h.valUSD;
      }
    });
    if (holdings.length && dailyCovered > 0 && dailyPrevTotalUSD > 0) {
      const dailyDeltaD = dailyDeltaUSD * rateNow;
      const dailyPct = (dailyDeltaUSD / dailyPrevTotalUSD) * 100;
      const dPos = dailyDeltaD >= 0;
      const dFlat = Math.abs(dailyPct) < 0.005;
      const dCls = dFlat
        ? 'bg-slate-500/10 border-slate-500/25 text-slate-300'
        : dPos
          ? 'bg-emerald-500/10 border-emerald-500/25 text-emerald-400'
          : 'bg-rose-500/10 border-rose-500/25 text-rose-400';
      const arrow = dFlat ? '•' : dPos ? '▲' : '▼';
      const pctStr = `${dPos ? '+' : '-'}%${Math.abs(dailyPct).toFixed(2).replace('.', ',')}`;
      dailyEl.className = `inline-flex items-center gap-1 mono text-[11px] font-semibold px-2 py-0.5 rounded-md border ${dCls}`;
      dailyEl.textContent = `Bugün ${arrow} ${dPos ? '+' : ''}${formatDisplay(dailyDeltaD)} (${pctStr})`;
      dailyEl.title = `Canlı günlük değişim verisi bulunan ${dailyCovered}/${holdings.length} varlık üzerinden hesaplandı`;
    } else {
      dailyEl.className = 'hidden';
    }
  }

  const badge = document.getElementById('totalPnlBadge');
  const pos = totalPnlD >= 0;
  badge.className = `mono font-semibold px-2 py-0.5 rounded ${pos ? 'bg-emerald-500/10 text-emerald-400' : 'bg-rose-500/10 text-rose-400'}`;
  badge.textContent = `${pos ? '+' : ''}${formatDisplay(totalPnlD)} (${pos ? '+' : ''}%${totalPnlPct.toFixed(2)})`;

  // Enflasyondan arındırılmış reel getiri (TCMB / World Bank otomatik yıllık TÜFE)
  const infPct = Number(state.inflationAnnualPct) || 0;
  const infTag = document.getElementById('inflationRateTag');
  if (infTag) {
    const src = state.inflationMeta?.source || 'TÜFE';
    const per = state.inflationMeta?.period ? ` • ${state.inflationMeta.period}` : '';
    infTag.textContent = `(TÜFE %${infPct.toFixed(1)})`;
    const badgeWrap = document.getElementById('realReturnBadge');
    if (badgeWrap) badgeWrap.title = `Otomatik ${src} TÜFE: %${infPct.toFixed(2)}${per}`;
  }
  const realEl = document.getElementById('realReturnText');
  if (realEl) {
    if (totalCostUSD > 0 && ordered.length) {
      // Eldeki her varlığın kalan maliyeti, alındığı günden bugüne enflasyonla büyütülür
      const effBaseTRY = holdings.reduce((s, h) => s + h.costInflTRY, 0);
      const realPct = effBaseTRY > 0 ? ((totalValUSD * state.usdTry - effBaseTRY) / effBaseTRY) * 100 : 0;
      realEl.textContent = `${realPct >= 0 ? '+' : ''}%${realPct.toFixed(1)}`;
      realEl.className = realPct >= 0 ? 'text-emerald-400 font-semibold' : 'text-rose-400 font-semibold';
    } else {
      realEl.textContent = '%0,0';
      realEl.className = 'text-slate-400';
    }
  }

  renderGoalCard(totalValUSD, ordered);

  const rEl = document.getElementById('realizedPnlText');
  rEl.textContent = `${realizedPnlD >= 0 ? '+' : ''}${formatDisplay(realizedPnlD)}`;
  rEl.className = `mono font-semibold mt-0.5 ${realizedPnlD >= 0 ? 'text-emerald-400' : 'text-rose-400'}`;

  const uEl = document.getElementById('unrealizedPnlText');
  uEl.textContent = `${totalPnlD >= 0 ? '+' : ''}${formatDisplay(totalPnlD)}`;
  uEl.className = `mono font-semibold mt-0.5 ${totalPnlD >= 0 ? 'text-emerald-400' : 'text-rose-400'}`;

  document.getElementById('totalDividendsText').textContent = formatDisplay(totalDividendsD);

  const cashDryUSD = (state.dryPowder.USD || 0) + ((state.dryPowder.TRY || 0) / state.usdTry) + ((state.dryPowder.EUR || 0) * state.pricesUSD.EUR);
  const taggedDryHoldings = holdings.filter(h => (h.dryPowderQty || 0) > 0.000001);
  const taggedDryUSD = taggedDryHoldings.reduce((s, h) => s + Math.min(h.qty, h.dryPowderQty) * h.liveUSD, 0);
  const dryUSD = cashDryUSD + taggedDryUSD;
  document.getElementById('dryPowderTotalText').textContent = formatMoney(dryUSD);

  // Yedek akçe panelinde #yedek-akce etiketli enstrümanları canlı listele
  const taggedWrap = document.getElementById('dryPowderTaggedWrap');
  const taggedList = document.getElementById('dryPowderTaggedList');
  const taggedSub = document.getElementById('dryPowderTaggedSubtotal');
  if (taggedWrap && taggedList) {
    if (taggedDryHoldings.length) {
      taggedWrap.classList.remove('hidden');
      if (taggedSub) taggedSub.textContent = formatMoney(taggedDryUSD);
      taggedList.innerHTML = taggedDryHoldings.map(h => {
        const q = Math.min(h.qty, h.dryPowderQty);
        const vUSD = q * h.liveUSD;
        return `
          <div class="flex items-center justify-between gap-2 text-slate-300">
            <span class="truncate"><b class="text-white">${esc(h.symbol)}</b> <span class="text-slate-500 mono">${state.privacyMode ? '•••' : q.toLocaleString('tr-TR', { maximumFractionDigits: 4 })} ad</span></span>
            <span class="mono font-semibold text-emerald-300 shrink-0">${formatMoney(vUSD)}</span>
          </div>
        `;
      }).join('');
    } else {
      taggedWrap.classList.add('hidden');
    }
  }

  // Tek Varlık Konsantrasyon Risk Uyarısı (>%30)
  const warnBox = document.getElementById('concentrationWarning');
  const maxHolding = holdings.reduce((m, h) => (!m || h.valUSD > m.valUSD ? h : m), null);
  if (totalValUSD > 0 && maxHolding && (maxHolding.valUSD / totalValUSD) > 0.30) {
    const share = ((maxHolding.valUSD / totalValUSD) * 100).toFixed(0);
    warnBox.textContent = `⚠ Risk Uyarısı: ${maxHolding.symbol} tek başına portföyün %${share}'ini oluşturuyor (%30 sınırı aşıldı).`;
    warnBox.classList.remove('hidden');
  } else {
    warnBox.classList.add('hidden');
  }

  renderGrowthChart(); // growth.js
  renderAllocation(catTotals, totalValUSD, holdings);
  calculateRebalance(catTotals, totalValUSD);
  renderPlatformSummary(holdings, totalValUSD);
  renderTopMovers(holdings);
  renderHoldingsList(holdings, totalValUSD);
  renderDividendCalendar();
  populateZMonths();
  populateZTags();
  populateZPlatforms();
  renderZReport();
  renderKasa();
  updateTargetSumPreview();
}

function renderPlatformSummary(holdings, totalValUSD) {
  const card = document.getElementById('platformSummaryCard');
  const list = document.getElementById('platformBarsList');
  const resetBtn = document.getElementById('btnResetPlatformFilter');
  if (!card || !list) return;

  const platTotals = {};
  const platAssets = {};
  let hasNamedPlatform = false;

  holdings.forEach(h => {
    const entries = Object.entries(h.platforms || {}).filter(([, q]) => q > 0.000001);
    const assignedQty = entries.reduce((s, [, q]) => s + q, 0);
    if (entries.length) {
      hasNamedPlatform = true;
      entries.forEach(([p, q]) => {
        const ratio = h.qty > 0 ? Math.min(1, q / h.qty) : 0;
        platTotals[p] = (platTotals[p] || 0) + h.valUSD * ratio;
        platAssets[p] = (platAssets[p] || new Set()).add(h.symbol);
      });
      const unassigned = Math.max(0, h.qty - assignedQty);
      if (unassigned > 0.000001 && h.qty > 0) {
        const p = 'Belirtilmedi';
        platTotals[p] = (platTotals[p] || 0) + h.valUSD * (unassigned / h.qty);
        platAssets[p] = (platAssets[p] || new Set()).add(h.symbol);
      }
    } else if (h.valUSD > 0) {
      const p = 'Belirtilmedi';
      platTotals[p] = (platTotals[p] || 0) + h.valUSD;
      platAssets[p] = (platAssets[p] || new Set()).add(h.symbol);
    }
  });

  if (!holdings.length || !hasNamedPlatform) {
    card.classList.add('hidden');
    ui.platformFilter = 'ALL';
    return;
  }

  card.classList.remove('hidden');
  if (ui.platformFilter !== 'ALL' && !platTotals[ui.platformFilter]) ui.platformFilter = 'ALL';
  if (resetBtn) resetBtn.classList.toggle('hidden', ui.platformFilter === 'ALL');

  const sorted = Object.entries(platTotals).sort((a, b) => b[1] - a[1]);
  const colors = ['#3b82f6', '#10b981', '#8b5cf6', '#f59e0b', '#ec4899', '#06b6d4', '#f43f5e'];

  list.innerHTML = sorted.map(([p, valUSD], idx) => {
    const pct = totalValUSD > 0 ? (valUSD / totalValUSD) * 100 : 0;
    const count = platAssets[p] ? platAssets[p].size : 0;
    const active = ui.platformFilter === p;
    const col = colors[idx % colors.length];
    return `
      <button type="button" data-plat="${esc(p)}" class="platform-filter-btn w-full text-left p-2 rounded-xl border transition ${active ? 'bg-blue-600/15 border-blue-500/60' : 'bg-[#0d1117] border-[#1e2636] hover:border-blue-500/40'}">
        <div class="flex items-center justify-between gap-2">
          <div class="flex items-center gap-2 min-w-0">
            <span class="w-2 h-2 rounded-full shrink-0" style="background:${col}"></span>
            <span class="font-semibold text-slate-200 truncate">${esc(p)}</span>
            <span class="text-[10px] text-slate-500 mono">${count} varlık</span>
          </div>
          <div class="mono text-[11px] shrink-0">
            <span class="text-slate-200 font-semibold">${formatMoney(valUSD)}</span>
            <span class="text-slate-400 ml-1">%${pct.toFixed(1)}</span>
          </div>
        </div>
        <div class="h-1.5 mt-1.5 rounded-full bg-[#131822] overflow-hidden">
          <div class="h-full rounded-full" style="width:${Math.min(100, pct)}%; background:${col}"></div>
        </div>
      </button>
    `;
  }).join('');

  list.querySelectorAll('.platform-filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const p = btn.dataset.plat;
      ui.platformFilter = ui.platformFilter === p ? 'ALL' : p;
      renderAll();
    });
  });
}

function renderTopMovers(holdings) {
  const row = document.getElementById('topMoversRow');
  if (!row) return;
  if (!holdings.length) {
    row.classList.add('hidden');
    return;
  }
  const sorted = [...holdings].sort((a, b) => b.pnlPct - a.pnlPct);
  const best = sorted[0];
  const worst = sorted[sorted.length - 1];

  const buildCard = (title, h, accentCls, titleCls) => {
    const pos = h.pnlPct >= 0;
    return `
      <button type="button" data-detail-sym="${esc(h.symbol)}" class="top-mover-btn text-left card p-2.5 sm:p-3 border ${accentCls} hover:border-blue-500/50 transition min-w-0 overflow-hidden">
        <div class="text-[9px] sm:text-[10px] font-semibold uppercase tracking-wider ${titleCls} mb-1.5 truncate">${title}</div>
        <div class="flex items-center gap-2 min-w-0">
          ${buildAssetLogoHTML(h.symbol, h.category, 'w-7 h-7')}
          <div class="min-w-0 flex-1">
            <div class="flex items-baseline justify-between gap-1">
              <span class="text-xs font-bold truncate">${esc(h.symbol.replace('.IS', ''))}</span>
              <span class="text-[11px] mono font-semibold shrink-0 ${pos ? 'text-emerald-400' : 'text-rose-400'}">${pos ? '+' : ''}%${h.pnlPct.toFixed(1)}</span>
            </div>
            <div class="mono text-[10px] truncate ${pos ? 'text-emerald-300/90' : 'text-rose-300/90'}">
              ${pos ? '+' : ''}${formatDisplay(h.pnlD)}
            </div>
          </div>
        </div>
      </button>
    `;
  };

  row.innerHTML = holdings.length === 1
    ? buildCard('En İyi Performans', best, 'border-emerald-500/25', 'text-emerald-400')
    : buildCard('En Çok Kazandıran', best, 'border-emerald-500/25', 'text-emerald-400') +
      buildCard('En Düşük Performans', worst, 'border-rose-500/25', 'text-rose-400');

  row.classList.remove('hidden');
  attachLogoListeners(row);
  row.querySelectorAll('.top-mover-btn').forEach(btn => {
    btn.addEventListener('click', () => openAssetDetailModal(btn.dataset.detailSym));
  });
}

/* ================= KASA: AYLIK YATIRIM BÜTÇESİ ================= */
const KASA_MONTHS = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'];
const KASA_MONTHS_SHORT = ['Oca', 'Şub', 'Mar', 'Nis', 'May', 'Haz', 'Tem', 'Ağu', 'Eyl', 'Eki', 'Kas', 'Ara'];
const KASA_MIN_YEAR = 2000;
const kasaMaxYear = () => new Date().getFullYear() + 10;
const kasaMoney = v => (state.privacyMode ? '₺•••••' : formatRawCurrency(v || 0, 'TRY'));
const kasaYearSum = y => (state.kasa[y] || []).reduce((s, v) => s + (v || 0), 0);

function setKasaValue(year, month, val) {
  const arr = state.kasa[year] ? [...state.kasa[year]] : new Array(12).fill(null);
  arr[month] = val > 0 && isFinite(val) ? Math.round(val * 100) / 100 : null;
  if (arr.some(v => v != null)) state.kasa[year] = arr;
  else delete state.kasa[year];
}

function renderKasa() {
  const grid = document.getElementById('kasaMonthGrid');
  if (!grid) return;
  const nowY = new Date().getFullYear();
  if (!ui.kasaYear) ui.kasaYear = nowY;
  const y = ui.kasaYear;
  const arr = state.kasa[y] || [];
  const curM = y === nowY ? new Date().getMonth() : -1;
  const sig = `${y}|${curM}|${state.privacyMode}|${JSON.stringify(arr)}`;
  // Yazılırken otomatik yenileme kutuları yeniden çizip imleci kaybettirmesin
  if (grid._sig !== sig && !grid.contains(document.activeElement)) {
    grid._sig = sig;
    grid.innerHTML = KASA_MONTHS_SHORT.map((name, i) => {
      const cur = i === curM;
      const hasVal = !state.privacyMode && !!arr[i];
      return `
      <div class="rounded-lg px-2 py-1.5 border min-w-0 transition focus-within:border-blue-500/70 focus-within:bg-[#0d1424] ${cur ? 'border-blue-500/45 bg-blue-500/5' : hasVal ? 'border-emerald-500/25 bg-[#0d1117]' : 'border-[#1e2636] bg-[#0d1117]'}">
        <label for="kasaM${i}" class="flex items-center justify-between text-[10px] leading-none ${cur ? 'text-blue-300 font-semibold' : 'text-slate-400'}">
          <span>${name}</span>${cur ? '<span class="w-1.5 h-1.5 rounded-full bg-blue-400 shrink-0" title="Bu ay"></span>' : ''}
        </label>
        <input id="kasaM${i}" data-kasa-m="${i}" type="text" inputmode="decimal" autocomplete="off" enterkeyhint="${i < 11 ? 'next' : 'done'}"
          ${state.privacyMode ? 'disabled placeholder="•••"' : 'placeholder="0"'}
          value="${hasVal ? numToInput(arr[i], 2) : ''}"
          class="kasa-input w-full mt-1 mono text-xs font-semibold text-right text-slate-100 placeholder-slate-600" />
      </div>`;
    }).join('');
  }
  renderKasaTotals();
}

function renderKasaTotals() {
  const y = ui.kasaYear || new Date().getFullYear();
  const arr = state.kasa[y] || [];
  const vals = arr.map(v => v || 0);
  const total = vals.reduce((s, v) => s + v, 0);
  const filled = vals.filter(v => v > 0).length;
  let maxI = -1;
  vals.forEach((v, i) => { if (v > 0 && (maxI < 0 || v > vals[maxI])) maxI = i; });

  const $ = id => document.getElementById(id);
  $('kasaYearLabel').textContent = String(y);
  $('kasaYearTotal').textContent = kasaMoney(total);
  $('kasaAvgText').textContent = kasaMoney(filled ? total / filled : 0);
  $('kasaMaxLabel').textContent = maxI >= 0 ? `En Yüksek: ${KASA_MONTHS[maxI]}` : 'En Yüksek Ay';
  $('kasaMaxText').textContent = maxI >= 0 ? kasaMoney(vals[maxI]) : '—';
  $('kasaFilledText').textContent = `${filled}/12`;
  $('kasaPrevYear').disabled = y <= KASA_MIN_YEAR;
  $('kasaNextYear').disabled = y >= kasaMaxYear();

  const years = Object.keys(state.kasa).map(Number);
  $('kasaGrandTotal').textContent = kasaMoney(years.reduce((s, yr) => s + kasaYearSum(yr), 0));

  const txByYear = Object.fromEntries(getYearlySummary().map(r => [Number(r.year), r]));
  const txYears = Object.keys(txByYear).map(Number);
  const list = $('kasaYearList');
  const shown = [...new Set([...years, ...txYears, y])].sort((a, b) => b - a);
  const maxYear = Math.max(1, ...shown.map(kasaYearSum));
  list.innerHTML = shown.map(yr => {
    const sum = kasaYearSum(yr);
    const months = (state.kasa[yr] || []).filter(v => v > 0).length;
    const prev = kasaYearSum(yr - 1);
    const chg = prev > 0 && sum > 0 ? (sum / prev - 1) * 100 : null;
    const sel = yr === y;
    const txY = txByYear[yr];
    const chgHtml = chg == null ? ''
      : `<span class="${chg >= 0 ? 'text-emerald-400' : 'text-rose-400'}">${chg >= 0 ? '▲ +' : '▼ -'}%${Math.abs(chg).toLocaleString('tr-TR', { maximumFractionDigits: 1 })}</span>`;
    const txStrip = txY ? `
      <div class="grid grid-cols-3 gap-1 pt-1.5 mt-1.5 border-t border-[#1e2636]/80 text-[10px] mono">
        <div class="min-w-0">
          <div class="text-[9px] text-slate-500">Yatırılan</div>
          <div class="text-slate-100 font-semibold truncate">${txY.buy > 0 ? formatDisplay(txY.buy) : '–'}</div>
        </div>
        <div class="min-w-0 text-center">
          <div class="text-[9px] text-slate-500">Satış</div>
          <div class="${txY.sell > 0 ? 'text-sky-300 font-semibold' : 'text-slate-500'} truncate">${txY.sell > 0 ? formatDisplay(txY.sell) : '–'}</div>
        </div>
        <div class="min-w-0 text-right">
          <div class="text-[9px] text-slate-500">Temettü</div>
          <div class="${txY.div > 0 ? 'text-amber-400 font-semibold' : 'text-slate-500'} truncate">${txY.div > 0 ? formatDisplay(txY.div) : '–'}</div>
        </div>
      </div>` : '';
    return `
      <button type="button" data-kasa-year="${yr}" class="w-full text-left rounded-xl border px-3 py-2 transition ${sel ? 'border-blue-500/50 bg-blue-500/5' : 'border-[#1e2636] bg-[#0d1117] hover:border-blue-500/30'}">
        <div class="flex items-center justify-between gap-2">
          <span class="mono font-bold ${sel ? 'text-blue-300' : 'text-slate-200'}">${yr}</span>
          <div class="flex items-center gap-1.5 mono">
            <span class="text-[10px] text-slate-500">Kasa</span>
            <span class="font-semibold ${sum > 0 ? 'text-emerald-300' : 'text-slate-500'}">${kasaMoney(sum)}</span>
          </div>
        </div>
        <div class="flex items-center justify-between gap-2 text-[10px] text-slate-400 mt-0.5 mono">
          <span class="truncate">${months ? `${months} ay • Ort. ${kasaMoney(sum / months)}` : 'Kasa girişi yok'}</span>
          ${chgHtml}
        </div>
        ${sum > 0 ? `<div class="h-1.5 mt-1.5 rounded-full bg-[#131822] border border-[#1e2636] overflow-hidden">
          <div class="h-full rounded-full bg-gradient-to-r from-blue-500 to-emerald-400" style="width:${Math.max(2, (sum / maxYear) * 100)}%"></div>
        </div>` : ''}
        ${txStrip}
      </button>`;
  }).join('');
}

function bindKasaEvents() {
  const grid = document.getElementById('kasaMonthGrid');
  if (!grid) return;
  const changeYear = y => {
    if (grid.contains(document.activeElement)) document.activeElement.blur();
    const nowY = new Date().getFullYear();
    ui.kasaYear = Math.min(kasaMaxYear(), Math.max(KASA_MIN_YEAR, y || nowY));
    renderKasa();
  };
  document.getElementById('kasaPrevYear').addEventListener('click', () => changeYear((ui.kasaYear || 0) - 1));
  document.getElementById('kasaNextYear').addEventListener('click', () => changeYear((ui.kasaYear || 0) + 1));
  document.getElementById('kasaYearList').addEventListener('click', e => {
    const b = e.target.closest('[data-kasa-year]');
    if (b) changeYear(Number(b.dataset.kasaYear));
  });
  // Yazıldıkça hem toplamlar güncellenir hem kaydedilir (mobilde veri kaybı olmaz)
  grid.addEventListener('input', e => {
    const inp = e.target.closest('[data-kasa-m]');
    if (!inp || state.privacyMode) return;
    setKasaValue(ui.kasaYear, Number(inp.dataset.kasaM), parseLocaleNum(inp.value));
    saveState();
    renderKasaTotals();
  });
  grid.addEventListener('change', e => {
    const inp = e.target.closest('[data-kasa-m]');
    if (!inp || state.privacyMode) return;
    const m = Number(inp.dataset.kasaM);
    setKasaValue(ui.kasaYear, m, parseLocaleNum(inp.value));
    const v = state.kasa[ui.kasaYear]?.[m];
    inp.value = v ? numToInput(v, 2) : '';
    saveState();
    renderKasaTotals();
  });
  grid.addEventListener('keydown', e => {
    const inp = e.target.closest('[data-kasa-m]');
    if (!inp || e.key !== 'Enter') return;
    e.preventDefault();
    const next = document.getElementById(`kasaM${Number(inp.dataset.kasaM) + 1}`);
    if (next) next.focus(); else inp.blur();
  });
  grid.addEventListener('focusout', () => {
    // Son kutudan çıkılınca bekleyen yeniden çizimi yap
    setTimeout(() => { if (!grid.contains(document.activeElement)) renderKasa(); }, 0);
  });
}

function renderGoalCard(totalValUSD, orderedTxs) {
  const g = state.goal || { title: 'Finansal Özgürlük', amount: 1000000, currency: 'TRY' };
  const goalUSD = g.currency === 'TRY' ? (g.amount / state.usdTry)
    : g.currency === 'EUR' ? (g.amount * (state.pricesUSD.EUR || 1)) : g.amount;
  const pct = goalUSD > 0 ? Math.min(100, (totalValUSD / goalUSD) * 100) : 0;
  const remUSD = Math.max(0, goalUSD - totalValUSD);

  const nameEl = document.getElementById('goalNameBadge');
  if (!nameEl) return;
  nameEl.textContent = g.title || 'Portföy Hedefi';
  document.getElementById('goalProgressPct').textContent = `%${pct.toFixed(1)}`;
  document.getElementById('goalProgressBar').style.width = `${pct.toFixed(1)}%`;
  document.getElementById('goalTargetSummary').textContent = `${formatMoney(totalValUSD, g.currency)} / ${formatMoney(goalUSD, g.currency)}`;
  document.getElementById('goalRemainingText').textContent = remUSD <= 0 ? 'Hedefe ulaşıldı!' : `Kalan: ${formatMoney(remUSD, g.currency)}`;

  // Ortalama aylık net alım üzerinden tahmini süre
  const etaEl = document.getElementById('goalEtaText');
  if (remUSD <= 0) {
    etaEl.textContent = 'Tebrikler';
  } else {
    // Son 6 takvim ayının net alımı; işlemsiz aylar da ortalamaya girer
    const now = new Date();
    const first = orderedTxs[0]?.date;
    const span = first ? Math.max(1, Math.min(6, (now.getFullYear() - +first.slice(0, 4)) * 12 + now.getMonth() + 1 - +first.slice(5, 7) + 1)) : 1;
    const windowStart = localDateStr(new Date(now.getFullYear(), now.getMonth() - span + 1, 1));
    const netBuyUSD = orderedTxs.filter(t => t.date >= windowStart)
      .reduce((s, t) => s + (t.type === 'BUY' ? t.totalUSD : t.type === 'SELL' ? -t.totalUSD : 0), 0);
    const avgMonthlyBuyUSD = netBuyUSD / span;
    if (avgMonthlyBuyUSD > 0) {
      const months = Math.ceil(remUSD / avgMonthlyBuyUSD);
      etaEl.textContent = months >= 12 ? `~${(months / 12).toFixed(1)} yıl (${months} ay)` : `~${months} ay`;
    } else {
      etaEl.textContent = orderedTxs.length ? 'Son aylarda net alım yok' : 'Tahmini süre için işlem ekleyin';
    }
  }
}

/* ================= KATEGORİ TANIMLARI ================= */
const CAT_KEYS = ['US', 'TOKENIZED', 'BIST', 'CRYPTO', 'METAL', 'FOREX'];
const CAT_META = {
  US:        { label: 'ABD Hisse / ETF',        short: 'ABD Hisse / ETF',        color: '#3b82f6' },
  TOKENIZED: { label: 'Tokenize Hisse / ETF',   short: 'Tokenize Hisse / ETF',   color: '#06b6d4' },
  BIST:      { label: 'BİST Hisse / TEFAS Fon', short: 'BİST Hisse / TEFAS Fon', color: '#ec4899' },
  CRYPTO:    { label: 'Kripto',                 short: 'Kripto',                 color: '#8b5cf6' },
  METAL:     { label: 'Kıymetli Madenler',      short: 'Kıymetli Madenler',      color: '#f59e0b' },
  FOREX:     { label: 'Döviz',                  short: 'Döviz',                  color: '#10b981' }
};
const ALLOC_FRIENDLY_NAMES = {
  GAU: 'Gram Altın',
  XAU: 'Ons Altın',
  XAG: 'Gram Gümüş',
  XPT: 'Platin',
  XPD: 'Paladyum',
  USD: 'Amerikan Doları',
  EUR: 'Euro',
  GBP: 'İngiliz Sterlini',
  CHF: 'İsviçre Frangı'
};
const ASSET_PALETTE = ['#3b82f6', '#8b5cf6', '#ec4899', '#f59e0b', '#10b981', '#06b6d4', '#f43f5e', '#64748b'];

function hexA(hex, a) {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${a})`;
}

function renderAllocation(catTotals, totalValUSD, holdings = []) {
  const mode = ui.allocMode || 'CAT';
  document.querySelectorAll('.alloc-mode-btn').forEach(b => {
    b.className = b.dataset.allocMode === mode
      ? 'alloc-mode-btn px-3 py-1 rounded-md bg-blue-600 text-white'
      : 'alloc-mode-btn px-3 py-1 rounded-md text-slate-400 hover:text-white';
  });

  // Dilimleri hazırla
  let slices;
  if (mode === 'CAT') {
    slices = CAT_KEYS
      .filter(k => (catTotals[k] || 0) > 0)
      .map(k => ({
        key: k, label: CAT_META[k].label, color: CAT_META[k].color,
        valUSD: catTotals[k] || 0, target: state.targetWeights[k] || 0
      }));
  } else {
    const sorted = [...holdings].sort((a, b) => b.valUSD - a.valUSD);
    const top = sorted.slice(0, 7);
    const rest = sorted.slice(7).reduce((s, h) => s + h.valUSD, 0);
    slices = top.map((h, i) => {
      const cleanSym = h.symbol.replace('.IS', '');
      const friendly = ALLOC_FRIENDLY_NAMES[cleanSym];
      const label = (h.category === 'METAL' || h.category === 'FOREX')
        ? (friendly || h.name || cleanSym)
        : cleanSym;
      const effCat = h.displayCategory || h.category;
      const catMeta = CAT_META[effCat];
      return {
        key: h.symbol,
        label,
        sub: h.name,
        catShort: catMeta ? catMeta.short : '',
        catColor: catMeta ? catMeta.color : '#64748b',
        color: ASSET_PALETTE[i],
        valUSD: h.valUSD,
        symbol: h.symbol,
        category: effCat
      };
    });
    if (rest > 0) slices.push({ key: 'OTHER', label: 'Diğer', color: ASSET_PALETTE[7], valUSD: rest });
  }
  slices.forEach(s => (s.pct = totalValUSD > 0 ? (s.valUSD / totalValUSD) * 100 : 0));
  const hasData = totalValUSD > 0 && slices.length > 0;

  // Merkez yazısı
  const setCenter = (label, value, sub) => {
    document.getElementById('allocCenterLabel').textContent = label;
    document.getElementById('allocCenterValue').textContent = value;
    document.getElementById('allocCenterSub').textContent = sub;
  };
  const resetCenter = () => setCenter('Toplam', formatMoney(totalValUSD), `${holdings.length} varlık`);
  resetCenter();
  document.getElementById('allocRingHint').classList.toggle('hidden', mode !== 'CAT' || !hasData);

  const canvas = document.getElementById('allocationChart');
  if (canvas && typeof Chart !== 'undefined') {
    if (ui.allocChart) ui.allocChart.destroy();
    const shape = `${mode}|${hasData ? slices.map(s => s.key).join() : ''}`;
    const sameShape = ui.allocShape === shape;
    ui.allocShape = shape;
    const datasets = [{
      data: hasData ? slices.map(s => s.valUSD) : [1],
      backgroundColor: hasData ? slices.map(s => s.color) : ['#1e2636'],
      hoverBackgroundColor: hasData ? slices.map(s => s.color) : ['#1e2636'],
      borderColor: '#131822', borderWidth: 3, borderRadius: 6, hoverOffset: 8, weight: 3
    }];
    if (mode === 'CAT' && hasData) {
      datasets.push({
        data: slices.map(s => s.target || 0.0001),
        backgroundColor: slices.map(s => hexA(s.color, 0.35)),
        hoverBackgroundColor: slices.map(s => hexA(s.color, 0.55)),
        borderColor: '#131822', borderWidth: 2, borderRadius: 4, weight: 1
      });
    }
    ui.allocChart = new Chart(canvas.getContext('2d'), {
      type: 'doughnut',
      data: { labels: hasData ? slices.map(s => s.label) : ['Boş'], datasets },
      options: {
        cutout: '62%',
        responsive: true,
        maintainAspectRatio: false,
        animation: sameShape ? false : { animateRotate: true, duration: 600 }, // otomatik yenilemede baştan dönmesin
        layout: { padding: 8 },
        plugins: { legend: { display: false }, tooltip: { enabled: false } },
        onHover: (evt, els) => {
          if (!hasData || !els.length) return resetCenter();
          const { datasetIndex, index } = els[0];
          const s = slices[index];
          if (datasetIndex === 1) setCenter(`${s.label} hedef`, `%${s.target}`, `Mevcut %${s.pct.toFixed(1)}`);
          else setCenter(s.label, formatMoney(s.valUSD), `%${s.pct.toFixed(1)}`);
        }
      }
    });
    canvas.onmouseleave = resetCenter;
  }

  // Lejant: ilerleme çubuğu + hedef işaretçisi + sapma
  const legend = document.getElementById('allocationLegend');
  if (!slices.length) {
    legend.innerHTML = '<div class="text-center text-[11px] text-slate-500">Henüz varlık yok</div>';
    return;
  }
  legend.innerHTML = slices.map(s => {
    let devHtml = '';
    let marker = '';
    if (mode === 'CAT') {
      const dev = s.pct - s.target;
      const cls = Math.abs(dev) <= 3 ? 'bg-emerald-500/15 text-emerald-400'
        : dev > 0 ? 'bg-amber-500/15 text-amber-400' : 'bg-sky-500/15 text-sky-400';
      const txt = Math.abs(dev) <= 3 ? 'Dengede' : `${dev > 0 ? '+' : ''}${dev.toFixed(0)} puan`;
      devHtml = hasData ? `<span class="text-[9px] px-1.5 py-0.5 rounded ${cls} font-semibold whitespace-nowrap shrink-0">${txt}</span>` : '';
      marker = `<span class="absolute top-1/2 -translate-y-1/2 w-0.5 h-3 rounded bg-white/80" style="left:calc(${Math.min(100, s.target)}% - 1px)" title="Hedef %${s.target}"></span>`;
    } else if (s.catShort) {
      devHtml = `<span class="text-[9px] px-1.5 py-0.5 rounded font-semibold shrink-0" style="background:${hexA(s.catColor, 0.14)}; color:${s.catColor}">${s.catShort}</span>`;
    }
    return `
      <div class="${s.symbol ? 'alloc-asset-row cursor-pointer' : ''}" ${s.symbol ? `data-detail-sym="${esc(s.symbol)}"` : ''}>
        <div class="flex items-center justify-between gap-1.5">
          <div class="flex items-center gap-1.5 min-w-0">
            <span class="w-2.5 h-2.5 rounded-sm shrink-0" style="background:${s.color}"></span>
            <span class="text-[11px] sm:text-xs text-slate-200 font-medium truncate">${esc(s.label)}</span>
            ${devHtml}
          </div>
          <div class="mono text-[10.5px] sm:text-[11px] shrink-0 text-right">
            <span class="text-slate-400">${formatMoney(s.valUSD)}</span>
            <span class="font-semibold text-slate-100 ml-1">%${s.pct.toFixed(1)}</span>
            ${mode === 'CAT' ? `<span class="text-slate-500">/ %${s.target}</span>` : ''}
          </div>
        </div>
        <div class="relative h-1.5 mt-1.5 rounded-full bg-[#0d1117] border border-[#1e2636]">
          <div class="h-full rounded-full transition-all duration-500" style="width:${Math.min(100, s.pct)}%; background:linear-gradient(90deg, ${hexA(s.color, 0.6)}, ${s.color})"></div>
          ${marker}
        </div>
      </div>
    `;
  }).join('');
  legend.querySelectorAll('.alloc-asset-row').forEach(r => r.addEventListener('click', () => openAssetDetailModal(r.dataset.detailSym)));
}

function calculateRebalance(catTotals, totalValUSD) {
  const out = document.getElementById('rebalanceOutput');
  if (!out) return;
  const rawAdd = parseLocaleNum(document.getElementById('rebalanceAmountInput').value);
  const addCurr = document.getElementById('rebalanceCurrSelect').value;
  let addUSD;
  if (addCurr === 'TRY') addUSD = rawAdd / state.usdTry;
  else if (addCurr === 'EUR') addUSD = rawAdd * state.pricesUSD.EUR;
  else addUSD = rawAdd;

  if (addUSD <= 0) {
    out.innerHTML = '<div class="text-[11px] text-slate-400">Eklenecek tutarı girdiğinizde hedef ağırlıklara ulaşmak için alım önerisi hesaplanır.</div>';
    return;
  }

  const futureTotalUSD = totalValUSD + addUSD;
  const keys = CAT_KEYS;
  const names = Object.fromEntries(CAT_KEYS.map(k => [k, CAT_META[k].label]));

  // Eski kayıtlarda toplam 100 olmayabilir; oranları koruyarak hesapla
  const weightSum = keys.reduce((s, k) => s + (state.targetWeights[k] || 0), 0) || 1;
  const deficits = keys.map(k => {
    const targetUSD = futureTotalUSD * ((state.targetWeights[k] || 0) / weightSum);
    const needUSD = Math.max(0, targetUSD - (catTotals[k] || 0));
    return { k, name: names[k], needUSD };
  });

  const totalNeed = deficits.reduce((s, d) => s + d.needUSD, 0);
  out.innerHTML = deficits.map(d => {
    const allocUSD = totalNeed > 0 ? (d.needUSD / totalNeed) * addUSD : 0;
    let shown;
    if (addCurr === 'TRY') shown = allocUSD * state.usdTry;
    else if (addCurr === 'EUR') shown = allocUSD / state.pricesUSD.EUR;
    else shown = allocUSD;
    return `
      <div class="flex items-center justify-between text-[11px]">
        <span class="text-slate-300">${d.name}</span>
        <span class="mono font-bold ${allocUSD > 0 ? 'text-emerald-400' : 'text-slate-500'}">
          +${formatRawCurrency(shown, addCurr)}
        </span>
      </div>
    `;
  }).join('');
}

function renderHoldingsList(holdings, totalValUSD) {
  const list = document.getElementById('holdingsList');
  let filtered = ui.categoryFilter === 'ALL'
    ? [...holdings]
    : holdings.filter(h => (h.displayCategory || h.category) === ui.categoryFilter);
  if (ui.platformFilter && ui.platformFilter !== 'ALL') {
    filtered = filtered.filter(h => {
      const plats = Object.keys(h.platforms || {});
      if (ui.platformFilter === 'Belirtilmedi') return h.qty - Object.values(h.platforms || {}).reduce((s, q) => s + q, 0) > 0.000001;
      return plats.includes(ui.platformFilter);
    });
  }

  if (ui.sortBy === 'VALUE') filtered.sort((a, b) => b.valUSD - a.valUSD);
  else if (ui.sortBy === 'PNL') filtered.sort((a, b) => b.pnlPct - a.pnlPct);
  else if (ui.sortBy === 'ALPHA') filtered.sort((a, b) => a.symbol.localeCompare(b.symbol));

  if (!filtered.length) {
    list.innerHTML = `
      <div class="card p-6 text-center space-y-2">
        <div class="text-sm font-medium text-slate-300">${holdings.length ? 'Bu filtrede varlık yok' : 'Henüz kayıtlı varlık yok'}</div>
        <p class="text-xs text-slate-400">${holdings.length ? 'Tümünü görmek için filtreyi kaldır.' : 'Alt menüden <b>Ekle</b> sekmesine geçerek ilk alımını ekleyebilirsin.'}</p>
      </div>
    `;
    return;
  }

  list.innerHTML = filtered.map(h => {
    const pos = h.pnlD >= 0;
    const avgD = h.qty > 0 ? h.costD / h.qty : 0;
    const weightPct = totalValUSD > 0 ? ((h.valUSD / totalValUSD) * 100).toFixed(0) : 0;
    const change = state.priceChange[h.symbol];
    const alertObj = state.alerts[h.symbol] || {};
    let alertBadge = '';
    if (alertObj.buy && h.liveUSD <= alertObj.buy) {
      alertBadge = `<span class="text-[9px] px-1.5 py-0.5 rounded bg-blue-500/20 text-blue-300 font-semibold">FIRSAT</span>`;
    } else if (alertObj.sell && h.liveUSD >= alertObj.sell) {
      alertBadge = `<span class="text-[9px] px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300 font-semibold">HEDEF</span>`;
    }
    let changeHtml = '';
    if (change != null) {
      changeHtml = `<span class="text-[10px] mono ${change >= 0 ? 'change-up' : 'change-down'} ml-1">${change >= 0 ? '+' : ''}${change.toFixed(2)}%</span>`;
    }
    const platNames = Object.keys(h.platforms || {});
    const platBadge = platNames.length
      ? `<span class="text-[9px] px-1.5 py-0.5 rounded bg-indigo-500/15 border border-indigo-500/30 text-indigo-300 font-medium">${esc(platNames.join(' + '))}</span>`
      : '';
    const dryBadge = (h.dryPowderQty || 0) > 0.000001
      ? `<span class="text-[9px] px-1.5 py-0.5 rounded bg-emerald-500/15 border border-emerald-500/35 text-emerald-300 font-semibold">YEDEK AKÇE</span>`
      : '';

    return `
      <button type="button" data-detail-sym="${esc(h.symbol)}" class="holding-card-btn w-full text-left card p-3 sm:p-3.5 flex items-center justify-between gap-2 hover:border-blue-500/40 transition">
        <div class="flex items-center gap-2.5 sm:gap-3 min-w-0 flex-1">
          ${buildAssetLogoHTML(h.symbol, h.category, 'w-9 h-9 sm:w-10 sm:h-10')}
          <div class="min-w-0">
            <div class="flex items-center gap-1 flex-wrap">
              <span class="font-bold text-sm">${esc(h.symbol)}</span>
              <span class="text-[10px] px-1.5 py-0.5 rounded bg-[#0d1117] text-slate-400 mono">%${weightPct}</span>
              ${platBadge}
              ${dryBadge}
              ${alertBadge}
              ${changeHtml}
            </div>
            <div class="text-[11px] text-slate-400 mt-0.5 mono truncate">
              ${state.privacyMode ? '•••' : h.qty.toLocaleString('tr-TR', { maximumFractionDigits: 4 })} ad • Ort: ${formatDisplay(avgD)}
            </div>
          </div>
        </div>
        <div class="text-right shrink-0">
          <div class="font-bold text-sm mono">${formatMoney(h.valUSD)}</div>
          <div class="text-[11px] mono font-semibold ${pos ? 'text-emerald-400' : 'text-rose-400'}">
            ${pos ? '+' : ''}${formatDisplay(h.pnlD)} (${pos ? '+' : ''}%${h.pnlPct.toFixed(1)})
          </div>
          ${state.displayCurrency !== 'USD' ? `<div class="text-[10px] mono text-slate-400">Dolar bazında: ${h.realUsdPct >= 0 ? '+' : ''}%${h.realUsdPct.toFixed(1)}</div>` : ''}
        </div>
      </button>
    `;
  }).join('');
  attachLogoListeners(list);
}

/* ================= 12 AYLIK TEMETTÜ TAKVİMİ ================= */
function renderDividendCalendar() {
  const grid = document.getElementById('dividendMonthsGrid');
  if (!grid) return;
  const monthNames = ['Oca', 'Şub', 'Mar', 'Nis', 'May', 'Haz', 'Tem', 'Ağu', 'Eyl', 'Eki', 'Kas', 'Ara'];
  const monthly = new Array(12).fill(0);

  const now = new Date();
  const from = localDateStr(new Date(now.getFullYear(), now.getMonth() - 11, 1));
  const until = localDateStr(new Date(now.getFullYear(), now.getMonth() + 1, 0));
  state.transactions.filter(t => t.type === 'DIVIDEND' && t.date >= from && t.date <= until).forEach(t => {
    const m = parseInt(t.date.slice(5, 7), 10) - 1;
    if (m >= 0 && m < 12) monthly[m] += txAmount(t);
  });

  const totalYear = monthly.reduce((s, v) => s + v, 0);
  document.getElementById('annualDivProjText').textContent = `Son 12 Ay: ${formatDisplay(totalYear)}`;

  grid.innerHTML = monthNames.map((name, i) => {
    const val = monthly[i];
    const active = val > 0;
    return `
      <div class="p-1.5 rounded-lg border ${active ? 'bg-amber-500/10 border-amber-500/30 text-amber-300' : 'bg-[#0d1117] border-[#1e2636] text-slate-500'}">
        <div>${name}</div>
        <div class="font-bold mt-0.5 truncate">${active ? formatDisplay(val) : '-'}</div>
      </div>
    `;
  }).join('');
}

/* ================= VARLIK DETAY MODALI & VARLIK GRAFİĞI ================= */
async function loadAssetChart(symbol, range, category) {
  const canvas = document.getElementById('assetPriceChart');
  const info = document.getElementById('assetChartInfo');
  if (!canvas) return;
  info.textContent = 'Veri çekiliyor...';
  const seq = ui.assetChartSeq = (ui.assetChartSeq || 0) + 1;
  if (ui.assetChart) { ui.assetChart.destroy(); ui.assetChart = null; }
  try {
    const cat = category || ui.activeDetailCategory;
    const data = await fetchAssetHistory(symbol, range, cat);
    if (seq !== ui.assetChartSeq) return; // başka varlık/aralık seçildi
    if (!data || !data.points.length) {
      info.textContent = 'Grafik verisi bulunamadı.';
      return;
    }
    const labels = data.points.map(p => new Date(p.t).toLocaleDateString('tr-TR', { day: 'numeric', month: 'short' }));
    const mult = (symbol === 'USD' && cat === 'FOREX') ? 1 : displayRate();
    const currSym = (symbol === 'USD' && cat === 'FOREX') ? '₺' : ({ TRY: '₺', USD: '$', EUR: '€' }[state.displayCurrency] || '$');
    const values = data.points.map(p => p.y * mult);

    if (ui.assetChart) ui.assetChart.destroy();
    ui.assetChart = new Chart(canvas.getContext('2d'), {
      type: 'line',
      data: {
        labels,
        datasets: [{
          label: symbol,
          data: values,
          borderColor: '#3b82f6',
          backgroundColor: 'rgba(59, 130, 246, 0.1)',
          fill: true,
          tension: 0.3,
          pointRadius: 0,
          borderWidth: 2
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        animation: false,
        plugins: {
          legend: { display: false },
          tooltip: { callbacks: { label: ctx => `${currSym}${priceToInput(ctx.parsed.y)}` } }
        },
        scales: {
          x: { grid: { display: false }, ticks: { color: '#64748b', font: { size: 9 } } },
          y: { grid: { color: '#1e2636' }, ticks: { color: '#64748b', font: { size: 9 }, callback: v => `${currSym}${Number(v).toLocaleString('tr-TR', { maximumFractionDigits: 2 })}` } }
        }
      }
    });
    info.textContent = '';
  } catch (e) {
    if (seq === ui.assetChartSeq) info.textContent = 'Grafik yüklenemedi.';
  }
}

function openAssetDetailModal(symbol) {
  ui.activeDetailSymbol = symbol;
  ui.activeDetailTf = '1mo';
  const { allAssetsMap } = computePortfolioAnalytics();
  const item = allAssetsMap[symbol];
  if (!item) return;
  ui.activeDetailCategory = item.category;

  const logoWrap = document.getElementById('detailModalLogo');
  logoWrap.innerHTML = buildAssetLogoHTML(symbol, item.category, 'w-9 h-9');
  attachLogoListeners(logoWrap);

  document.getElementById('detailModalTitle').textContent = symbol;
  document.getElementById('detailModalSub').textContent = item.name;

  document.getElementById('detailBreakEven').textContent = formatDisplay(item.qty > 0 ? item.netCostD / item.qty : 0);
  document.getElementById('detailDividends').textContent = formatDisplay(item.dividendsD);

  const liveUSD = currentPriceUSD(item);
  // Realized / Unrealized per asset
  document.getElementById('detailRealized').textContent = formatDisplay(item.realizedD);
  document.getElementById('detailRealized').className = `mono ${item.realizedD >= 0 ? 'text-emerald-400' : 'text-rose-400'}`;
  const assetUnrealized = item.qty * liveUSD * displayRate() - item.costD;
  document.getElementById('detailUnrealized').textContent = formatDisplay(assetUnrealized);
  document.getElementById('detailUnrealized').className = `mono ${assetUnrealized >= 0 ? 'text-emerald-400' : 'text-rose-400'}`;

  const change = state.priceChange[symbol];
  document.getElementById('detailLivePrice').textContent = formatMoney(liveUSD);
  const srcEl = document.getElementById('detailPriceSource');
  if (srcEl) srcEl.textContent = (state.priceSource && state.priceSource[symbol]) || (item.category === 'BIST' && !symbol.endsWith('.IS') ? 'TEFAS / Manuel' : 'Canlı');
  const manCurrEl = document.getElementById('manualPriceCurrLabel');
  if (manCurrEl) manCurrEl.textContent = state.displayCurrency === 'TRY' ? '₺' : state.displayCurrency === 'EUR' ? '€' : '$';
  const manInp = document.getElementById('detailManualPriceInput');
  if (manInp) manInp.value = '';
  document.getElementById('detailLiveChange').textContent = change == null ? '--%' : (change >= 0 ? '+' : '') + change.toFixed(2) + '%';
  document.getElementById('detailLiveChange').className = `font-bold mono mt-0.5 ${change == null ? 'text-slate-500' : change >= 0 ? 'change-up' : 'change-down'}`;

  document.getElementById('simAddQtyInput').value = '';
  document.getElementById('simAddPriceInput').value = priceToInput(liveUSD * displayRate());
  const simSym = { TRY: '₺', USD: '$', EUR: '€' }[state.displayCurrency];
  document.getElementById('simTitle').textContent = `Kademeli Alım Simülatörü (${simSym})`;
  document.getElementById('simPriceLabel').textContent = `Alım Fiyatı (${simSym})`;
  updateAveragingSimulator();

  // Asset chart
  const tfBtns = document.querySelectorAll('.asset-tf-btn');
  tfBtns.forEach(b => {
    b.className = b.dataset.tf === ui.activeDetailTf
      ? 'asset-tf-btn px-1.5 py-0.5 rounded text-[10px] bg-blue-600 text-white'
      : 'asset-tf-btn px-1.5 py-0.5 rounded text-[10px] bg-[#0d1117] border border-[#263042] text-slate-400';
  });
  loadAssetChart(symbol, ui.activeDetailTf, item.category);

  const al = state.alerts[symbol] || {};
  document.getElementById('alertBuyInput').value = numToInput(al.buy);
  document.getElementById('alertSellInput').value = numToInput(al.sell);
  document.getElementById('detailAlertStatus').textContent = (al.buy || al.sell) ? 'Aktif' : 'Pasif';

  const txs = newestFirst().filter(t => t.symbol === symbol);
  document.getElementById('detailTxList').innerHTML = txs.map(t => `
    <div class="flex items-center justify-between bg-[#0d1117] px-2.5 py-2 rounded-lg border border-[#1e2636]">
      <div>
        <span class="font-bold ${t.type === 'BUY' ? 'text-emerald-400' : t.type === 'SELL' ? 'text-rose-400' : 'text-amber-400'}">${TYPE_LABELS[t.type] || esc(t.type)}</span>
        ${t.platform ? `<span class="text-[9px] px-1.5 py-0.5 rounded bg-indigo-500/15 text-indigo-300 ml-1">${esc(t.platform)}</span>` : ''}
        <span class="text-slate-400 mono ml-1.5">${esc(t.date)}</span>
      </div>
      <div class="mono font-semibold">${t.qty > 0 && !state.privacyMode ? `${numToInput(t.qty)} × ${formatDisplay(t.unitUSD * (state.displayCurrency === 'TRY' && t.tradeCurrency === 'TRY' && t.fxAtTrade > 0 ? t.fxAtTrade : displayRate()))} • ` : ''}${formatDisplay(txAmount(t))}</div>
    </div>
  `).join('');

  document.getElementById('assetDetailModal').classList.remove('hidden');
}

document.querySelectorAll('.asset-tf-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    ui.activeDetailTf = btn.dataset.tf;
    document.querySelectorAll('.asset-tf-btn').forEach(b => {
      b.className = b.dataset.tf === ui.activeDetailTf
        ? 'asset-tf-btn px-1.5 py-0.5 rounded text-[10px] bg-blue-600 text-white'
        : 'asset-tf-btn px-1.5 py-0.5 rounded text-[10px] bg-[#0d1117] border border-[#263042] text-slate-400';
    });
    if (ui.activeDetailSymbol) loadAssetChart(ui.activeDetailSymbol, ui.activeDetailTf, ui.activeDetailCategory);
  });
});

function updateAveragingSimulator() {
  const sym = ui.activeDetailSymbol;
  if (!sym) return;
  const { allAssetsMap } = computePortfolioAnalytics();
  const item = allAssetsMap[sym];
  if (!item) return;

  const addQty = parseLocaleNum(document.getElementById('simAddQtyInput').value);
  const addPrice = parseLocaleNum(document.getElementById('simAddPriceInput').value);
  const resEl = document.getElementById('simResultText');

  if (addQty <= 0 || addPrice <= 0) {
    resEl.textContent = 'Ek alım adedi girdiğinizde yeni ortalama maliyetiniz hesaplanır.';
    return;
  }

  const oldAvg = item.qty > 0 ? item.costD / item.qty : 0;
  const newQty = item.qty + addQty;
  const newCost = item.costD + (addQty * addPrice);
  const newAvg = newCost / newQty;
  const diffPct = oldAvg > 0 ? ((newAvg - oldAvg) / oldAvg) * 100 : 0;

  resEl.innerHTML = `Eski Ort: <b>${formatDisplay(oldAvg)}</b> → Yeni Ort: <b class="text-emerald-400">${formatDisplay(newAvg)}</b> (${diffPct >= 0 ? '+' : ''}%${diffPct.toFixed(1)})`;
}

function saveAssetAlerts() {
  const sym = ui.activeDetailSymbol;
  if (!sym) return;
  const buyVal = parseLocaleNum(document.getElementById('alertBuyInput').value);
  const sellVal = parseLocaleNum(document.getElementById('alertSellInput').value);
  state.alerts[sym] = { buy: buyVal > 0 ? buyVal : null, sell: sellVal > 0 ? sellVal : null };
  saveState();
  renderAll();
  document.getElementById('assetDetailModal').classList.add('hidden');
  showToast('Fiyat alarm seviyeleri kaydedildi');
}

/* ================= HEDEF ORANLAR ================= */
function toggleTargetEditor() {
  const panel = document.getElementById('targetEditorPanel');
  panel.classList.toggle('hidden');
  if (!panel.classList.contains('hidden')) {
    CAT_KEYS.forEach(k => {
      const inp = document.getElementById('target-' + k);
      if (inp) inp.value = state.targetWeights[k] || 0;
    });
    updateTargetSumPreview();
  }
}

function updateTargetSumPreview() {
  const sum = CAT_KEYS.reduce((acc, k) => acc + (parseFloat(document.getElementById('target-' + k)?.value) || 0), 0);
  const el = document.getElementById('targetSumPreview');
  el.textContent = `Toplam: %${numToInput(sum, 2) || '0'}`;
  el.className = Math.abs(sum - 100) < 0.01 ? 'text-[11px] text-emerald-400 mono' : 'text-[11px] text-amber-400 mono';
}

function saveTargetWeights() {
  const vals = CAT_KEYS.map(k => parseFloat(document.getElementById('target-' + k)?.value) || 0);
  const sum = vals.reduce((a, b) => a + b, 0);
  if (vals.some(v => v < 0)) return showToast('Hedef ağırlık eksi olamaz');
  if (Math.abs(sum - 100) >= 0.01) return showToast(`Hedeflerin toplamı %100 olmalı (şu an %${numToInput(sum, 2) || '0'})`);
  CAT_KEYS.forEach(k => {
    state.targetWeights[k] = parseFloat(document.getElementById('target-' + k)?.value) || 0;
  });
  saveState();
  toggleTargetEditor();
  renderAll();
  showToast('Hedef ağırlıklar güncellendi');
}

/* ================= Z-RAPORU, İŞLEM DÜZENLEME & CSV ================= */
// Aynı seçenekleri yeniden yazmak telefonda açık menüyü kapatır
function setOptions(sel, html) {
  if (sel._optionsHTML === html) return;
  sel._optionsHTML = html;
  sel.innerHTML = html;
}

function populateZMonths() {
  const sel = document.getElementById('zMonthFilter');
  const current = sel.value;
  const months = [...new Set(state.transactions.map(t => t.date.slice(0, 7)))].sort().reverse();
  setOptions(sel, '<option value="ALL">Tüm Aylar</option>' + months.map(m => `<option value="${esc(m)}">${esc(m)}</option>`).join(''));
  if (months.includes(current)) sel.value = current;
}

function populateZTags() {
  const sel = document.getElementById('zTagFilter');
  if (!sel) return;
  const current = sel.value;
  const tags = [...new Set(state.transactions.flatMap(t => t.tags || []))].sort();
  setOptions(sel, '<option value="ALL">Tüm Etiketler</option>' + tags.map(tg => `<option value="${esc(tg)}">#${esc(tg)}</option>`).join(''));
  if (tags.includes(current)) sel.value = current;
}

function populateZPlatforms() {
  const sel = document.getElementById('zPlatformFilter');
  if (!sel) return;
  const current = sel.value;
  const plats = [...new Set(state.transactions.map(t => t.platform).filter(Boolean))].sort();
  setOptions(sel, '<option value="ALL">Tüm Kurumlar</option>' + plats.map(p => `<option value="${esc(p)}">${esc(p)}</option>`).join(''));
  if (plats.includes(current)) sel.value = current;
}

// Yeniden eskiye; aynı günde son eklenen üstte
function newestFirst() {
  return orderedTransactions().reverse();
}

function getFilteredZTransactions() {
  const filterMonth = document.getElementById('zMonthFilter').value;
  const filterTag = document.getElementById('zTagFilter')?.value || 'ALL';
  const filterPlatform = document.getElementById('zPlatformFilter')?.value || 'ALL';
  let txs = filterMonth === 'ALL' ? newestFirst() : newestFirst().filter(t => t.date.startsWith(filterMonth));
  if (filterTag !== 'ALL') txs = txs.filter(t => (t.tags || []).includes(filterTag));
  if (filterPlatform !== 'ALL') txs = txs.filter(t => t.platform === filterPlatform);
  return txs;
}

function renderZReport() {
  const txs = getFilteredZTransactions();

  const sums = { BUY: 0, SELL: 0, DIVIDEND: 0 };
  txs.forEach(t => { sums[t.type] += txAmount(t); });

  document.getElementById('zSummaryNetBuy').textContent = formatDisplay(sums.BUY);
  document.getElementById('zSummarySell').textContent = formatDisplay(sums.SELL);
  document.getElementById('zSummaryDiv').textContent = formatDisplay(sums.DIVIDEND);

  renderCommissionAnalysis(txs);

  const countBadge = document.getElementById('zReportCountBadge');
  if (countBadge) countBadge.textContent = `${txs.length} işlem`;
  const toggleBtn = document.getElementById('btnToggleZList');
  if (toggleBtn) {
    toggleBtn.textContent = ui.zListOpen ? 'Gizle' : 'Göster';
    toggleBtn.setAttribute('aria-expanded', String(!!ui.zListOpen));
  }

  const container = document.getElementById('zReportList');
  container.classList.toggle('hidden', !ui.zListOpen);
  if (!ui.zListOpen) return;
  if (!txs.length) {
    container.innerHTML = '<div class="py-4 text-center text-xs text-slate-400">Bu dönem için işlem kaydı bulunmuyor.</div>';
    return;
  }

  container.innerHTML = txs.map(t => {
    const badges = {
      BUY: 'bg-emerald-500/15 text-emerald-400',
      SELL: 'bg-rose-500/15 text-rose-400',
      DIVIDEND: 'bg-amber-500/15 text-amber-400'
    };
    const currSym = t.tradeCurrency === 'TRY' ? '₺' : t.tradeCurrency === 'EUR' ? '€' : '$';
    return `
      <div data-edit-id="${esc(t.id)}" class="z-tx-row card p-3 sm:p-3.5 flex items-center justify-between gap-2 cursor-pointer hover:border-blue-500/40 transition">
        <div class="flex items-center gap-2.5 min-w-0 flex-1">
          ${buildAssetLogoHTML(t.symbol, t.category, 'w-9 h-9')}
          <div class="min-w-0">
            <div class="flex items-center gap-1 flex-wrap">
              <span class="text-[10px] font-bold px-1.5 py-0.5 rounded ${badges[t.type] || ''}">${TYPE_LABELS[t.type] || esc(t.type)}</span>
              <span class="font-bold text-xs">${esc(t.symbol)}</span>
              ${t.platform ? `<span class="text-[9px] px-1.5 py-0.5 rounded bg-indigo-500/15 border border-indigo-500/30 text-indigo-300 font-medium truncate max-w-[120px]">${esc(t.platform)}</span>` : ''}
              <span class="text-[11px] text-slate-400 mono">${esc(t.date)}</span>
            </div>
            <div class="text-[11px] text-slate-400 mono mt-0.5 truncate">
              ${t.type !== 'DIVIDEND' && !state.privacyMode ? `${numToInput(t.qty)} ad × $${priceToInput(t.unitUSD)} • ` : ''}₺${(t.fxAtTrade || state.usdTry).toFixed(2)} (${currSym})
            </div>
            ${t.note ? `<div class="text-[11px] text-slate-300 mt-0.5 truncate">${esc(t.note)}</div>` : ''}
            ${(t.tags && t.tags.length) ? `<div class="flex flex-wrap gap-1 mt-1">${t.tags.map(tg => `<span class="tag-chip">#${esc(tg)}</span>`).join('')}</div>` : ''}
          </div>
        </div>
        <div class="text-right shrink-0">
          <div class="text-xs font-bold mono">${formatDisplay(txAmount(t))}</div>
          <span class="text-[10px] text-blue-400">Düzenle</span>
        </div>
      </div>
    `;
  }).join('');
  attachLogoListeners(container);
}

function renderCommissionAnalysis(txs) {
  const listEl = document.getElementById('commissionByPlatformList');
  if (!listEl) return;
  const rows = Array.isArray(txs) ? txs : getFilteredZTransactions();
  let totalFeeD = 0;
  let totalVolD = 0;
  let feeTxCount = 0;
  const byPlat = {};

  rows.forEach(t => {
    const rate = txDisplayRate(t);
    const feeD = Math.max(0, Number(t.feeUSD) || 0) * rate;
    const volD = (t.type === 'BUY' || t.type === 'SELL') ? txAmount(t) : 0;
    totalFeeD += feeD;
    totalVolD += volD;
    if (feeD > 0) feeTxCount++;

    const plat = (t.platform || '').trim() || 'Kurum Belirtilmedi';
    if (!byPlat[plat]) byPlat[plat] = { name: plat, feeD: 0, volD: 0, txCount: 0, feeTxCount: 0 };
    byPlat[plat].feeD += feeD;
    byPlat[plat].volD += volD;
    byPlat[plat].txCount++;
    if (feeD > 0) byPlat[plat].feeTxCount++;
  });

  const feeRatePct = totalVolD > 0 ? (totalFeeD / totalVolD) * 100 : 0;
  const avgFeeD = feeTxCount > 0 ? totalFeeD / feeTxCount : 0;

  const scopeEl = document.getElementById('commissionScopeBadge');
  const isFiltered = document.getElementById('zMonthFilter')?.value !== 'ALL'
    || (document.getElementById('zTagFilter')?.value || 'ALL') !== 'ALL'
    || (document.getElementById('zPlatformFilter')?.value || 'ALL') !== 'ALL';
  if (scopeEl) scopeEl.textContent = `${isFiltered ? 'Filtreli' : 'Tümü'} • ${feeTxCount}/${rows.length} işlem`;

  const totEl = document.getElementById('commTotalText');
  if (totEl) totEl.textContent = formatDisplay(totalFeeD);
  const rateEl = document.getElementById('commRateText');
  if (rateEl) rateEl.textContent = `%${feeRatePct.toLocaleString('tr-TR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  const avgEl = document.getElementById('commAvgText');
  if (avgEl) avgEl.textContent = formatDisplay(avgFeeD);

  const ranked = Object.values(byPlat).filter(p => p.feeD > 0).sort((a, b) => b.feeD - a.feeD);
  if (!ranked.length) {
    listEl.innerHTML = `<div class="text-[11px] text-slate-400 bg-[#0d1117] border border-[#1e2636] rounded-xl px-3 py-2.5 text-center">${rows.length ? 'Bu dönemdeki işlemlerde kayıtlı komisyon bulunmuyor.' : 'Henüz işlem kaydı bulunmuyor.'}</div>`;
    return;
  }

  const palette = ['#f43f5e', '#f59e0b', '#3b82f6', '#8b5cf6', '#06b6d4', '#10b981'];
  listEl.innerHTML = ranked.map((p, idx) => {
    const share = totalFeeD > 0 ? (p.feeD / totalFeeD) * 100 : 0;
    const pRate = p.volD > 0 ? (p.feeD / p.volD) * 100 : 0;
    const color = palette[idx % palette.length];
    return `
      <div class="space-y-1">
        <div class="flex items-center justify-between gap-2 text-[11px]">
          <div class="flex items-center gap-1.5 min-w-0">
            <span class="w-2 h-2 rounded-sm shrink-0" style="background:${color}"></span>
            <span class="font-medium text-slate-200 truncate">${esc(p.name)}</span>
            <span class="text-[10px] text-slate-400 mono shrink-0">${p.feeTxCount} işlem</span>
          </div>
          <div class="mono shrink-0 text-right">
            <span class="font-semibold text-rose-300">${formatDisplay(p.feeD)}</span>
            <span class="text-[10px] text-slate-400 ml-1">%${share.toFixed(0)}</span>
            <span class="text-[10px] text-slate-500 ml-1" title="Kurum hacmine göre komisyon oranı">(h:%${pRate.toFixed(2).replace('.', ',')})</span>
          </div>
        </div>
        <div class="h-1.5 rounded-full bg-[#0d1117] border border-[#1e2636] overflow-hidden">
          <div class="h-full rounded-full transition-all duration-300" style="width:${Math.max(2, Math.min(100, share))}%; background:${color}"></div>
        </div>
      </div>
    `;
  }).join('');
}

function openEditTxModal(id) {
  const tx = state.transactions.find(t => t.id === id);
  if (!tx) return;
  document.getElementById('editTxId').value = tx.id;
  document.getElementById('editTxHeader').textContent = `${tx.symbol} — ${TYPE_LABELS[tx.type] || tx.type} Düzenle`;
  document.getElementById('editTxDate').value = tx.date;
  document.getElementById('editTxFx').value = (tx.fxAtTrade || state.usdTry).toFixed(2).replace('.', ',');
  document.getElementById('editTxQty').value = numToInput(tx.qty);
  document.getElementById('editTxUnitUSD').value = tx.unitUSD >= 1 ? numToInput(tx.unitUSD, 4) : numToInput(tx.unitUSD, 14);
  document.getElementById('editTxFeeUSD').value = (tx.feeUSD || 0).toFixed(2).replace('.', ',');
  document.getElementById('editTxTotalUSD').value = (tx.totalUSD || 0).toFixed(2).replace('.', ',');
  document.getElementById('editTxNote').value = tx.note || '';
  const platSel = document.getElementById('editTxPlatform');
  // Listede olmayan kurum (CSV'den gelmiş olabilir) kaydederken silinmesin
  if (tx.platform && ![...platSel.options].some(o => o.value === tx.platform)) platSel.add(new Option(tx.platform, tx.platform));
  platSel.value = tx.platform || '';
  if (document.getElementById('editTxTags')) document.getElementById('editTxTags').value = (tx.tags || []).join(', ');
  // Değiştirilmeyen alanlarda yuvarlanmış metin yerine kayıtlı tam değeri koru
  ui.editShown = {};
  ui.confirmDeleteId = null;
  ['editTxFx', 'editTxQty', 'editTxUnitUSD', 'editTxFeeUSD', 'editTxTotalUSD'].forEach(i => {
    ui.editShown[i] = document.getElementById(i).value;
  });
  document.getElementById('editQtyPriceGroup').style.display = tx.type === 'DIVIDEND' ? 'none' : 'grid';
  document.getElementById('editTxModal').classList.remove('hidden');
}

// Adet, fiyat veya komisyon değişince toplamı güncelle
function recalcEditTotal() {
  const tx = state.transactions.find(t => t.id === document.getElementById('editTxId').value);
  if (!tx || tx.type === 'DIVIDEND') return;
  const val = i => parseLocaleNum(document.getElementById(i).value);
  const gross = val('editTxQty') * val('editTxUnitUSD');
  if (gross <= 0) return;
  const net = tx.type === 'BUY' ? gross + val('editTxFeeUSD') : Math.max(0, gross - val('editTxFeeUSD'));
  document.getElementById('editTxTotalUSD').value = net >= 1 ? net.toFixed(2).replace('.', ',') : numToInput(net, 10);
}

function saveEditedTransaction() {
  const id = document.getElementById('editTxId').value;
  const tx = state.transactions.find(t => t.id === id);
  if (!tx) return;

  const read = (inputId, stored) => {
    const v = document.getElementById(inputId).value;
    return v === ui.editShown?.[inputId] ? (stored || 0) : parseLocaleNum(v);
  };
  const isDiv = tx.type === 'DIVIDEND';
  const qty = isDiv ? 0 : read('editTxQty', tx.qty);
  const unitUSD = isDiv ? 0 : read('editTxUnitUSD', tx.unitUSD);
  const totalUSD = read('editTxTotalUSD', tx.totalUSD);
  if (!isDiv && (qty <= 0 || unitUSD <= 0)) return showToast('Lütfen geçerli adet ve birim fiyat girin');
  if (totalUSD <= 0) return showToast('Lütfen geçerli bir toplam tutar girin');
  const date = document.getElementById('editTxDate').value || tx.date;
  const badDate = date !== tx.date && tradeDateError(date);
  if (badDate) return showToast(badDate);
  const short = newOversell(state.transactions.map(t => (t === tx ? { ...t, date, qty } : t)), tx.symbol);
  if (short) return showToast(`Kaydedilmedi: ${short.date} tarihli ${tx.symbol} satışına yeterli adet kalmıyor`);

  tx.date = date;
  tx.fxAtTrade = read('editTxFx', tx.fxAtTrade) || tx.fxAtTrade;
  tx.qty = qty;
  tx.unitUSD = unitUSD;
  tx.feeUSD = read('editTxFeeUSD', tx.feeUSD);
  tx.totalUSD = totalUSD;
  tx.note = document.getElementById('editTxNote').value.trim();
  tx.platform = (document.getElementById('editTxPlatform')?.value || '').trim();
  tx.tags = parseTags(document.getElementById('editTxTags')?.value);

  saveState();
  document.getElementById('editTxModal').classList.add('hidden');
  renderAll();
  showToast('İşlem güncellendi');
}

const csvText = v => `"${String(v || '').replace(/\s*[\r\n]+\s*/g, ' ').replace(/"/g, '""')}"`;
const csvNumber = (n, dec) => numToInput(Number(n) || 0, dec).replace(',', '.') || '0';

// Tırnak içindeki ayraçları bölmeden CSV satırını ayır
function splitCsvLine(line) {
  const bare = line.replace(/"(?:[^"]|"")*"/g, '');
  const sep = bare.includes(';') ? ';' : bare.includes('\t') ? '\t' : ',';
  const out = [];
  let cur = '', quoted = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (quoted) {
      if (ch !== '"') cur += ch;
      else if (line[i + 1] === '"') { cur += '"'; i++; }
      else quoted = false;
    } else if (ch === '"' && !cur.trim()) { quoted = true; cur = ''; }
    else if (ch === sep) { out.push(cur.trim()); cur = ''; }
    else cur += ch;
  }
  out.push(cur.trim());
  return out;
}

function exportZReportCSV() {
  if (!state.transactions.length) return showToast('Dışa aktarılacak kayıt yok');
  const rows = [['Tarih', 'Tur', 'Sembol', 'Kategori', 'Adet', 'Birim_USD', 'Komisyon_USD', 'Toplam_USD', 'Islem_Kuru_TRY', 'Islem_Parasi', 'Not', 'Kurum', 'Etiketler']];
  newestFirst().forEach(t => {
    rows.push([t.date, t.type, t.symbol, t.category, csvNumber(t.qty, 10), csvNumber(t.unitUSD, 14), csvNumber(t.feeUSD, 8), csvNumber(t.totalUSD, 8), csvNumber(t.fxAtTrade || state.usdTry, 6), t.tradeCurrency || 'USD', csvText(t.note), csvText(t.platform), csvText((t.tags || []).join(', '))]);
  });
  const csv = '\uFEFF' + rows.map(r => r.join(';')).join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const a = document.createElement('a');
  const url = URL.createObjectURL(blob);
  a.href = url;
  a.download = `yatirim-defteri-zraporu-${localDateStr()}.csv`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function exportZReportPDF() {
  if (!state.transactions.length) return showToast('Dışa aktarılacak kayıt yok');
  const { jsPDF } = window.jspdf || {};
  if (!jsPDF) return showToast('PDF kütüphanesi yüklenemedi');
  const filterMonth = document.getElementById('zMonthFilter').value;
  const txs = getFilteredZTransactions();
  if (!txs.length) return showToast('Bu filtrede işlem yok');
  // jsPDF'in yerleşik yazı tipinde ğ, ş, ı, İ yok; bozuk çıkmasın diye sadeleştir
  const tr = v => String(v).replace(/[ğĞşŞıİ]/g, c => ({ ğ: 'g', Ğ: 'G', ş: 's', Ş: 'S', ı: 'i', İ: 'I' }[c]));
  const doc = new jsPDF({ orientation: 'p', unit: 'mm', format: 'a4' });
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(16);
  doc.text(tr('Yatırım Defteri - Z Raporu'), 14, 14);
  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  doc.text(tr(`Tarih: ${new Date().toLocaleDateString('tr-TR')}  |  Dönem: ${filterMonth === 'ALL' ? 'Tüm Aylar' : filterMonth}`), 14, 24);
  let y = 38;
  const headers = ['Tarih', 'Tür', 'Sembol', 'Adet', 'Birim ($)', 'Toplam ($)', 'Para'];
  const rows = txs.map(t => [
    t.date,
    tr(TYPE_LABELS[t.type] || t.type),
    tr(t.symbol),
    numToInput(t.qty) || '-',
    priceToInput(t.unitUSD) || '-',
    t.totalUSD.toFixed(2).replace('.', ','),
    t.tradeCurrency || 'USD'
  ]);
  doc.autoTable({ head: [headers], body: rows, startY: y, theme: 'striped', headStyles: { fillColor: [59, 130, 246] } });
  doc.save(`yatirim-defteri-zraporu-${localDateStr()}.pdf`);
}

/* ================= YEDEKLEME, HAFTALIK HATIRLATICI & TOPLU CSV ================= */
function checkBackupReminder() {
  const dot = document.getElementById('backupReminderDot');
  const lbl = document.getElementById('lastBackupDateLabel');
  if (!state.lastBackupDate) {
    lbl.textContent = 'Henüz alınmadı';
    dot.classList.toggle('hidden', state.transactions.length < 3);
    return;
  }
  lbl.textContent = state.lastBackupDate;
  const days = (Date.now() - new Date(state.lastBackupDate).getTime()) / (1000 * 60 * 60 * 24);
  dot.classList.toggle('hidden', days < 7);
}

/* Şifreli yedek: şifreden PBKDF2 ile anahtar üretilir, içerik AES-GCM ile şifrelenir.
   AES-GCM yanlış şifreyi ve bozulmuş dosyayı da yakalar; o durumda kayıtlara dokunulmaz. */
const BACKUP_KDF_ITER = 600000;
const BACKUP_PASS_MIN = 8;
const bytesToB64 = buf => {
  let s = '';
  new Uint8Array(buf).forEach(b => { s += String.fromCharCode(b); });
  return btoa(s);
};
const b64ToBytes = str => Uint8Array.from(atob(str), ch => ch.charCodeAt(0));

async function backupKey(pass, salt, iter, usage) {
  // normalize: ş, ğ gibi harfler her cihazda aynı bayta dönsün
  const raw = await crypto.subtle.importKey('raw', new TextEncoder().encode(pass.normalize('NFC')), 'PBKDF2', false, ['deriveKey']);
  return crypto.subtle.deriveKey({ name: 'PBKDF2', hash: 'SHA-256', salt, iterations: iter }, raw, { name: 'AES-GCM', length: 256 }, false, [usage]);
}

async function encryptBackup(text, pass) {
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const key = await backupKey(pass, salt, BACKUP_KDF_ITER, 'encrypt');
  const data = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, new TextEncoder().encode(text));
  return JSON.stringify({ app: 'yatirim-defteri', encrypted: 1, iter: BACKUP_KDF_ITER, salt: bytesToB64(salt), iv: bytesToB64(iv), data: bytesToB64(data) });
}

async function decryptBackup(file, pass) {
  const iter = Number(file.iter);
  if (!(iter >= 1000 && iter <= 5000000)) throw new Error('Geçersiz yedek'); // bozuk dosya telefonu kilitlemesin
  const key = await backupKey(pass, b64ToBytes(file.salt), iter, 'decrypt');
  const text = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: b64ToBytes(file.iv) }, key, b64ToBytes(file.data));
  return JSON.parse(new TextDecoder().decode(text));
}

function setBackupMsg(id, text, ok) {
  const el = document.getElementById(id);
  el.textContent = text;
  el.className = `text-[11px] empty:hidden ${ok ? 'text-emerald-400' : 'text-rose-400'}`;
}

let backupBusy = false;
let pendingEncBackup = null; // seçilen, şifresi beklenen yedek dosyası

function resetBackupForm() {
  ['backupPass1', 'backupPass2', 'restorePass'].forEach(id => { document.getElementById(id).value = ''; });
  setBackupMsg('backupMsg', '');
  setBackupMsg('restoreMsg', '');
  pendingEncBackup = null;
  document.getElementById('restoreEncBox').classList.add('hidden');
}

function toggleBackupEncryption() {
  const btn = document.getElementById('backupEncToggle');
  const on = btn.getAttribute('aria-checked') !== 'true';
  btn.setAttribute('aria-checked', String(on));
  document.getElementById('backupPassBox').classList.toggle('hidden', !on);
  setBackupMsg('backupMsg', '');
}

async function downloadBackupJSON() {
  if (backupBusy) return;
  const encrypt = document.getElementById('backupEncToggle').getAttribute('aria-checked') === 'true';
  const pass = document.getElementById('backupPass1').value;
  if (encrypt) {
    if (!window.crypto?.subtle) return setBackupMsg('backupMsg', 'Bu bağlantıda şifreleme kullanılamıyor (https gerekir)');
    if (pass.length < BACKUP_PASS_MIN) return setBackupMsg('backupMsg', `Şifre en az ${BACKUP_PASS_MIN} karakter olmalı`);
    if (pass !== document.getElementById('backupPass2').value) return setBackupMsg('backupMsg', 'İki şifre aynı değil');
  }
  backupBusy = true;
  try {
    const today = localDateStr();
    let text = JSON.stringify({ ...state, lastBackupDate: today }, null, 2);
    if (encrypt) {
      setBackupMsg('backupMsg', 'Şifreleniyor...', true);
      text = await encryptBackup(text, pass);
    }
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([text], { type: 'application/json' }));
    a.download = `yatirim-defteri-yedek-${today}${encrypt ? '-sifreli' : ''}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 60000);
    state.lastBackupDate = today;
    saveState();
    checkBackupReminder();
    resetBackupForm();
    setBackupMsg('backupMsg', encrypt ? 'Şifreli yedek indirildi' : 'Şifresiz yedek indirildi', true);
    showToast(encrypt ? 'Şifreli yedek indirildi' : 'JSON yedek indirildi');
  } catch (e) {
    console.warn('Yedek hatası:', e);
    setBackupMsg('backupMsg', 'Yedek alınamadı, tekrar dene');
  } finally { backupBusy = false; }
}

// Yedeği uygular; dosya geçerli bir portföy yedeği değilse kayıtlara dokunmadan false döner
function applyBackup(imported) {
  if (!imported || !Array.isArray(imported.transactions)) return false;
  const total = imported.transactions.length;
  imported.transactions = cleanTransactions(imported.transactions);
  const count = imported.transactions.length;
  if (total && !count) return false;
  if (state.transactions.length && !confirm(`Şu anki ${state.transactions.length} işlem silinip yerine yedekteki ${count} işlem gelecek. Devam edilsin mi?`)) {
    resetBackupForm();
    showToast('Geri yükleme iptal edildi, kayıtlarına dokunulmadı');
    return true;
  }
  mergeSavedState(imported);
  setDisplayCurrency(state.displayCurrency); // kaydeder ve yeniden çizer
  renderDcaTemplates();
  resetBackupForm();
  document.getElementById('backupModal').classList.add('hidden');
  if (!_saveWarned) showToast(`${count} işlem geri yüklendi${total > count ? `, ${total - count} bozuk kayıt atlandı` : ''}`);
  return true;
}

function handleRestoreJSON(e) {
  const file = e.target.files?.[0];
  if (!file) return;
  resetBackupForm();
  const reader = new FileReader();
  reader.onload = ev => {
    try {
      const imported = JSON.parse(ev.target.result);
      if (imported?.encrypted) {
        pendingEncBackup = imported;
        document.getElementById('restoreEncInfo').textContent = `${file.name} şifreli. Açmak için yedek şifresini gir.`;
        document.getElementById('restoreEncBox').classList.remove('hidden');
        document.getElementById('restorePass').focus();
      } else if (!applyBackup(imported)) {
        showToast('Geçersiz yedek dosyası');
      }
    } catch (err) {
      showToast('Dosya okunamadı');
    }
  };
  reader.readAsText(file);
  e.target.value = ''; // aynı dosya tekrar seçilebilsin
}

async function restoreEncryptedBackup() {
  if (backupBusy || !pendingEncBackup) return;
  const pass = document.getElementById('restorePass').value;
  if (!pass) return setBackupMsg('restoreMsg', 'Önce şifreyi gir');
  if (!window.crypto?.subtle) return setBackupMsg('restoreMsg', 'Bu bağlantıda şifreli yedek açılamıyor (https gerekir)');
  const file = pendingEncBackup;
  backupBusy = true;
  setBackupMsg('restoreMsg', 'Açılıyor...', true);
  try {
    const imported = await decryptBackup(file, pass);
    if (file !== pendingEncBackup) return; // beklerken pencere kapatıldı veya başka dosya seçildi
    if (!applyBackup(imported)) setBackupMsg('restoreMsg', 'Geçersiz yedek dosyası');
  } catch (e) {
    if (file === pendingEncBackup) setBackupMsg('restoreMsg', 'Şifre yanlış veya dosya bozuk. Kayıtlarına dokunulmadı.');
  } finally { backupBusy = false; }
}

// Tarih aralığı için günlük USD/TRY: gün -> kur
async function fetchFxRange(from) {
  const d = await fetchJSONDirect(`https://api.frankfurter.dev/v1/${from}..?base=USD&symbols=TRY`, 10000);
  return Object.entries(d?.rates || {}).map(([day, r]) => [day, r.TRY]).sort((a, b) => a[0].localeCompare(b[0]));
}

async function importBulkCSV() {
  const box = document.getElementById('bulkCsvTextarea');
  const raw = box.value.trim();
  if (!raw) return showToast('Lütfen CSV satırlarını yapıştırın');
  if (ui.csvBusy) return;
  const typeMap = { buy: 'BUY', alis: 'BUY', alim: 'BUY', sell: 'SELL', satis: 'SELL', satim: 'SELL', dividend: 'DIVIDEND', temettu: 'DIVIDEND' };
  // CSV'de tek nokta ondalıktır (540.000 = 540); virgüllü sayılar Türkçe biçimdir
  const csvNum = v => (/^-?\d+(\.\d+)?$/.test(v || '') ? parseFloat(v) : parseLocaleNum(v));
  const rows = [];
  let skipped = 0, ownExport = false;

  raw.split(/\r?\n/).filter(l => l.trim()).forEach((line, i) => {
    // Noktalı virgül/sekme varsa virgül ondalık ayracıdır, bölme
    const parts = splitCsvLine(line.replace(/^\uFEFF/, ''));
    if (i === 0 && normalizeTr(parts[0]) === 'tarih') { ownExport = parts.includes('Islem_Kuru_TRY'); return; }
    const [dateRaw, typeRaw, symRaw, catRaw, qtyRaw, unitRaw, feeRaw, totalRaw, fxRaw, currRaw, noteRaw, platformRaw, tagsRaw] = parts;
    const tr = (dateRaw || '').match(/^(\d{1,2})[./](\d{1,2})[./](\d{4})$/);
    const date = tr ? `${tr[3]}-${tr[2].padStart(2, '0')}-${tr[1].padStart(2, '0')}` : dateRaw;
    const type = typeMap[normalizeTr(typeRaw)];
    const symbol = (symRaw || '').toUpperCase();
    const known = LOCAL_CATALOG.find(c => c.s === symbol);
    const catUp = (catRaw || '').toUpperCase();
    const category = CAT_KEYS.includes(catUp) ? catUp : known ? known.c : (typeof isTokenizedSymbol === 'function' && isTokenizedSymbol(symRaw || symbol)) ? 'TOKENIZED' : symbol.endsWith('.IS') ? 'BIST' : 'US';
    const qty = csvNum(qtyRaw);
    const unitUSD = csvNum(unitRaw);
    const feeUSD = csvNum(feeRaw);
    const gross = qty * unitUSD;
    const totalUSD = csvNum(totalRaw) || (type === 'SELL' ? gross - feeUSD : gross + (type === 'BUY' ? feeUSD : 0));
    const okNums = type === 'DIVIDEND' ? totalUSD > 0 : (qty > 0 && unitUSD > 0 && totalUSD > 0);
    if (!isRealDate(date) || !type || !symbol || !okNums) { skipped++; return; }
    rows.push({
      id: `${Date.now()}-${i}`,
      date,
      type,
      symbol,
      name: known ? known.n : symbol,
      category,
      qty: type === 'DIVIDEND' ? 0 : qty,
      unitUSD: type === 'DIVIDEND' ? 0 : unitUSD,
      feeUSD,
      totalUSD,
      fxAtTrade: csvNum(fxRaw),
      tradeCurrency: ['USD', 'TRY', 'EUR'].includes(currRaw) ? currRaw : 'USD',
      platform: platformRaw || '',
      note: noteRaw == null ? 'Toplu CSV Aktarımı' : noteRaw,
      tags: parseTags(tagsRaw)
    });
  });

  if (!rows.length) return showToast('Geçerli satır bulunamadı');

  // Kuru olmayan geçmiş işlemlere o günün kurunu yaz
  const noFx = rows.filter(r => !(r.fxAtTrade > 0));
  let fxMissing = 0;
  if (noFx.length) {
    ui.csvBusy = true;
    showToast('Geçmiş kurlar alınıyor...');
    const from = noFx.reduce((m, r) => (r.date < m ? r.date : m), noFx[0].date);
    const start = localDateStr(new Date(new Date(from + 'T12:00:00').getTime() - 10 * 86400000));
    let fxDays = [];
    try { fxDays = await fetchFxRange(start); } catch (e) {} finally { ui.csvBusy = false; }
    noFx.forEach(r => {
      const hit = fxDays.filter(([day]) => day <= r.date).pop();
      if (!hit && r.date < localDateStr()) fxMissing++;
      r.fxAtTrade = hit && r.date < localDateStr() ? hit[1] : state.usdTry;
    });
  }

  // Dışa aktarılan dosya en yeniden eskiye sıralıdır; aynı gün sırasını koru
  if (ownExport || rows[0].date > rows[rows.length - 1].date) rows.reverse();
  rows.forEach(r => state.transactions.unshift(r));
  saveState();
  renderAll();
  refreshAllPrices();
  box.value = '';
  document.getElementById('backupModal').classList.add('hidden');
  showToast(`${rows.length} işlem aktarıldı${skipped ? `, ${skipped} hatalı satır atlandı` : ''}${fxMissing ? ' (geçmiş kur alınamadı)' : ''}`);
}

/* ================= NAVİGASYON & OLAY BAĞLANTILARI ================= */
function paintCurrencyButtons() {
  const curr = state.displayCurrency;
  document.getElementById('btnCurrTRY').className = curr === 'TRY' ? 'px-2 py-1 rounded-md bg-blue-600 text-white transition' : 'px-2 py-1 rounded-md text-slate-400 hover:text-white transition';
  document.getElementById('btnCurrUSD').className = curr === 'USD' ? 'px-2 py-1 rounded-md bg-blue-600 text-white transition' : 'px-2 py-1 rounded-md text-slate-400 hover:text-white transition';
  document.getElementById('btnCurrEUR').className = curr === 'EUR' ? 'px-2 py-1 rounded-md bg-blue-600 text-white transition' : 'px-2 py-1 rounded-md text-slate-400 hover:text-white transition';
}

function setDisplayCurrency(curr) {
  state.displayCurrency = curr;
  paintCurrencyButtons();
  saveState();
  renderAll();
}

function updateDockSlider(activeNav, instant = false) {
  const slider = document.getElementById('dockSlider');
  if (!slider || !activeNav) return;
  if (instant) {
    slider.style.transition = 'none';
    slider.style.width = `${activeNav.offsetWidth}px`;
    slider.style.transform = `translateX(${activeNav.offsetLeft}px)`;
    void slider.offsetWidth;
    slider.style.transition = '';
  } else {
    slider.style.width = `${activeNav.offsetWidth}px`;
    slider.style.transform = `translateX(${activeNav.offsetLeft}px)`;
  }
}

function switchTab(tab) {
  let activeNav = null;
  ['portfolio', 'trade', 'quickadd', 'zreport'].forEach(t => {
    const sec = document.getElementById('tab-' + t);
    if (sec) sec.classList.toggle('hidden', t !== tab);
    const nav = document.getElementById('nav-' + t);
    if (nav) {
      nav.className = t === tab ? 'nav-btn dock-active' : 'nav-btn';
      if (t === tab) activeNav = nav;
    }
  });
  if (activeNav) updateDockSlider(activeNav);
  if (tab === 'trade') syncTradePriceWithLive(!ui.userEditedPrice);
}

function bindEvents() {
  document.getElementById('btnCurrTRY').addEventListener('click', () => setDisplayCurrency('TRY'));
  document.getElementById('btnCurrUSD').addEventListener('click', () => setDisplayCurrency('USD'));
  document.getElementById('btnCurrEUR').addEventListener('click', () => setDisplayCurrency('EUR'));
  document.getElementById('btnRefresh')?.addEventListener('click', () => refreshAllPrices({ silent: false }));

  document.getElementById('btnPrivacyToggle').addEventListener('click', () => {
    state.privacyMode = !state.privacyMode;
    saveState();
    renderAll();
    showToast(state.privacyMode ? 'Gizlilik modu açık' : 'Bakiyeler görünür');
  });

  document.getElementById('btnOpenDryPowder').addEventListener('click', () => {
    const ed = document.getElementById('dryPowderEditor');
    ed.classList.toggle('hidden');
    if (!ed.classList.contains('hidden')) {
      document.getElementById('dryCashUSDInput').value = (state.dryPowder.USD || 0).toFixed(2).replace('.', ',');
      document.getElementById('dryCashTRYInput').value = (state.dryPowder.TRY || 0).toFixed(2).replace('.', ',');
      document.getElementById('dryCashEURInput').value = (state.dryPowder.EUR || 0).toFixed(2).replace('.', ',');
    }
  });
  document.getElementById('btnSaveDryPowder').addEventListener('click', () => {
    state.dryPowder.USD = parseLocaleNum(document.getElementById('dryCashUSDInput').value);
    state.dryPowder.TRY = parseLocaleNum(document.getElementById('dryCashTRYInput').value);
    state.dryPowder.EUR = parseLocaleNum(document.getElementById('dryCashEURInput').value);
    saveState();
    document.getElementById('dryPowderEditor').classList.add('hidden');
    renderAll();
    showToast('Yedek akçe bakiyesi güncellendi');
  });

  bindGrowthEvents();

  document.getElementById('holdingsSortSelect').addEventListener('change', e => {
    ui.sortBy = e.target.value;
    renderAll();
  });

  document.getElementById('btnOpenBackup').addEventListener('click', () => {
    document.getElementById('backupModal').classList.remove('hidden');
    document.getElementById('workerSection').classList.add('hidden');
    refreshWorkerStatusUI();
  });
  document.getElementById('btnCloseBackupModal').addEventListener('click', () => {
    resetBackupForm();
    document.getElementById('backupModal').classList.add('hidden');
  });
  // Bulut Worker ayarı ekranda görünmez: başlığa 2 sn içinde 5 dokunuş açar, pencere yeniden açılınca gizlenir
  let titleTaps = [];
  document.getElementById('backupModalTitle').addEventListener('click', () => {
    const now = Date.now();
    titleTaps = [...titleTaps.filter(t => now - t < 2000), now];
    if (titleTaps.length < 5) return;
    titleTaps = [];
    document.getElementById('workerSection').classList.toggle('hidden');
  });
  document.getElementById('backupEncToggle').addEventListener('click', toggleBackupEncryption);
  document.getElementById('btnRestoreEnc').addEventListener('click', restoreEncryptedBackup);
  document.getElementById('restorePass').addEventListener('keydown', e => { if (e.key === 'Enter') restoreEncryptedBackup(); });
  ['backupPass1', 'backupPass2'].forEach(id => document.getElementById(id).addEventListener('input', () => setBackupMsg('backupMsg', '')));
  document.getElementById('restorePass').addEventListener('input', () => setBackupMsg('restoreMsg', ''));
  document.getElementById('btnSaveWorkerUrl')?.addEventListener('click', testAndSaveWorkerUrl);
  document.getElementById('btnCopyWorkerCode')?.addEventListener('click', copyWorkerCodeToClipboard);
  document.getElementById('btnDownloadJSON').addEventListener('click', downloadBackupJSON);
  document.getElementById('restoreJsonInput').addEventListener('change', handleRestoreJSON);
  document.getElementById('btnImportBulkCSV').addEventListener('click', importBulkCSV);
  document.getElementById('btnExportCSV').addEventListener('click', exportZReportCSV);
  document.getElementById('btnExportPDF').addEventListener('click', exportZReportPDF);

  document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.addEventListener('click', () => switchTab(btn.dataset.tab));
  });

  document.getElementById('btnToggleTarget').addEventListener('click', toggleTargetEditor);
  document.getElementById('btnSaveTargets').addEventListener('click', saveTargetWeights);
  document.querySelectorAll('.target-input').forEach(inp => inp.addEventListener('input', updateTargetSumPreview));

  document.getElementById('btnToggleRebalance').addEventListener('click', () => {
    document.getElementById('rebalancePanel').classList.toggle('hidden');
    renderAll();
  });
  document.getElementById('rebalanceAmountInput').addEventListener('input', renderAll);
  document.getElementById('rebalanceCurrSelect').addEventListener('change', renderAll);

  document.querySelectorAll('.cat-pill').forEach(btn => {
    btn.addEventListener('click', () => {
      ui.categoryFilter = btn.dataset.cat;
      document.querySelectorAll('.cat-pill').forEach(b => {
        b.className = b.dataset.cat === ui.categoryFilter
          ? 'cat-pill px-3 py-1.5 rounded-lg bg-blue-600 text-white whitespace-nowrap'
          : 'cat-pill px-3 py-1.5 rounded-lg bg-[#131822] text-slate-400 border border-[#1e2636] whitespace-nowrap';
      });
      renderAll();
    });
  });

  document.getElementById('holdingsList').addEventListener('click', e => {
    const btn = e.target.closest('.holding-card-btn');
    if (btn) openAssetDetailModal(btn.dataset.detailSym);
  });
  document.getElementById('btnCloseDetailModal').addEventListener('click', () => document.getElementById('assetDetailModal').classList.add('hidden'));
  document.getElementById('btnSaveAlerts').addEventListener('click', saveAssetAlerts);
  document.getElementById('simAddQtyInput').addEventListener('input', updateAveragingSimulator);
  document.getElementById('simAddPriceInput').addEventListener('input', updateAveragingSimulator);

  document.getElementById('btnQuickDetailBuy').addEventListener('click', () => {
    const { allAssetsMap } = computePortfolioAnalytics();
    const item = allAssetsMap[ui.activeDetailSymbol];
    document.getElementById('assetDetailModal').classList.add('hidden');
    if (item) {
      selectAsset(item.symbol, item.name, item.category);
      setTradeType('BUY');
      switchTab('trade');
    }
  });
  document.getElementById('btnQuickDetailSell').addEventListener('click', () => {
    const { allAssetsMap } = computePortfolioAnalytics();
    const item = allAssetsMap[ui.activeDetailSymbol];
    document.getElementById('assetDetailModal').classList.add('hidden');
    if (item) {
      selectAsset(item.symbol, item.name, item.category);
      setTradeType('SELL');
      switchTab('trade');
    }
  });

  const searchInp = document.getElementById('marketSearchInput');
  searchInp.addEventListener('input', () => {
    clearTimeout(ui.searchTimer);
    ui.searchTimer = setTimeout(runMarketSearch, 180);
  });
  document.getElementById('btnSearchMarket').addEventListener('click', runMarketSearch);

  document.getElementById('quickChipsBar').addEventListener('click', e => {
    const btn = e.target.closest('.quick-chip');
    if (btn) selectAsset(btn.dataset.sym, btn.dataset.name, btn.dataset.cat);
  });

  document.getElementById('searchResultsList').addEventListener('click', e => {
    const btn = e.target.closest('.search-result-btn');
    if (btn) selectAsset(btn.dataset.sym, btn.dataset.name, btn.dataset.cat);
  });

  document.getElementById('dcaTemplatesList').addEventListener('click', e => {
    const btn = e.target.closest('.dca-tpl-btn');
    if (btn) applyDcaTemplate(parseInt(btn.dataset.dcaIdx, 10));
  });
  document.getElementById('btnSaveDcaTemplate').addEventListener('click', saveCurrentAsDcaTemplate);

  document.querySelectorAll('.trade-type-btn').forEach(btn => {
    btn.addEventListener('click', () => setTradeType(btn.dataset.type));
  });

  document.querySelectorAll('.trade-curr-btn').forEach(btn => {
    btn.addEventListener('click', () => setTradeCurrency(btn.dataset.tcurr));
  });

  document.getElementById('tradeDateInput').addEventListener('change', onTradeDateChange);
  document.getElementById('tradeFxInput').addEventListener('input', () => { ui.userEditedFx = true; syncTradePriceWithLive(!ui.userEditedPrice); });
  document.getElementById('tradeQtyInput').addEventListener('input', () => { ui.totalDriven = false; recalcTradeTotals(); });
  document.getElementById('tradePriceInput').addEventListener('input', () => { ui.userEditedPrice = true; recalcTradeTotals(); });
  document.getElementById('tradeFeeInput').addEventListener('input', recalcTradeTotals);
  document.getElementById('tradeTotalInput').addEventListener('input', () => { ui.totalDriven = true; onTotalInputManual(); });
  document.getElementById('btnSubmitTrade').addEventListener('click', submitTrade);

  document.querySelectorAll('.alloc-mode-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      ui.allocMode = btn.dataset.allocMode;
      renderAll();
    });
  });

  // Birikim hedefi düzenleyici
  document.getElementById('btnToggleGoalEditor')?.addEventListener('click', () => {
    const p = document.getElementById('goalEditorPanel');
    p.classList.toggle('hidden');
    if (!p.classList.contains('hidden')) {
      const g = state.goal || { title: 'Finansal Özgürlük', amount: 1000000, currency: 'TRY' };
      document.getElementById('goalTitleInput').value = g.title || '';
      document.getElementById('goalAmountInput').value = String(g.amount || 0).replace('.', ',');
      document.getElementById('goalCurrSelect').value = g.currency || 'TRY';
    }
  });
  document.getElementById('btnSaveGoal')?.addEventListener('click', () => {
    const amt = parseLocaleNum(document.getElementById('goalAmountInput').value);
    if (amt <= 0) return showToast('Geçerli bir hedef tutar girin');
    state.goal = {
      title: document.getElementById('goalTitleInput').value.trim() || 'Portföy Hedefi',
      amount: amt,
      currency: document.getElementById('goalCurrSelect').value
    };
    saveState();
    document.getElementById('goalEditorPanel').classList.add('hidden');
    renderAll();
    showToast('Birikim hedefi kaydedildi');
  });

  // Hızlı etiket ekleme
  document.querySelectorAll('.quick-tag-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const inp = document.getElementById('tradeTagsInput');
      const cur = parseTags(inp.value);
      const tg = btn.dataset.tag;
      if (!cur.includes(tg)) cur.push(tg);
      inp.value = cur.join(', ');
    });
  });

  // Manuel fiyat güncelleme (TEFAS / özel varlıklar)
  document.getElementById('btnSaveManualPrice')?.addEventListener('click', () => {
    const sym = ui.activeDetailSymbol;
    const raw = parseLocaleNum(document.getElementById('detailManualPriceInput').value);
    if (!sym || raw <= 0) return showToast('Geçerli bir fiyat girin');
    const usdVal = state.displayCurrency === 'TRY' ? (raw / state.usdTry)
      : state.displayCurrency === 'EUR' ? (raw * (state.pricesUSD.EUR || 1)) : raw;
    state.pricesUSD[sym] = usdVal;
    state.priceSource = state.priceSource || {};
    state.priceSource[sym] = 'Manuel';
    state.manualPrices = state.manualPrices || {};
    state.manualPrices[sym] = { val: raw, curr: state.displayCurrency };
    saveState();
    renderAll();
    openAssetDetailModal(sym);
    showToast(`${sym} fiyatı güncellendi`);
  });

  document.getElementById('btnResetPlatformFilter')?.addEventListener('click', () => {
    ui.platformFilter = 'ALL';
    renderAll();
  });

  bindKasaEvents();
  document.getElementById('btnToggleZList')?.addEventListener('click', () => {
    ui.zListOpen = !ui.zListOpen;
    renderZReport();
  });
  document.getElementById('zMonthFilter').addEventListener('change', renderZReport);
  document.getElementById('zTagFilter')?.addEventListener('change', renderZReport);
  document.getElementById('zPlatformFilter')?.addEventListener('change', renderZReport);
  document.getElementById('zReportList').addEventListener('click', e => {
    const row = e.target.closest('.z-tx-row');
    if (row) openEditTxModal(row.dataset.editId);
  });

  ['editTxQty', 'editTxUnitUSD', 'editTxFeeUSD'].forEach(i => document.getElementById(i).addEventListener('input', recalcEditTotal));
  document.getElementById('btnCloseEditModal').addEventListener('click', () => document.getElementById('editTxModal').classList.add('hidden'));
  document.getElementById('btnSaveEditTx').addEventListener('click', saveEditedTransaction);
  document.getElementById('btnDeleteInEdit').addEventListener('click', () => {
    const id = document.getElementById('editTxId').value;
    const next = state.transactions.filter(t => t.id !== id);
    const tx = state.transactions.find(t => t.id === id);
    const short = tx && newOversell(next, tx.symbol);
    if (short && ui.confirmDeleteId !== id) {
      ui.confirmDeleteId = id;
      return showToast(`${short.date} tarihli ${tx.symbol} satışı karşılıksız kalır. Yine de silmek için tekrar Sil'e dokunun`);
    }
    ui.confirmDeleteId = null;
    state.transactions = next;
    saveState();
    document.getElementById('editTxModal').classList.add('hidden');
    renderAll();
    showToast('İşlem silindi');
  });
}

function refreshWorkerStatusUI() {
  const inp = document.getElementById('workerUrlInput');
  const badge = document.getElementById('workerStatusBadge');
  if (!badge) return;
  const wUrl = typeof getCloudWorkerUrl === 'function' ? getCloudWorkerUrl() : '';
  if (inp) inp.value = wUrl;
  if (wUrl) {
    badge.textContent = 'Bulut Worker Bağlı';
    badge.className = 'text-[10px] px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-400 mono';
  } else if (localProxyAvailable) {
    badge.textContent = 'Yerel Sunucu Aktif';
    badge.className = 'text-[10px] px-2 py-0.5 rounded bg-blue-500/15 text-blue-300 mono';
  } else {
    badge.textContent = 'Bağlı Değil';
    badge.className = 'text-[10px] px-2 py-0.5 rounded bg-amber-500/15 text-amber-300 mono';
  }
}

async function testAndSaveWorkerUrl() {
  const inp = document.getElementById('workerUrlInput');
  const msgEl = document.getElementById('workerTestMsg');
  const raw = (inp?.value || '').trim().replace(/\/+$/, '');
  if (!raw) {
    setCloudWorkerUrl('');
    refreshWorkerStatusUI();
    if (msgEl) { msgEl.textContent = 'Bulut Worker bağlantısı kaldırıldı.'; msgEl.className = 'text-[11px] text-slate-400'; }
    showToast('Bulut Worker adresi temizlendi');
    return;
  }
  if (!/^https?:\/\//i.test(raw)) {
    if (msgEl) { msgEl.textContent = 'URL https:// ile başlamalıdır.'; msgEl.className = 'text-[11px] text-rose-400'; }
    return;
  }
  if (msgEl) { msgEl.textContent = 'Bağlantı test ediliyor...'; msgEl.className = 'text-[11px] text-blue-400'; }
  try {
    const health = await fetchJSONDirect(`${raw}/api/health`, 8000);
    if (!health || !health.ok) throw new Error('Sağlık yanıtı alınamadı');
    setCloudWorkerUrl(raw);
    refreshWorkerStatusUI();
    const inf = await fetchJSONDirect(`${raw}/api/inflation`, 10000);
    const infTxt = inf?.annualPct ? ` • TCMB TÜFE %${inf.annualPct}` : '';
    if (msgEl) { msgEl.textContent = `✓ Bağlantı başarılı! (${health.service || 'Worker'}${infTxt})`; msgEl.className = 'text-[11px] text-emerald-400'; }
    showToast('Bulut canlı veri bağlandı!');
    refreshAllPrices();
  } catch (e) {
    if (msgEl) { msgEl.textContent = 'Bağlantı başarısız: Worker adresini kontrol edin.'; msgEl.className = 'text-[11px] text-rose-400'; }
    showToast('Worker bağlantısı başarısız');
  }
}

async function copyWorkerCodeToClipboard() {
  try {
    const res = await fetch('./cloudflare-worker/worker.js');
    if (!res.ok) throw new Error('Dosya okunamadı');
    const code = await res.text();
    await navigator.clipboard.writeText(code);
    showToast('worker.js kodu panoya kopyalandı!');
  } catch (e) {
    showToast('Kopyalanamadı — cloudflare-worker/worker.js dosyasını açın');
  }
}

function initIntroSplash() {
  const splash = document.getElementById('appIntroSplash');
  if (!splash) return;
  const dismiss = () => {
    if (splash.classList.contains('intro-hide')) return;
    splash.classList.add('intro-hide');
    setTimeout(() => splash.remove(), 500);
  };
  splash.addEventListener('click', dismiss, { once: true });
  const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  setTimeout(dismiss, reduced ? 250 : 1650);
}

function initPullToRefresh() {
  const indicator = document.getElementById('ptrIndicator');
  const icon = document.getElementById('ptrIcon');
  const text = document.getElementById('ptrText');
  if (!indicator || !icon || !text) return;

  const THRESHOLD = 46;
  const MAX_PULL = 80;
  let startY = 0;
  let startX = 0;
  let pulling = false;
  let armed = false;
  let refreshing = false;
  let pullDist = 0;

  const getScrollTop = () => window.scrollY || document.documentElement.scrollTop || document.body.scrollTop || 0;

  const isModalOpen = () => ['assetDetailModal', 'editTxModal', 'backupModal'].some(id => {
    const el = document.getElementById(id);
    return el && !el.classList.contains('hidden');
  });

  const resetUI = () => {
    indicator.style.opacity = '0';
    indicator.style.transform = 'translate(-50%, -24px)';
    icon.classList.remove('animate-spin');
    icon.style.transform = 'rotate(0deg)';
    text.textContent = 'Yenilemek için çek';
    armed = false;
    pullDist = 0;
  };

  document.addEventListener('touchstart', e => {
    if (refreshing || e.touches.length !== 1) return;
    if (getScrollTop() > 2 || isModalOpen()) return;
    if (e.target && e.target.closest('input, textarea, select')) return;
    startY = e.touches[0].clientY;
    startX = e.touches[0].clientX;
    pulling = true;
    armed = false;
    pullDist = 0;
  }, { passive: true });

  document.addEventListener('touchmove', e => {
    if (!pulling || refreshing) return;
    if (getScrollTop() > 2) { pulling = false; resetUI(); return; }
    const dy = e.touches[0].clientY - startY;
    const dx = Math.abs(e.touches[0].clientX - startX);
    if (dy <= 6) {
      if (pullDist > 0) resetUI();
      return;
    }
    if (dx > dy * 0.8 && pullDist === 0) {
      pulling = false;
      return;
    }
    if (e.cancelable) e.preventDefault();
    pullDist = Math.min(MAX_PULL, dy * 0.55);
    const ratio = Math.min(1, pullDist / THRESHOLD);
    indicator.style.opacity = String(Math.min(1, ratio * 1.2));
    indicator.style.transform = `translate(-50%, ${Math.round(-14 + pullDist * 0.5)}px)`;
    icon.style.transform = `rotate(${Math.round(ratio * 240)}deg)`;
    const nowArmed = pullDist >= THRESHOLD;
    if (nowArmed !== armed) {
      armed = nowArmed;
      text.textContent = armed ? 'Bırak, fiyatlar güncellensin' : 'Yenilemek için çek';
      if (armed && navigator.vibrate) try { navigator.vibrate(12); } catch (_) {}
    }
  }, { passive: false });

  const finishPull = async () => {
    if (!pulling) return;
    pulling = false;
    if (!armed || refreshing) {
      resetUI();
      return;
    }
    refreshing = true;
    indicator.style.opacity = '1';
    indicator.style.transform = 'translate(-50%, 10px)';
    icon.style.transform = '';
    icon.classList.add('animate-spin');
    text.textContent = 'Fiyatlar güncelleniyor...';
    try {
      await refreshAllPrices();
    } finally {
      setTimeout(() => {
        refreshing = false;
        resetUI();
      }, 350);
    }
  };

  document.addEventListener('touchend', finishPull, { passive: true });
  document.addEventListener('touchcancel', finishPull, { passive: true });
}

window.addEventListener('DOMContentLoaded', () => {
  initIntroSplash();
  initPullToRefresh();
  loadState();
  populatePlatformSelects();
  bindEvents();
  const today = localDateStr();
  document.getElementById('tradeDateInput').value = today;
  ui.autoTradeDate = today;
  document.getElementById('tradeFxInput').value = state.usdTry.toFixed(2).replace('.', ',');
  setDisplayCurrency(state.displayCurrency);
  selectAsset('VOO', 'Vanguard S&P 500 ETF', 'US');
  renderDcaTemplates();
  renderAll();
  const initNav = document.querySelector('.floating-dock .nav-btn.dock-active');
  if (initNav) requestAnimationFrame(() => updateDockSlider(initNav, true));
  window.addEventListener('resize', () => {
    const cur = document.querySelector('.floating-dock .nav-btn.dock-active');
    if (cur) updateDockSlider(cur, true);
  });
  document.fonts?.ready.then(() => {
    const cur = document.querySelector('.floating-dock .nav-btn.dock-active');
    if (cur) updateDockSlider(cur, true);
  });
  refreshAllPrices({ silent: true });

  // Arka planda sürekli otomatik canlı fiyat güncellemesi (her 30 sn + ekrana dönüşte)
  const LIVE_REFRESH_MS = 30000;
  setInterval(() => {
    if (!document.hidden && navigator.onLine !== false) {
      refreshAllPrices({ silent: true, light: true });
    }
  }, LIVE_REFRESH_MS);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) return;
    if (adoptOtherTabState()) renderAll();
    if (navigator.onLine !== false && Date.now() - _lastRefreshAt > 15000) {
      refreshAllPrices({ silent: true, light: true });
    }
  });
  window.addEventListener('storage', e => {
    if ((e.key === STORAGE_KEY || e.key === null) && adoptOtherTabState()) renderAll();
  });
  // Ana ekrana eklenen uygulamada tarayıcı yer açmak için kayıtları silmesin
  if (matchMedia('(display-mode: standalone)').matches) navigator.storage?.persist?.().catch(() => {});
  window.addEventListener('online', () => refreshAllPrices({ silent: true }));
});

// Service Worker kayıtlı (PWA desteği + otomatik taze güncelleme)
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('./service-worker.js', { updateViaCache: 'none' })
    .then(reg => reg.update().catch(() => {}))
    .catch(() => {});
  // İlk kurulumda sayfayı yenileme; yalnızca eski sürümün yerine yenisi geçince yenile
  let _swReloaded = !navigator.serviceWorker.controller;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (_swReloaded) return;
    _swReloaded = true;
    window.location.reload();
  });
}
