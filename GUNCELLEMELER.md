# Güncellemeler

## v54 — 2 Ocak 2027

### Kasa & Yıllık Özet (Rapor Sekmesi)
- **Birleşik Kasa & Yıllık Özet Kartı**: Rapor sekmesinin en altına aylık yatırım bütçeni elle girip yıllık bazda takip edebileceğin kompakt 12 aylık **Kasa** ızgarası eklendi ve **Yıllık Özet** ile tek kartta birleştirildi. Her yıl satırında hem ayrılan **Kasa** toplamı/ortalaması/yıllık değişimi hem de o yılın işlemlerinden otomatik hesaplanan **Yatırılan / Satış / Temettü** rakamları yan yana görünür.
- **İşlem Geçmişi Göster / Gizle**: Rapor sekmesindeki işlem listesi varsayılan olarak kapalı açılır; yanında işlem adedi ve `Göster / Gizle` düğmesi bulunur.
- **Sadeleştirme**: Aylık Kar-Zarar Özeti kartı kaldırıldı; tüm tutarlar Gizlilik Modu ve `₺ / $ / €` para birimi seçimine uyumlu çalışır.

## v51 — 31 Aralık 2026

### Yeni Özellikler
- **Günlük Portföy Değişimi**: Ana portföy kartında toplam tutarın yanında bugünkü net kâr/zarar ve ağırlıklı günlük `%` değişim canlı gösteriliyor (`₺ / $ / €` ve Gizlilik Modu uyumlu).
- **İleri Performans Metrikleri**: Büyüme & Kıyaslama grafiğinin altına seçili döneme göre **Yıllık Ort. (CAGR)**, **Maks. Düşüş (Max Drawdown + dip tarihi)**, **En İyi Gün** ve **En Kötü Gün** kartları eklendi.
- **Komisyon & Kurum Maliyeti**: Rapor sekmesine toplam ödenen komisyon, hacim oranı, işlem başına ortalama maliyet ve kurum bazlı komisyon dağılım çubukları eklendi (ay/etiket/kurum filtreleriyle senkron).

### Hata Düzeltmeleri & Mobil İyileştirmeler
- Varlık detay modalındaki *Fiyat Geçmişi* grafiği ve işlem geçmişi listesi artık seçili para birimiyle (`₺ / $ / €`) tam uyumlu gösteriliyor.
- Toplu CSV içe aktarma ve Kolay Ekle'de tokenize hisse/ETF algılaması ile kıymetli maden (`GAU`/`XAG`) canlı fiyat tazeleme düzeltildi.
- Büyüme özet metninde eksik veri kaynaklı `NaN` koruması ve CSV indirmede `ObjectURL` temizliği eklendi.
- Mobilde *Varlık Dağılımı* sapma rozetleri tek satıra sabitlendi, *Rapor → Net Alım Girişi* kutusu rahatlatıldı ve *Yıllık Özet* kart içine alındı.

## v45 — 27 Aralık 2026

### Parmak İzi ile Giriş
- Kilit ekranı gelince parmak izi / yüz tanıma kendiliğinden soruluyor. Vazgeçilirse şifre ekranı kalır, simgeye dokununca yeniden sorar.
- Şifre ilk belirlendiğinde, destekleyen telefonlarda parmak izini açmayı öneriyor.

## v44 — 27 Aralık 2026

### Kayıt Güvenliği
- Uygulama iki sekmede açıkken otomatik yenileme, diğer sekmede eklenen işlemi silebiliyordu; sekmeler artık birbirinin kaydını alıyor.
- Bozuk bir yedek veya kayıt uygulamayı açılmaz hâle getirmiyor; hatalı kayıtlar atlanıyor, okunamayan kaydın kopyası saklanıyor.
- Cihazda yer kalmayıp kayıt yapılamazsa uyarı veriyor. Yedek geri yüklerken mevcut işlemlerin silineceği soruluyor.
- Yılı yanlış yazılmış veya ileri tarihli işlem eklenemiyor.

