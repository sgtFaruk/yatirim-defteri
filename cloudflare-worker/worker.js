/**
 * Yatırım Defteri — Ücretsiz Cloudflare Worker (7/24 Bulut Proxy & TCMB TÜFE)
 *
 * Kurulum (2 dakika, tamamen ücretsiz — günde 100.000 istek):
 * 1) https://dash.cloudflare.com -> Workers & Pages -> Create -> Create Worker
 * 2) İsim verin (ör. yatirim-defteri-api) -> Deploy -> Edit code
 * 3) Bu dosyanın tamamını yapıştırıp "Deploy" butonuna basın
 * 4) Oluşan https://yatirim-defteri-api.<hesabiniz>.workers.dev adresini
 *    Yatırım Defteri uygulamasında Yedekleme & Veri -> Bulut Canlı Veri alanına yapıştırın.
 */

const ALLOWED_HOSTS = new Set([
  'query1.finance.yahoo.com',
  'query2.finance.yahoo.com',
  'quote.cnbc.com',
  'api.coinmarketcap.com',
  'api.kucoin.com',
]);

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
};

const USER_AGENT =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36';

function jsonResponse(obj, status = 200, extraHeaders = {}) {
  return new Response(JSON.stringify(obj), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      ...CORS_HEADERS,
      ...extraHeaders,
    },
  });
}

export default {
  async fetch(request) {
    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: CORS_HEADERS });
    }

    const url = new URL(request.url);

    // 1. Sağlık testi
    if (url.pathname === '/' || url.pathname === '/api/health') {
      return jsonResponse({ ok: true, service: 'yatirim-defteri-worker' });
    }

    // 2. Resmi TCMB Yıllık TÜFE Enflasyon Ucu
    if (url.pathname === '/api/inflation') {
      try {
        const tcmbUrl =
          'https://www.tcmb.gov.tr/wps/wcm/connect/TR/TCMB+TR/Main+Menu/Istatistikler/Enflasyon+Verileri/Tuketici+Fiyatlari';
        const resp = await fetch(tcmbUrl, { headers: { 'User-Agent': USER_AGENT } });
        const html = await resp.text();
        const m = html.match(/(\d{2}-\d{4})\s*<\/td>\s*<td[^>]*>\s*([0-9.,]+)\s*<\/td>/i);
        if (!m) return jsonResponse({ error: 'TCMB TÜFE verisi ayrıştırılamadı' }, 502);
        return jsonResponse(
          {
            annualPct: parseFloat(m[2].replace(',', '.')),
            period: m[1],
            source: 'TCMB',
          },
          200,
          { 'Cache-Control': 'public, max-age=3600' }
        );
      } catch (e) {
        return jsonResponse({ error: `TCMB hatası: ${e.message}` }, 502);
      }
    }

    // 3. Güvenli Hisse / Altın / Borsa Proxy Ucu
    if (url.pathname === '/api/proxy') {
      const target = url.searchParams.get('url') || '';
      let parsed;
      try {
        parsed = new URL(target);
      } catch (e) {
        return jsonResponse({ error: 'Geçersiz URL' }, 400);
      }
      if (parsed.protocol !== 'https:' || !ALLOWED_HOSTS.has(parsed.hostname)) {
        return jsonResponse({ error: 'Bu adres için proxy izni yok' }, 403);
      }
      try {
        const resp = await fetch(target, {
          headers: {
            'User-Agent': USER_AGENT,
            Accept: 'application/json, text/plain, */*',
            'Accept-Language': 'en-US,en;q=0.9',
          },
        });
        const body = await resp.arrayBuffer();
        return new Response(body, {
          status: resp.status,
          headers: {
            'Content-Type': 'application/json; charset=utf-8',
            'Cache-Control': 'no-store',
            ...CORS_HEADERS,
          },
        });
      } catch (e) {
        return jsonResponse({ error: `Proxy hatası: ${e.message}` }, 502);
      }
    }

    return jsonResponse({ error: 'Bulunamadı' }, 404);
  },
};
