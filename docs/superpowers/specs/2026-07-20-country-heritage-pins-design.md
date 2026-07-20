# Ülke bazlı dünya mirası pinleri tasarımı

## Amaç

Küresel haritayı temiz tutarken, bir ülkeye tıklandığında o ülkenin mümkün olan tüm doğrulanabilir popüler tarihî, kültürel ve doğal miras yerlerini pin olarak göstermek.

## Veri kaynağı ve kapsam

Veri derleme betiği UNESCO Dünya Mirası kayıtlarını birincil kaynak kabul eder; Wikidata, konum, çok dilli ad, kısa açıklama, görsel ve UNESCO dışında yaygın kabul gören önemli doğal/tarihî yerleri tamamlamak için kullanılır. Her kayıt ülke ISO-3 koduna, koordinatlara, Türkçe/İngilizce ada, açıklamaya, kategoriye ve görsele sahip olur.

Bu model, kaydı olmayan ülkelerde boş bir pin katmanı gösterir; başkent yedeklerini tarihî yer gibi sunmaz.

## Harita davranışı

- Global görünümde yalnızca ülke sınırları görünür; miras pinleri çizilmez.
- Ülke tıklaması ülkeyi 2D Leaflet görünümünde odaklar ve yalnızca o ülkeye ait miras pinlerini çizer.
- Başka bir ülkeye tıklama önceki ülkenin pinlerini temizleyip yenisini çizer.
- Global görünüme dönme mevcut temizleme akışını kullanır.
- Pin tıklaması mevcut detay paneli, bucket list ve kişisel rota işlevlerini kullanır.

## Performans ve hata yaklaşımı

Tüm dünya pinleri başlangıçta DOM'a eklenmez. Veri tek statik dosyada yer alsa bile ekranda aynı anda yalnızca etkin ülkenin pinleri bulunur. Koordinatı veya görseli olmayan kayıtlar veri üretiminde atlanır; bir ülkenin veri bölümü okunamazsa harita sınırı kullanılabilir kalır ve boş pin katmanı sunulur.

## Doğrulama

- Derleme testi, miras verisinin ülkelere ISO-3 koduyla bağlandığını ve geçerli koordinat içerdiğini denetler.
- Harita testi, global açılışta pin çizilmediğini; ülke seçiminin yalnızca seçili ülkenin pinlerini çizdiğini denetler.
- Tarayıcıda farklı iki ülke arasında geçiş, pin detayları, bucket list ve rota elle kontrol edilir.
