"""Yatırım Defteri - yerel sunucu.

Statik dosyaları sunar ve tarayıcının CORS kısıtı nedeniyle doğrudan
erişemediği Yahoo Finance uç noktaları için güvenli bir proxy sağlar.

Kullanım:  python server.py  [port]   (varsayılan port: 8080)
"""
import http.server
import json
import re
import socketserver
import sys
import urllib.error
import urllib.parse
import urllib.request

PORT = int(sys.argv[1]) if len(sys.argv) > 1 else 8080
ALLOWED_HOSTS = {
    "query1.finance.yahoo.com",
    "query2.finance.yahoo.com",
    "quote.cnbc.com",
    "api.coinmarketcap.com",
    "api.kucoin.com",
}
USER_AGENT = (
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 "
    "(KHTML, like Gecko) Chrome/124.0 Safari/537.36"
)


class Handler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        # Geliştirme sırasında eski dosyaların önbellekten gelmesini engelle
        if not self.path.startswith("/api/"):
            self.send_header("Cache-Control", "no-cache")
        super().end_headers()

    def do_GET(self):
        if self.path.startswith("/api/health"):
            payload = json.dumps({"ok": True, "service": "yatirim-defteri-local"}).encode("utf-8")
            self.send_response(200)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.send_header("Content-Length", str(len(payload)))
            self.end_headers()
            self.wfile.write(payload)
            return
        if self.path.startswith("/api/proxy"):
            return self.handle_proxy()
        if self.path.startswith("/api/inflation"):
            return self.handle_inflation()
        return super().do_GET()

    def send_json_error(self, status, message):
        # send_error Türkçe karakterli mesajda (latin-1) çöküp bağlantıyı koparıyordu
        body = json.dumps({"error": message}, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def handle_inflation(self):
        # TCMB resmi Tüketici Fiyatları (TÜFE) yıllık % değişim sayfası
        url = "https://www.tcmb.gov.tr/wps/wcm/connect/TR/TCMB+TR/Main+Menu/Istatistikler/Enflasyon+Verileri/Tuketici+Fiyatlari"
        try:
            req = urllib.request.Request(url, headers={"User-Agent": USER_AGENT})
            with urllib.request.urlopen(req, timeout=12) as resp:
                html = resp.read().decode("utf-8", errors="ignore")
            m = re.search(r"(\d{2}-\d{4})\s*</td>\s*<td[^>]*>\s*([0-9.,]+)\s*</td>", html)
            if not m:
                return self.send_json_error(502, "TCMB TÜFE verisi ayrıştırılamadı")
            period, raw_val = m.group(1), m.group(2).replace(",", ".")
            payload = json.dumps({
                "annualPct": float(raw_val),
                "period": period,
                "source": "TCMB",
            }).encode("utf-8")
            self.send_response(200)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.send_header("Content-Length", str(len(payload)))
            self.send_header("Cache-Control", "max-age=3600")
            self.end_headers()
            self.wfile.write(payload)
        except Exception as e:
            return self.send_json_error(502, f"TCMB hatası: {e}")

    def handle_proxy(self):
        query = urllib.parse.urlparse(self.path).query
        target = urllib.parse.parse_qs(query).get("url", [""])[0]
        parsed = urllib.parse.urlparse(target)
        if parsed.scheme != "https" or parsed.hostname not in ALLOWED_HOSTS:
            return self.send_json_error(403, "Bu adres için proxy izni yok")
        try:
            req = urllib.request.Request(target, headers={
                "User-Agent": USER_AGENT,
                "Accept": "application/json, text/plain, */*",
                "Accept-Language": "en-US,en;q=0.9",
            })
            with urllib.request.urlopen(req, timeout=12) as resp:
                body = resp.read()
                status = resp.status
        except urllib.error.HTTPError as e:
            body, status = e.read(), e.code
        except Exception as e:  # ağ hatası, zaman aşımı vb.
            return self.send_json_error(502, f"Proxy hatası: {e}")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(body)

    def log_message(self, fmt, *args):
        if self.path.startswith("/api/"):
            return  # proxy isteklerini konsola basma
        super().log_message(fmt, *args)


class ThreadedServer(socketserver.ThreadingMixIn, http.server.HTTPServer):
    daemon_threads = True
    allow_reuse_address = True


if __name__ == "__main__":
    with ThreadedServer(("127.0.0.1", PORT), Handler) as httpd:
        print(f"Yatırım Defteri çalışıyor: http://localhost:{PORT}")
        print("Durdurmak için Ctrl+C")
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            pass
