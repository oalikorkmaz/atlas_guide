# Atlas Guide — World Travel Guide & Route Planner

Varsayılan dil **İngilizce**; sağ üstteki EN/TR düğmeleriyle anında dil değiştirilir
(tercih `localStorage`'da saklanır). Yeni dil eklemek için `js/i18n.js` içindeki
`UI_STRINGS`'e ve `js/data.js`'teki metin alanlarına yeni dil anahtarı eklemek yeterlidir;
eksik çeviriler otomatik olarak İngilizceye düşer.

Tamamen **ücretsiz ve açık kaynaklı** kütüphanelerle çalışan interaktif gezi rehberi.
**Hiçbir API anahtarı, token veya üyelik gerektirmez.**

## Teknoloji Yığını

| Katman | Teknoloji | Not |
|---|---|---|
| 3D Küre | [CesiumJS](https://cesium.com/platform/cesiumjs/) 1.119 (CDN) | ion token **kullanılmaz**; uydu katmanı ücretsiz Esri World Imagery |
| 2D Harita | [Leaflet](https://leafletjs.com/) 1.9.4 (CDN) | OpenStreetMap altlığı |
| Arayüz | HTML5 + özel CSS3 (glassmorphism) + Vanilla JS (ES6+) | Framework yok |

## Çalıştırma

Herhangi bir statik sunucu yeterlidir:

```bash
# Seçenek 1 (Node)
npx http-server -p 8123 .

# Seçenek 2 (Python)
python -m http.server 8123
```

Ardından `http://localhost:8123` adresini açın. (`index.html` dosyasına çift
tıklayarak `file://` üzerinden açmak da çoğu tarayıcıda çalışır.)

## Özellikler

- **3D Küre ↔ 2D Harita geçişi** — sol üstteki butonlarla; pinler iki modda da senkron.
- **Kategoriye özel illüstrasyon pinler** — cami, antik tapınak, sıcak hava balonu,
  traverten ve kule için el çizimi düz-tasarım (flat) SVG ikonlar; tek kaynaktan hem
  Cesium billboard'ı hem Leaflet divIcon olarak kullanılır, hover'da büyür.
- **Otomatik küre dönüşü** — 3D modda küre boştayken yavaşça döner; etkileşimde durur,
  12 sn sonra devam eder (yakın zoom'da devreye girmez).
- **Pine tıkla → yumuşak uçuş** — Cesium `camera.flyTo` / Leaflet `map.flyTo` + sağ panel açılır.
- **Sağ bilgi paneli** — mekan görseli, rehber açıklaması, "Nasıl Gidilir?" (Google Maps
  yol tarifi yeni sekmede) ve gün gün **Önerilen Rehber Rotası** zaman çizelgesi.
- **Erişilebilirlik** — klavye odak halkaları, `Escape` ile panel kapatma,
  `prefers-reduced-motion` desteği, mobil uyumlu düzen.

## Dosya Yapısı

```
index.html      # İskelet: harita konteynerleri, kontroller, sidebar
css/style.css   # Tema, glassmorphism, sidebar animasyonu, pin stili
js/data.js      # DESTINATIONS dizisi (mock veri — 6 destinasyon)
js/app.js       # Cesium + Leaflet kurulumu, pinler, mod geçişi, panel mantığı
```

## Yeni Destinasyon Ekleme

`js/data.js` içindeki `DESTINATIONS` dizisine aynı şablonda bir nesne ekleyin
(`id`, `name`, `region`, `lat`, `lng`, `image`, `description`, `itinerary`).
Pinler her iki haritaya otomatik eklenir.
