# Country Heritage Bar Design

## Amaç

Kullanıcı bir ülke seçtiğinde, haritanın sol üstünde bulunan `Tarihî Yerler` çubuğu etkinleşir. Çubuk seçili ülkenin miras yerlerini mevcut sağ bilgi panelinde gösterir.

## Arayüz

- Çubuk, haritanın sol üstünde Leaflet katmanlarının üzerinde görünür.
- Başlangıçta pasiftir; ülke seçilmediğinde tıklanamaz ve kısa bir yönlendirme metni gösterir.
- Seçili ülke varken ülke adıyla birlikte etkin görünür.
- Tıklama, sağ paneli açar ve yalnızca seçili ülkenin sınırları içinde kalan tarihî yer kartlarını listeler.
- Yer kartına tıklama, mevcut ayrıntı paneli, rota ve bucket list davranışlarını değiştirmeden kullanır.

## Veri Akışı

1. `drawCountryHeritagePins(place)` seçili ülke için sınır içi UNESCO yerlerini filtreler.
2. Filtrelenmiş liste, ülke seçimi için saklanır ve çubuğun görünümü güncellenir.
3. Çubuk tıklanınca mevcut `renderAttractionsList` ile bu liste sağ panelde gösterilir.
4. Seçim yakınlaştırma ile temizlenirse çubuk tekrar pasifleştirilir.

## Hata ve Boş Durumlar

- Seçili ülkenin tarihî yeri yoksa çubuk etkin kalır; sağ panelde boş durum mesajı gösterilir.
- Ülke seçili değilken çubuk hiçbir panel açmaz.

## Doğrulama

- Statik testler çubuğun DOM elemanını, seçili ülke listesinin saklanmasını, çubuk tıklamasını ve seçim temizliğinde pasifleştirmeyi doğrular.
- Mevcut harita stabilite ve miras verisi testleri çalışmaya devam eder.
