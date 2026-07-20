# Leaflet-only harita tasarımı

## Amaç

Uygulamadaki 3D küre görünümünü tamamen kaldırmak ve harita deneyimini yalnızca Leaflet tabanlı 2D görünüm üzerinden sunmak. Bu, ilk yüklemeyi ve çalışma sırasındaki gereksiz kaynak tüketimini azaltır.

## Kapsam

- `index.html` içinden Cesium CDN kaynaklarını, 3D harita kapsayıcısını ve 3D/2D görünüm seçicisini kaldırmak.
- Uygulamayı doğrudan Leaflet 2D haritasıyla başlatmak.
- `js/app.js` içindeki Cesium başlatma, veri çizimi, hover, kamera, rota ve görünüm-değiştirme kodunu kaldırmak.
- Ülke sınırları, ülke odaklama, tarihî durak pinleri, arama, bucket list ve rota özelliklerini Leaflet üzerinde korumak.
- Kullanılmayan 3D çeviri anahtarlarını ve CSS kurallarını temizlemek.

## Davranış

Sayfa açıldığında Leaflet haritası görünür. Bir ülkeye tıklama o ülkeyi 2D görünümde odaklar. Yakınlaşılan/etkin kent için tarihî duraklar mevcut pinlerle gösterilir. Liste, rota ve detay paneli 2D akışta aynı verileri kullanır.

## Hata ve performans yaklaşımı

Cesium artık yüklenmeyeceği için ağ veya WebGL kaynaklı 3D başlatma hatası oluşmaz. Mevcut Canvas Leaflet renderer ve görünmez yedek ülke tıklama alanları korunur; bu, sınırı olmayan verilerde siyah nokta üretmeden seçilebilirliği sürdürür.

## Doğrulama

- Statik testler Cesium/3D başvurusunun yükleme yolunda kalmadığını ve Leaflet tek-mod başlangıcını doğrular.
- `node --check js/app.js` ile sözdizimi denetlenir.
- Tarayıcıda ülke seçimi, tarihî pin, bucket list ve rota akışı elle kontrol edilir.
