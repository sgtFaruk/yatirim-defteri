# Güncellemeler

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
