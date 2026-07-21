# Leaflet-Only Runtime Design

## Amaç

Atlas Guide, yalnızca Leaflet ile çalışan tek bir 2D harita uygulaması olacak. Sayfa yüklenirken veya çalışma sırasında Cesium'a erişilmeyecek.

## Kapsam

- `index.html` tek Leaflet harita konteynerini ve mevcut Leaflet bağımlılıklarını korur.
- `js/app.js` içindeki Cesium görüntüleyicisi, 3D durum değişkenleri, Cesium pin/rota çizimi ve mod değiştirici kaldırılır.
- Ülke seçimi, ülke sınırı vurgusu, UNESCO pinleri, yer ayrıntı paneli, bucket list ve rota çizimi Leaflet katmanları üzerinden çalışmaya devam eder.
- `test/map-stability.test.js`, uygulama kaynağının Cesium veya 3D mod referansı içermediğini doğrular.
- `README.md`, yalnızca Leaflet mimarisini, güncel başlatma komutunu ve gerçek dosya yapısını açıklar.

## Uygulama Akışı

1. Leaflet haritası sayfa açılışında görünür olarak başlatılır.
2. Ülke tıklaması sınırı odaklar, seçili sınırı vurgular ve yalnızca sınır içindeki miras pinlerini çizer.
3. Pin tıklaması mevcut ayrıntı paneli, bucket list ve Leaflet rota davranışlarını kullanır.
4. Yakınlaştırma seçili ülke eşiğinin altına indiğinde seçimi ve pinleri temizler.

## Hata Önleme ve Doğrulama

- Cesium'un küresel değişkenine hiçbir çalışma yolu başvurmayacağı için yüklenmeyen Cesium kaynaklı açılış hatası önlenir.
- Statik regresyon testleri HTML ve uygulama kaynağında Cesium/3D kalıntılarını engeller.
- Mevcut stabilite ve miras verisi testleri, doğrudan Node ile çalıştırılarak korunmuş davranışları doğrular.

## Kapsam Dışı

- Veri üretim formatlarında veya UNESCO/Türkiye verilerinin içeriğinde değişiklik yoktur.
- Harita tasarımı ya da kullanıcı akışlarına yeni özellik eklenmez.
