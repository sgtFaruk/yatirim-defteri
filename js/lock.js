/* =====================================================================
   UYGULAMA KİLİDİ — 4 haneli şifre + (varsa) parmak izi / yüz tanıma
   Ayarlar yalnızca bu cihazda, portföy kaydından ayrı tutulur; yedek
   dosyasına girmez. Ekran kilididir: kayıtların kendisini şifrelemez.
   ===================================================================== */
(() => {
  const LOCK_KEY = 'yatirim_defteri_kilit';
  const PIN_LEN = 4, MAX_FAILS = 5, WAIT_MS = 30000, ITER = 150000;
  const root = document.documentElement;
  const $ = id => document.getElementById(id);
  const toB64 = buf => btoa(String.fromCharCode(...new Uint8Array(buf)));
  const fromB64 = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));

  const readCfg = () => { try { return JSON.parse(localStorage.getItem(LOCK_KEY)) || null; } catch (e) { return null; } };
  const writeCfg = cfg => {
    try {
      if (cfg) localStorage.setItem(LOCK_KEY, JSON.stringify(cfg)); else localStorage.removeItem(LOCK_KEY);
      return true;
    } catch (e) { showToast('Kilit ayarı kaydedilemedi'); return false; }
  };

  async function hashPin(pin, salt, iter) {
    const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(pin), 'PBKDF2', false, ['deriveBits']);
    return toB64(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: fromB64(salt), iterations: iter }, key, 256));
  }

  let mode = 'unlock'; // 'unlock' | 'verify' | 'new' | 'confirm'
  let typed = '', busy = false, first = '', pending = null, waitTimer = null, hiddenAt = 0, bioBusy = false;
  let bioAbort = null, hiddenByBio = false, autoTimer = null;

  const isLocked = () => root.classList.contains('yd-locked');
  const TITLES = { unlock: 'Şifreni gir', verify: 'Şu anki şifreni gir', new: 'Yeni 4 haneli şifre belirle', confirm: 'Yeni şifreyi tekrar gir' };

  function say(text, kind = '') {
    $('lockMsg').textContent = text;
    $('lockMsg').dataset.kind = kind;
  }
  function drawDots(kind = 'on') {
    [...$('lockDots').children].forEach((d, i) => { d.className = `lock-dot${i < typed.length ? ` ${kind}` : ''}`; });
  }
  const waitLeft = () => {
    const until = readCfg()?.until || 0;
    return until ? Math.min(WAIT_MS, Math.max(0, until - Date.now())) : 0; // saat geri alınsa da en fazla 30 sn
  };

  function showWait() {
    clearInterval(waitTimer);
    const tick = () => {
      const left = waitLeft();
      const on = left > 0 && (mode === 'unlock' || mode === 'verify');
      $('lockPad').classList.toggle('lock-wait', on);
      if (on) return say(`Çok fazla yanlış deneme. ${Math.ceil(left / 1000)} sn bekle`, 'bad');
      clearInterval(waitTimer);
      waitTimer = null;
      say(TITLES[mode]);
    };
    tick();
    if (waitLeft() > 0) waitTimer = setInterval(tick, 500);
  }

  function setMode(m) {
    mode = m;
    typed = '';
    drawDots();
    $('lockForgotBox').classList.add('hidden');
    $('lockOffer').classList.add('hidden');
    $('lockMain').classList.remove('hidden');
    $('lockBioKey').style.visibility = m === 'unlock' && readCfg()?.bio ? '' : 'hidden';
    $('lockLink').textContent = m === 'unlock' ? 'Şifremi unuttum' : 'Vazgeç';
    showWait();
  }

  function lock() {
    finishAsk(null);
    root.classList.add('yd-locked');
    setMode('unlock');
    autoBio();
  }
  function unlock() {
    root.classList.remove('yd-locked');
    clearTimeout(autoTimer);
    bioAbort?.abort(); // şifreyle açıldıysa bekleyen parmak izi isteği kapansın
    hiddenAt = 0; // parmak izi penceresi uygulamayı arka plana aldıysa hemen yeniden kilitlenmesin
    typed = '';
    drawDots();
  }

  // Ayarlardan şifre sorar; vazgeçilirse null döner
  function ask(m) {
    finishAsk(null);
    root.classList.add('yd-ask');
    setMode(m);
    return new Promise(res => { pending = res; });
  }
  function finishAsk(value) {
    root.classList.remove('yd-ask');
    first = '';
    const done = pending;
    pending = null;
    if (done) done(value);
  }

  const pause = ms => new Promise(r => setTimeout(r, ms));
  async function reject(text) {
    say(text, 'bad');
    drawDots('bad');
    $('lockDots').classList.add('lock-shake');
    await pause(500);
    $('lockDots').classList.remove('lock-shake');
    typed = '';
    drawDots();
  }

  async function submit() {
    busy = true;
    try {
      const pin = typed;
      if (mode === 'new') { first = pin; setMode('confirm'); return; }
      if (mode === 'confirm') {
        if (pin === first) return finishAsk(pin);
        await reject('İki şifre aynı değil, baştan belirle');
        first = '';
        const text = $('lockMsg').textContent;
        setMode('new');
        say(text, 'bad');
        return;
      }
      const cfg = readCfg();
      if (!cfg) { finishAsk(null); return unlock(); }
      const good = (await hashPin(pin, cfg.salt, cfg.iter)) === cfg.hash;
      if (good) {
        cfg.fails = 0; cfg.until = 0;
        writeCfg(cfg);
        if (mode === 'verify') return finishAsk(pin);
        drawDots('ok');
        await pause(120);
        return unlock();
      }
      cfg.fails = (cfg.fails || 0) + 1;
      const left = MAX_FAILS - cfg.fails;
      if (left <= 0) { cfg.fails = 0; cfg.until = Date.now() + WAIT_MS; }
      writeCfg(cfg);
      await reject(left > 0 ? `Yanlış şifre, ${left} hakkın kaldı` : 'Yanlış şifre');
      if (left <= 0) showWait();
    } catch (e) {
      console.warn('Kilit hatası:', e);
      await reject('Şifre denetlenemedi, tekrar dene');
    } finally { busy = false; }
  }

  function press(k) {
    if (busy || waitLeft() > 0 && (mode === 'unlock' || mode === 'verify')) return;
    if (k === 'del') { typed = typed.slice(0, -1); return drawDots(); }
    if (typed.length >= PIN_LEN) return;
    if (!typed) say(TITLES[mode]);
    typed += k;
    drawDots();
    if (typed.length === PIN_LEN) submit();
  }

  /* ---------------- PARMAK İZİ / YÜZ TANIMA ---------------- */
  const bioAvailable = async () => {
    try { return !!window.PublicKeyCredential && await PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable(); } catch (e) { return false; }
  };
  const random = n => crypto.getRandomValues(new Uint8Array(n));

  async function bioRegister() {
    bioBusy = true;
    try {
      const cred = await navigator.credentials.create({ publicKey: {
        challenge: random(32),
        rp: { name: 'Yatırım Defteri' },
        user: { id: random(16), name: 'Yatırım Defteri', displayName: 'Yatırım Defteri' }, // kişisel bilgi yazılmaz
        pubKeyCredParams: [{ type: 'public-key', alg: -7 }, { type: 'public-key', alg: -257 }],
        authenticatorSelection: { authenticatorAttachment: 'platform', userVerification: 'required', residentKey: 'discouraged' },
        timeout: 60000
      } });
      return cred ? toB64(cred.rawId) : '';
    } finally { bioBusy = false; hiddenAt = 0; }
  }

  async function bioUnlock(auto = false) {
    const cfg = readCfg();
    if (busy || bioBusy || mode !== 'unlock' || !cfg?.bio) return;
    bioBusy = true;
    bioAbort = new AbortController();
    say('Parmağını okut');
    try {
      const challenge = random(32);
      const res = await navigator.credentials.get({ signal: bioAbort.signal, publicKey: {
        challenge, userVerification: 'required', timeout: 60000,
        allowCredentials: [{ type: 'public-key', id: fromB64(cfg.bio), transports: ['internal'] }]
      } });
      const verified = (new Uint8Array(res.response.authenticatorData)[32] & 4) !== 0; // cihaz kişiyi gerçekten doğruladı mı
      const sent = JSON.parse(new TextDecoder().decode(res.response.clientDataJSON)).challenge;
      const mine = toB64(challenge).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
      if (!verified || sent !== mine) throw new Error('doğrulanmadı');
      if (!isLocked()) return;
      writeCfg({ ...readCfg(), fails: 0, until: 0 });
      unlock();
    } catch (e) {
      // Kendiliğinden açılan pencere kapatıldıysa hata gibi gösterme; kişi o sırada şifre yazıyorsa yazıyı değiştirme
      if (isLocked() && mode === 'unlock' && !typed && !busy && !waitLeft()) {
        if (auto) say(TITLES.unlock); else say('Doğrulanamadı, şifreni gir', 'bad');
      }
    } finally { bioBusy = false; bioAbort = null; }
  }

  // Kilit ekranı gelince bir kez kendiliğinden sorar. İntro bitmeden veya sayfa öne gelmeden sormaz (tarayıcı reddeder).
  function autoBio() {
    clearTimeout(autoTimer);
    if (!isLocked() || mode !== 'unlock' || document.hidden || !readCfg()?.bio || waitLeft() > 0) return;
    const intro = $('appIntroSplash');
    if ((intro && !intro.classList.contains('intro-hide')) || !document.hasFocus()) {
      autoTimer = setTimeout(autoBio, 200);
      return;
    }
    if (!typed && $('lockForgotBox').classList.contains('hidden')) bioUnlock(true);
  }

  // Yeni şifreden sonra parmak izini önerir; açılırsa true döner
  function offerBio() {
    finishAsk(null);
    $('lockMain').classList.add('hidden');
    $('lockForgotBox').classList.add('hidden');
    $('lockOffer').classList.remove('hidden');
    $('lockOfferErr').textContent = '';
    root.classList.add('yd-ask');
    return new Promise(res => { pending = res; });
  }
  async function acceptOffer() {
    if (bioBusy) return;
    $('lockOfferErr').textContent = '';
    try {
      const id = await bioRegister();
      if (!id) throw new Error('kimlik yok');
      finishAsk(writeCfg({ ...readCfg(), bio: id }));
    } catch (e) { $('lockOfferErr').textContent = 'Eklenemedi. Tekrar dene veya "Şimdi değil"e dokun'; }
  }

  /* ---------------- ŞİFREMİ UNUTTUM: sıfırla, yedekten dön ---------------- */
  function onLink() {
    if (mode !== 'unlock') return finishAsk(null);
    $('lockMain').classList.add('hidden');
    $('lockForgotBox').classList.remove('hidden');
    $('lockWipeInput').value = '';
    $('lockWipeErr').textContent = '';
  }
  function wipe() {
    if ($('lockWipeInput').value.trim().toLocaleUpperCase('tr-TR') !== 'SİL') {
      $('lockWipeErr').textContent = 'Devam etmek için kutuya SİL yaz';
      return;
    }
    try { sessionStorage.setItem('yd_wipe', '1'); } catch (e) {}
    location.reload(); // silme, uygulama kayıtları okumadan önce sayfanın başında yapılır
  }

  /* ---------------- AYARLAR ---------------- */
  let warnedBackup = false;
  async function renderSettings() {
    const cfg = readCfg();
    $('lockToggle').setAttribute('aria-checked', String(!!cfg));
    $('lockOptions').classList.toggle('hidden', !cfg);
    if (!cfg) return;
    $('lockBioToggle').setAttribute('aria-checked', String(!!cfg.bio));
    $('lockDelay').value = String(cfg.delay ?? 60);
    $('lockBioRow').classList.toggle('hidden', !(cfg.bio || await bioAvailable()));
  }

  async function savePin(pin) {
    const salt = toB64(random(16));
    const old = readCfg() || { delay: 60, bio: '' };
    return writeCfg({ ...old, salt, iter: ITER, hash: await hashPin(pin, salt, ITER), fails: 0, until: 0 });
  }

  async function toggleLock() {
    if (readCfg()) {
      if (await ask('verify') && writeCfg(null)) showToast('Uygulama kilidi kapatıldı');
      return renderSettings();
    }
    if (!window.crypto?.subtle) return showToast('Bu bağlantıda kilit kullanılamıyor (https gerekir)');
    const days = state.lastBackupDate ? (Date.now() - new Date(state.lastBackupDate).getTime()) / 86400000 : Infinity;
    if (state.transactions.length && days > 7 && !warnedBackup) {
      warnedBackup = true;
      return showToast('Önce "Tam Yedek İndir"e bas. Yedeksiz devam etmek için tekrar dokun');
    }
    const pin = await ask('new');
    if (pin && await savePin(pin)) {
      const bio = await bioAvailable() && await offerBio();
      showToast(bio ? 'Uygulama kilidi ve parmak izi açıldı' : 'Uygulama kilidi açıldı');
    }
    renderSettings();
  }

  async function changePin() {
    if (!await ask('verify')) return;
    const pin = await ask('new');
    if (pin && await savePin(pin)) showToast('Şifre değiştirildi');
  }

  async function toggleBio() {
    const cfg = readCfg();
    if (!cfg || bioBusy) return;
    if (cfg.bio) {
      writeCfg({ ...cfg, bio: '' });
      showToast('Parmak izi / yüz tanıma kapatıldı');
    } else {
      try {
        const id = await bioRegister();
        if (id && writeCfg({ ...readCfg(), bio: id })) showToast('Parmak izi / yüz tanıma açıldı');
      } catch (e) { showToast('Parmak izi / yüz tanıma eklenemedi'); }
    }
    renderSettings();
  }

  /* ---------------- ARKA PLAN ---------------- */
  function onVisibility() {
    const cfg = readCfg();
    if (!cfg) return root.classList.remove('yd-cover');
    if (document.hidden) {
      if (bioBusy) hiddenByBio = true; // gizleyen, telefonun kendi parmak izi penceresi
      if (!hiddenAt) hiddenAt = Date.now();
      root.classList.add('yd-cover'); // uygulama geçiş ekranında portföy görünmesin
      return;
    }
    const away = Date.now() - hiddenAt;
    if (hiddenAt && !isLocked() && !bioBusy && (away < 0 || away >= (cfg.delay ?? 60) * 1000)) lock();
    hiddenAt = 0;
    root.classList.remove('yd-cover');
    if (isLocked() && waitLeft() > 0) showWait();
    if (!hiddenByBio) autoBio(); // pencere kapanınca yeniden sorup döngüye girme
    hiddenByBio = false;
  }

  $('lockPad').addEventListener('click', e => {
    const k = e.target.closest('button')?.dataset.key;
    if (k === 'bio') bioUnlock(); else if (k) press(k);
  });
  $('lockOfferYes').addEventListener('click', acceptOffer);
  $('lockOfferNo').addEventListener('click', () => { if (!bioBusy) finishAsk(null); });
  $('lockLink').addEventListener('click', onLink);
  $('lockWipeBack').addEventListener('click', () => setMode('unlock'));
  $('lockWipeBtn').addEventListener('click', wipe);
  $('lockWipeInput').addEventListener('input', () => { $('lockWipeErr').textContent = ''; });
  document.addEventListener('keydown', e => {
    if (!(isLocked() || root.classList.contains('yd-ask')) || $('lockMain').classList.contains('hidden')) return;
    if (/^\d$/.test(e.key)) press(e.key);
    else if (e.key === 'Backspace') press('del');
    else if (e.key === 'Escape' && mode !== 'unlock') finishAsk(null);
    else return;
    e.preventDefault();
  });
  document.addEventListener('visibilitychange', onVisibility);
  $('btnOpenBackup').addEventListener('click', () => { warnedBackup = false; renderSettings(); });
  $('lockToggle').addEventListener('click', toggleLock);
  $('lockBioToggle').addEventListener('click', toggleBio);
  $('lockChangePin').addEventListener('click', changePin);
  $('lockDelay').addEventListener('change', e => { const cfg = readCfg(); if (cfg) writeCfg({ ...cfg, delay: Number(e.target.value) }); });

  if (isLocked()) { setMode('unlock'); autoBio(); }
})();
