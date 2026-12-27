/* Sayfa çizilmeden önce çalışır: intro tekrarını atlar, kilit açıksa portföyü gizler.
   Ayrı dosyadadır çünkü güvenlik kuralı (index.html, Content-Security-Policy) sayfa içi kod çalıştırmaz. */
try {
  if (sessionStorage.getItem('yd_intro_shown') === '1') {
    var introSplash = document.getElementById('appIntroSplash');
    if (introSplash) introSplash.remove();
  } else {
    sessionStorage.setItem('yd_intro_shown', '1');
  }
} catch (e) {}
try {
  if (sessionStorage.getItem('yd_wipe') === '1') { // "Şifremi unuttum" sıfırlaması
    ['yatirim_defteri_v1', 'portfoy_pro_v6', 'yatirim_defteri_kilit', 'yatirim_defteri_gemini_key', 'yatirim_defteri_bozuk_kopya'].forEach(function (k) { localStorage.removeItem(k); });
    sessionStorage.removeItem('yd_wipe');
    indexedDB.deleteDatabase('yatirim_defteri_gecmis');
  }
  if (localStorage.getItem('yatirim_defteri_kilit')) document.documentElement.classList.add('yd-locked');
} catch (e) {}