### Otomatik Yenileme
- 30 saniyelik yenileme yalnızca eldeki varlıkları soruyor; kur 10 dakikada, TÜFE 6 saatte bir alınıyor. Daha az internet ve pil harcar.
- Yenilemede logolar ve dağılım halkası yanıp sönmüyor, açık filtre menüsü kapanmıyor. Fiyat alınamazsa "Canlı" yerine son güncelleme saati yazıyor.
- Aşağı çekerek yenileme sonucu her zaman bildiriyor. Gece açık kalan uygulamada işlem tarihi yeni güne geçiyor.

### Düzeltmeler
- Kurum yazılmadan yapılan satıştan sonra kurum dağılımının toplamı %100'ü aşmıyor. "Belirtilmedi" filtresi kısmen kurumsuz varlıkları da gösteriyor.
- Gizlilik modunda yedek akçe adetleri de gizleniyor.
- Çevrimdışı açılışta logo eksik kalmıyor; çok yavaş internette 4 saniye sonra kayıtlı kopya açılıyor.
- Yerel sunucu gizli klasörleri (`.git`) ve klasör listelerini açmıyor. Bulut Worker kodu yalnızca uygulamadan gelen isteklere veri veriyor (Cloudflare'e yeniden yapıştırılmalı).

## v43 — 27 Aralık 2026

- Yenile düğmesi kaldırıldı, fiyatlar 30 saniyede bir kendiliğinden güncelleniyor. Gizlilik düğmesi açıkken üstü çizili göz gösteriyor.

## v42 — 27 Aralık 2026

- Uygulama ve ana ekran logosu yeni boğa amblemi oldu.

## v41 — 27 Aralık 2026

### Bulut Ayarı
- Bulut Worker bölümü yedekleme penceresinde artık görünmez; pencere başlığına art arda 5 kez dokununca açılır.

## v40 — 27 Aralık 2026

### Güvenlik
- Kütüphaneler (Tailwind, Chart.js, jsPDF, Tesseract) ve yazı tipleri artık uygulamanın içinden yükleniyor (`vendor/`). Başka sitelerden kod indirilmiyor.
- İçerik güvenlik kuralı eklendi: yalnızca uygulamanın kendi kodu çalışır, yalnızca izinli fiyat/logo adreslerine bağlanılır. Özel Bulut Worker adresi `*.workers.dev` olmalıdır.
- Kullanılmayan iki aracı site (corsproxy.io, allorigins.win) koddan kaldırıldı.

### Şifreli Yedek
- Yedek dosyası şifreyle korunabilir (varsayılan açık, en az 8 karakter). Dosya şifresiz okunamaz; şifre unutulursa açılamaz.
- Yanlış şifrede veya bozuk dosyada mevcut kayıtlara dokunulmaz. Eski şifresiz yedekler açılmaya devam eder.

## v39 — 27 Aralık 2026

### Uygulama Kilidi
- İntrodan sonra 4 haneli şifre ekranı; destekleyen telefonlarda parmak izi / yüz tanıma. Yedekleme penceresinden açılır, başta kapalıdır.
- 5 yanlış denemede 30 saniye bekletir. Uygulama arka planda seçilen süreden uzun kalırsa yeniden kilitlenir; uygulama geçiş ekranında portföy görünmez.
- Şifre yalnızca cihazda, özeti alınarak saklanır; yedek dosyasına girmez. Unutulursa kayıtlar silinip yedekten geri yüklenir.

## v38 — 27 Aralık 2026

### Aylık Kar-Zarar Özeti
- "Net Akış" sütununun yerine o ayın gerçek kâr/zararı geldi: satıştan kazanç + temettü.
- Alım tutarı artık eksi ve kırmızı görünmüyor; altta toplam satırı var, boş değerler "–" ile gösteriliyor.

## v35 — 25 Aralık 2026

### Kolay Ekle
- Ekran görüntüsünü yorumlayan bölüm yeniden yazıldı: "12 Ağustos 2026" gibi yazılı tarihler, etiketi üstte duran düzenler, döviz ve fon işlemleri, komisyon + BSMV satırları, katalogda olmayan BIST hisseleri okunuyor.
- Adında "Dividend" geçen fonlar (ör. SCHD) artık temettü sanılmıyor; valör/takas tarihi işlem tarihi yerine yazılmıyor.
- Görsel iki farklı ayarla okunup karşılaştırılıyor. Adet × fiyat ± komisyon = toplam hesabı ve o günün piyasa fiyatı kontrol ediliyor; şüpheli alanlar sarı işaretleniyor.
- Mükerrer, toplamı tutmayan, ileri tarihli veya fiyatı piyasadan çok farklı kayıtlar ikinci dokunuş istiyor.
- Kapatılan Gemini modeli yenisiyle değiştirildi, yedek model eklendi; yapay zekânın cevabı da aynı kontrollerden geçiyor.
- Okuma motoru indirilemezse internet gelince sayfa yenilenmeden tekrar denenebiliyor; uzun görüntüler artık ezilmiyor.

## v34 — 25 Aralık 2026

### Düzeltme
- Ortalama maliyet artık temettüyle düşmüyor. Temettü daha önce hem maliyetten düşülüp hem ayrıca gösterildiği için kâra iki kez ekleniyordu.
- Varlık detayındaki başabaş fiyatı, temettü düşülmüş maliyeti göstermeye devam ediyor.
- Reel getiri, satılmış eski varlıkların enflasyonunu eldekilere yüklemiyor; her varlık kendi alış tarihine göre hesaplanıyor.

## v33 — 24 Aralık 2026

### Büyüme ve kıyaslama yenilendi
- Portföyün geçmiş değeri, her günün gerçek kapanış fiyatı ve kuruyla hesaplanıyor.
- Getiri, yatırılan ve çekilen paradan ayrıştırılıyor; para eklemek kazanç gibi görünmüyor.
- 1A, 3A, 6A, 1Y ve Tümü seçimi getiriyi de o döneme göre değiştiriyor.
- Aynı anda en fazla 3 kıyas seçilebiliyor: Altın, TÜFE, S&P 500, NASDAQ, BIST 100, BIST 30, Dolar.
- Hangi kıyasın geçildiği ve aradaki puan farkı yazıyor; grafikte gezinince tablo o günü gösteriyor.
- "Tutar" görünümü, portföy değerini net yatırılan parayla karşılaştırıyor.
- Geçmiş fiyatlar cihazda saklanıyor ve günde bir kez yenileniyor.
- Yeni dosya: `js/growth.js`

### Düzeltme
- Maliyet ve kâr/zarar, seçili para biriminde ve işlem günündeki kurla hesaplanıyor. Üst kart, varlık listesi, en çok kazandıranlar ve varlık detayı aynı hesabı kullanıyor.
- TL veya euro seçiliyken varlık listesinde dolar bazındaki getiri de ayrıca yazıyor.
- Rapor, aylık/yıllık özet, temettü takvimi ve varlık işlemleri de işlem günündeki kuru kullanıyor; TL ile yapılan işlem, girilen TL tutarıyla görünüyor.
- Rapor, PDF ve CSV tarihe göre yeniden eskiye sıralanıyor.
- İşlem düzenlerken veya geçmişe satış eklerken eldekinden fazla satış engelleniyor. Bir satışı karşılıksız bırakacak silme işlemi ikinci dokunuşta yapılıyor.
- CSV'ye aracı kurum ve etiketler eklendi; `;` içeren notlar kesilmiyor, tutarlar yuvarlanmıyor. Eski CSV dosyaları da okunuyor.
- Hedef ağırlıklar yalnızca toplam %100 olduğunda kaydediliyor.
- Kademeli alım simülatörü seçili para biriminde çalışıyor.
- Aylık ve yıllık özet tablolarında tutarlar telefonda bölünmüyor.
- Fiyatı olmayan TEFAS fonları, dolar kuruyla birlikte değer kazanmış görünmüyor; son işlemdeki TL fiyatı kullanılıyor.

### Dikkat
- Üst karttaki yüzde, eldeki varlıkların maliyetine göre kâr/zarardır. Büyüme bölümündeki getiri ise satılanları da içerir ve para giriş çıkışını ayırır; bu yüzden ikisi aynı olmayabilir.
- TEFAS fonlarının geçmiş fiyatı bulunmadığı için ara günler tahminidir; grafiğin altında belirtilir.
- TÜFE çizgisi, son yıllık oranın günlere yayılmasıyla hesaplanır. Endekslere temettü dahil değildir.

## v32 — 24 Aralık 2026

### Hesaplama ve kayıt
- Düzenli alım şablonu, tutarı adet alanına yazmıyor; adet tutara göre hesaplanıyor.
- Aynı gün yapılan alış ve satış doğru sırayla işleniyor.
- Eldeki adetten fazla satış, uyarı verilerek engelleniyor (İşlem Ekle ve Kolay Ekle).
- `15.000` ve `1.000.000` gibi binlik ayraçlı sayılar doğru okunuyor.
- İşlem düzenlemede küçük fiyatlar sıfırlanmıyor; adet, fiyat veya komisyon değişince toplam güncelleniyor.
- Reel getiri, satış sonrası kalan TL maliyetine göre hesaplanıyor.
- Hedefe kalan süre, son 6 takvim ayının net alımına göre hesaplanıyor.
- Temettü takvimi yalnızca son 12 ayı gösteriyor.
- BIST ve TÜFE kıyaslaması portföyle aynı para biriminde (USD) yapılıyor.

### Fiyat ve kur
- Kur servisi çalışmasa da diğer fiyatlar yenileniyor; hiçbir kaynağa ulaşılamazsa uyarı çıkıyor.
- Yenileme, elle yazılan birim fiyatın üstüne yazmıyor.
- Geçmiş tarihli işlemlerde o günün kapanışı ve kuru kullanılıyor; fiyat bulunamazsa alan boş kalıyor.
- Altın ve gümüşün günlük değişimi, platin ve paladyumun fiyatı geliyor.
- Yurt dışı borsalardaki EUR, GBP gibi fiyatlar USD'ye çevriliyor.
- Elle girilen fiyatlar, girildikleri para biriminde sabit kalıyor.

### İçe ve dışa aktarma
- Toplu CSV'de ondalık virgül, Türkçe işlem türleri ve GG.AA.YYYY tarihleri destekleniyor; hatalı satırlar atlanıp sayısı bildiriliyor.
- PDF raporu yeniden oluşuyor ve seçili filtrelere uyuyor. ğ, ş, ı, İ harfleri PDF'te g, s, i, I olarak yazılıyor.
- JSON yedeği geri yüklenince para birimi ve şablonlar da güncelleniyor.

### Diğer
- Kolay Ekle'de çift dokunuş ikinci kayıt açmıyor.
- Gizlilik modunda grafik ekseni ile listelerdeki adetler de gizleniyor.
- Gece 00:00-03:00 arasında tarih bir gün geri kalmıyor.
- "İ" harfi içeren aramalar ve kurum adları doğru eşleşiyor.
- Yerel sunucu, hata durumunda bağlantıyı koparmak yerine hata mesajı döndürüyor.

### Dikkat
- Düzeltmeler eski kayıtları değiştirmez. Önceki sürümlerde şablonla, toplu CSV ile veya düzenlenerek girilen işlemleri kontrol edin.

## v31
- Alt menüde seçili sekmeye kayan gösterge.
- İşlem formunda eşit alan yükseklikleri ve mobil taşma düzeltmeleri.
