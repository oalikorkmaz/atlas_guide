# Country Heritage Bar Design

## Amaç

Kullanıcı bir ülke seçtiğinde, haritanın sol üstünde bulunan `Tarihî Yerler` çubuğu etkinleşir. Çubuk seçili ülkenin miras pinlerini haritada açıp kapatır.

## Arayüz

- Çubuk, haritanın sol üstünde Leaflet katmanlarının üzerinde görünür.
- Başlangıçta pasiftir; ülke seçilmediğinde tıklanamaz ve kısa bir yönlendirme metni gösterir.
- Seçili ülke varken ülke adıyla birlikte etkin görünür.
- İlk tıklama, yalnızca seçili ülkenin sınırları içinde kalan tarihî yer pinlerini gösterir.
- İkinci tıklama, bu pinleri haritadan kaldırır.
- Bir pin görünürken tıklandığında mevcut ayrıntı paneli, rota ve bucket list davranışları değişmeden kullanılır.

## Veri Akışı

1. Ülke seçimi, sınır içi UNESCO yerlerini filtreler ve pinler çizilmeden ülke için saklar.
2. Çubuk tıklanınca saklanan yerler Leaflet pinleri olarak çizilir veya mevcut pin katmanı temizlenir.
3. Çubuğun etkin görünümü pinlerin açık/kapalı durumunu yansıtır.
4. Seçim yakınlaştırma ile temizlenirse çubuk tekrar pasifleştirilir ve pinler kaldırılır.

## Hata ve Boş Durumlar

- Seçili ülkenin tarihî yeri yoksa çubuk etkin kalır; tıklama haritaya pin eklemez.
- Ülke seçili değilken çubuk hiçbir panel açmaz.

## Doğrulama

- Statik testler çubuğun DOM elemanını, seçili ülke listesinin saklanmasını, pin aç/kapat tıklamasını ve seçim temizliğinde pasifleştirmeyi doğrular.
- Mevcut harita stabilite ve miras verisi testleri çalışmaya devam eder.
