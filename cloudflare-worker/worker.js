/**
 * Yatırım Defteri — Ücretsiz Cloudflare Worker (7/24 Bulut Proxy & TCMB TÜFE)
 *
 * Güvenlik Sertleştirmeleri:
 * - Origin kısıtı: yalnızca yetkili alan adlarından gelen tarayıcı isteklerine izin verir.
 * - Host beyaz listesi: yalnızca 5 finansal veri sağlayıcıya proxy izni verir.
 * - Cloudflare Edge Önbellek: fiyat sorgularını 45 sn, TCMB TÜFE'yi 1 saat önbellekler.
 *
 * Kurulum / Güncelleme (30 saniye — tamamen ücretsiz, günde 100.000 istek):
 * 1) https://dash.cloudflare.com -> Workers & Pages -> Worker'ına tıkla -> Edit code
 * 2) Bu dosyanın tamamını yapıştırıp "Deploy" butonuna bas.
 */

const ALLOWED_HOSTS = new Set([
  'query1.finance.yahoo.com',
  'query2.finance.yahoo.com',
  'quote.cnbc.com',
  'api.coinmarketcap.com',
  'api.kucoin.com',
]);

// Kendi GitHub Pages adresini veya özel alan adını buradan yönetebilirsin
const ALLOWED_ORIGINS = new Set([
  'https://sgtfaruk.github.io',
  'http://localhost:8080',
  'http://127.0.0.1:8080',
]);

function isOriginAllowed(origin) {
  if (!origin) return true; // Yalnızca sağlık testi; veri uçları aşağıda ayrıca Origin ister
  if (ALLOWED_ORIGINS.has(origin)) return true;
  if (/^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin)) return true;
  return false;
}

function getCorsHeaders(origin) {
  const allowOrigin = origin && isOriginAllowed(origin) ? origin : 'https://sgtfaruk.github.io';
  return {
    'Access-Control-Allow-Origin': allowOrigin,
    'Access-Control-Allow-Methods': 'GET, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    Vary: 'Origin',
  };
}

const USER_AGENT =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36';

function jsonResponse(obj, status = 200, corsHeaders = {}, extraHeaders = {}) {
  return new Response(JSON.stringify(obj), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      ...corsHeaders,
      ...extraHeaders,
    },
  });
}

export default {
  async fetch(request, env, ctx) {
    const origin = request.headers.get('Origin') || '';
    const corsHeaders = getCorsHeaders(origin);

    if (!isOriginAllowed(origin)) {
      return jsonResponse({ error: 'Yetkisiz kaynak (Origin)' }, 403, corsHeaders);
    }

    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: corsHeaders });
    }

    if (request.method !== 'GET') {
      return jsonResponse({ error: 'Yalnızca GET desteklenir' }, 405, corsHeaders);
    }

    const url = new URL(request.url);

    // 1. Sağlık testi
    if (url.pathname === '/' || url.pathname === '/api/health') {
      return jsonResponse({ ok: true, service: 'yatirim-defteri-worker' }, 200, corsHeaders);
    }

    // Veri uçları yalnızca uygulamanın kendi sayfasından çağrılabilir (tarayıcı Origin'i her zaman gönderir)
    if (!origin) return jsonResponse({ error: 'Yetkisiz kaynak (Origin)' }, 403, corsHeaders);

    // 2. Resmi TCMB Yıllık TÜFE Enflasyon Ucu (1 saat önbellekli)
    if (url.pathname === '/api/inflation') {
      const cache = caches.default;
      const cacheKey = new Request(url.origin + '/api/inflation', { method: 'GET' });
      const cached = await cache.match(cacheKey);
      if (cached) {
        const cloned = new Response(cached.body, cached);
        Object.entries(corsHeaders).forEach(([k, v]) => cloned.headers.set(k, v));
        return cloned;
      }
      try {
        const tcmbUrl =
          'https://www.tcmb.gov.tr/wps/wcm/connect/TR/TCMB+TR/Main+Menu/Istatistikler/Enflasyon+Verileri/Tuketici+Fiyatlari';
        const resp = await fetch(tcmbUrl, { headers: { 'User-Agent': USER_AGENT } });
        const html = await resp.text();
        const m = html.match(/(\d{2}-\d{4})\s*<\/td>\s*<td[^>]*>\s*([0-9.,]+)\s*<\/td>/i);
        if (!m) return jsonResponse({ error: 'TCMB TÜFE verisi ayrıştırılamadı' }, 502, corsHeaders);
        const response = jsonResponse(
          {
            annualPct: parseFloat(m[2].replace(',', '.')),
            period: m[1],
            source: 'TCMB',
          },
          200,
          corsHeaders,
          { 'Cache-Control': 'public, max-age=3600' }
        );
        ctx.waitUntil(cache.put(cacheKey, response.clone()));
        return response;
      } catch (e) {
        return jsonResponse({ error: `TCMB hatası: ${e.message}` }, 502, corsHeaders);
      }
    }

    // 3. Güvenli Hisse / Altın / Borsa Proxy Ucu (45 sn önbellekli)
    if (url.pathname === '/api/proxy') {
      const target = url.searchParams.get('url') || '';
      let parsed;
      try {
        parsed = new URL(target);
      } catch (e) {
        return jsonResponse({ error: 'Geçersiz URL' }, 400, corsHeaders);
      }
      if (parsed.protocol !== 'https:' || !ALLOWED_HOSTS.has(parsed.hostname)) {
        return jsonResponse({ error: 'Bu adres için proxy izni yok' }, 403, corsHeaders);
      }

      const cache = caches.default;
      const cacheKey = new Request(url.origin + '/api/proxy?url=' + encodeURIComponent(target), { method: 'GET' });
      const cached = await cache.match(cacheKey);
      if (cached) {
        const cloned = new Response(cached.body, cached);
        Object.entries(corsHeaders).forEach(([k, v]) => cloned.headers.set(k, v));
        return cloned;
      }

      try {
        const resp = await fetch(target, {
          redirect: 'manual', // izinli olmayan bir adrese yönlendirilemesin
          headers: {
            'User-Agent': USER_AGENT,
            Accept: 'application/json, text/plain, */*',
            'Accept-Language': 'en-US,en;q=0.9',
          },
        });
        const body = await resp.arrayBuffer();
        const response = new Response(body, {
          status: resp.status,
          headers: {
            'Content-Type': 'application/json; charset=utf-8',
            'Cache-Control': resp.ok ? 'public, max-age=45' : 'no-store',
            ...corsHeaders,
          },
        });
        if (resp.ok) ctx.waitUntil(cache.put(cacheKey, response.clone()));
        return response;
      } catch (e) {
        return jsonResponse({ error: `Proxy hatası: ${e.message}` }, 502, corsHeaders);
      }
    }

    return jsonResponse({ error: 'Bulunamadı' }, 404, corsHeaders);
  },
};
