# Atlas Guide — World Travel Guide & Route Planner

Varsayılan dil **İngilizce**; sağ üstteki EN/TR düğmeleriyle anında dil değiştirilir
(tercih `localStorage`'da saklanır). Yeni bir dil eklemek için `js/i18n.js` içindeki
`UI_STRINGS`'e dil anahtarını ekleyin. Uygulamanın yerelleştirilmiş yer metinleri
`js/turkiye-81-data.js`, `js/world-data.js` ve `js/world-heritage-data.js` dosyalarından
yüklenir; dünya ve UNESCO çıktıları oluşturulduğu için yeni dil desteğini önce ilgili
oluşturma betiklerine ekleyin, sonra veri dosyalarını yeniden üretin. Eksik çeviriler
otomatik olarak İngilizceye düşer.

Tamamen **ücretsiz ve açık kaynaklı** kütüphanelerle çalışan interaktif gezi rehberi.
**Hiçbir API anahtarı, token veya üyelik gerektirmez.**

## Teknoloji Yığını

| Katman | Teknoloji | Not |
|---|---|---|
| Harita | [Leaflet](https://leafletjs.com/) 1.9.4 (CDN) | Uygulamanın tek harita çalışma zamanı |
| Vektör altlık | [MapLibre GL Leaflet binding](https://github.com/maplibre/maplibre-gl-leaflet) | OpenFreeMap vektör altlığını Leaflet'e ekler |
| Arayüz | HTML5 + özel CSS3 (glassmorphism) + Vanilla JS (ES6+) | Framework yok |

## Çalıştırma

Uygulama yerel Node sunucusuyla çalışır. `8123` portunu kullanmak için:

```powershell
$env:PORT = 8123
npm start
```

Ardından [http://localhost:8123](http://localhost:8123) adresini açın. Sunucu portu
ayarlanmazsa `npm start` varsayılan olarak `3000` portunu kullanır.

## Özellikler

- **Ülke seçimi ve sınır vurgusu** — Dünya haritasından bir ülke seçildiğinde sınırı
  vurgulanır, harita seçime odaklanır ve ilgili ayrıntılar kenar panelinde gösterilir.
- **UNESCO Dünya Mirası pinleri** — Seçilen ülkenin UNESCO alanları haritada pin olarak
  gösterilir; bir pine tıklamak ayrıntı panelini açar.
- **İlgi noktaları ve rota** — Yerel ilgi noktaları seçilerek kişisel rota oluşturulur;
  seçili duraklar sıralanır ve haritada bir çizgiyle birleştirilir.
- **Bucket list** — Yerler "Gitmek istiyorum" listesine eklenip çıkarılabilir; liste
  tarayıcının `localStorage` alanında saklanır.
- **Erişilebilirlik ve uyumluluk** — Klavye odak halkaları, `Escape` ile panel kapatma,
  `prefers-reduced-motion` desteği ve mobil uyumlu düzen içerir.

## Dosya Yapısı

```
index.html                 # Sayfa iskeleti, Leaflet ve MapLibre CDN yüklemeleri
css/style.css              # Tema, glassmorphism, sidebar animasyonu ve pin stili
js/app.js                  # Leaflet kurulumu, ülke seçimi, pinler, rota ve panel mantığı
js/i18n.js                 # İngilizce/Türkçe arayüz metinleri
js/turkiye-81-data.js      # Oluşturulmuş Türkiye 81 il verisi
js/world-data.js           # Oluşturulmuş dünya ülke ve geometri verisi
js/world-heritage-data.js  # Oluşturulmuş, ülke bazlı UNESCO Dünya Mirası verisi
server.js                  # Yerel statik dosya ve ülke-bölge API sunucusu
```

## Veri Dosyalarını Yenileme

Oluşturulmuş dünya ve UNESCO veri dosyalarını kaynaklardan yeniden üretmek için:

```bash
npm run build:world
npm run build:heritage
```

Bu komutlar sırasıyla `js/world-data.js` ve `js/world-heritage-data.js` dosyalarını
yeniler. `js/turkiye-81-data.js` uygulamanın Türkiye il verisini içerir.
