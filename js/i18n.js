/* ============================================================
   ATLAS GUIDE — Çoklu Dil Desteği (i18n)
   Varsayılan dil: İngilizce (en). Yeni dil eklemek için:
   1) UI_STRINGS'e yeni dil anahtarı ekleyin (ör. "de": {...})
   2) js/data.js içindeki metin alanlarına aynı anahtarı ekleyin
   3) index.html'deki dil değiştiriciye bir buton ekleyin
   Çevirisi eksik alanlar otomatik olarak İngilizceye düşer.
   ============================================================ */

const DEFAULT_LANG = "en";

const UI_STRINGS = {
  en: {
    appTitle: "Atlas Guide — World Travel Guide & Route Planner",
    brandName: "Atlas Guide",
    tagline: "World travel guide & route planner",
    view3d: "3D Globe View",
    view2d: "2D Map View",
    directions: "How to Get There?",
    routeTitle: "Suggested Guide Route",
    closePanel: "Close panel",
    photoOf: "Photo of",
    bucketListTitle: "✦ My Bucket List",
    bucketListEmpty: "Your bucket list is currently empty. Click on map pins and add them to your list!",
    backToList: "← Back to List",
    labelBucketList: "My List",
    addedToBucket: "Added to List",
    addToBucket: "Add to List",
    customRouteTitle: "Your Route Plan",
    customRouteEmpty: "Click on the small pins on the map to create your own custom route!",
    resetRoute: "Reset",
    addToRoute: "Add to Route",
    addedToRoute: "Remove from Route",
    backToCities: "← Back to Cities",
    attractionsTitle: "Attractions to Visit",
    backToAttractions: "← Back to Attractions",
    countryHeritage: "Historical Places",
    countryHeritageEmpty: "Select a country for historical places",
    searchPlaceholder: "Search destinations, cities...",
    searchEmpty: "No results found. Try a different search.",
  },
  tr: {
    appTitle: "Atlas Rehber — Dünya Gezi Rehberi ve Rota Planlayıcı",
    brandName: "Atlas Rehber",
    tagline: "Dünya tabanlı gezi rehberi & rota planlayıcı",
    view3d: "3D Küre Görünümü",
    view2d: "2D Harita Görünümü",
    directions: "Nasıl Gidilir?",
    routeTitle: "Önerilen Rehber Rotası",
    closePanel: "Paneli kapat",
    photoOf: "Fotoğraf:",
    bucketListTitle: "✦ Gezi Listem",
    bucketListEmpty: "Gezilecek yerler listeniz henüz boş. Haritadaki pinlere tıklayarak listeye ekleyebilirsiniz!",
    backToList: "← Listeye Dön",
    labelBucketList: "Listem",
    addedToBucket: "Listeye Eklendi",
    addToBucket: "Listeye Ekle",
    customRouteTitle: "Kişisel Gezi Planınız",
    customRouteEmpty: "Haritadaki küçük pinlere tıklayarak kendi rotanızı oluşturun!",
    resetRoute: "Sıfırla",
    addToRoute: "Rotaya Ekle",
    addedToRoute: "Rotadan Çıkar",
    backToCities: "← Şehirlere Dön",
    attractionsTitle: "Gezilecek Noktalar",
    backToAttractions: "← Gezilecek Yerlere Dön",
    countryHeritage: "Tarihî Yerler",
    countryHeritageEmpty: "Tarihî yerler için bir ülke seçin",
    searchPlaceholder: "Şehir, gezi yeri ara...",
    searchEmpty: "Sonuç bulunamadı. Farklı bir arama deneyin.",
  },
};
