/* ============================================================
   ATLAS REHBER — Uygulama Mantığı
   Harita: Leaflet (OpenFreeMap vektör altlık, dil bazlı Latin etiketler)
   ============================================================ */

"use strict";

/* ------------------------------------------------------------
   0) ORTAK YARDIMCILAR
   ------------------------------------------------------------ */

// Pin boyutları (CSS piksel)
const PIN_W = 48;
const PIN_H = 48;

// Kategori → düz tasarımlı (flat) mini illüstrasyon SVG'leri.
// Roadtrippers tarzı: gövdesiz, renkli, resimli ikonlar. Her ikon
// 48x48 şeffaf tuvale çizilir; altta yumuşak zemin gölgesi vardır.
// Yeni kategori eklemek için buraya yeni bir SVG eklemek yeterlidir.
const PIN_ICONS = {
  // Cami: kurşuni kubbe, iki minare, altın alem
  cami: `
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="${PIN_W}" height="${PIN_H}">
    <ellipse cx="24" cy="44.5" rx="15" ry="2.6" fill="rgba(5,8,21,.28)"/>
    <rect x="5.6" y="17" width="3.8" height="26" rx="1.9" fill="#ece1cb"/>
    <rect x="38.6" y="17" width="3.8" height="26" rx="1.9" fill="#ece1cb"/>
    <polygon points="7.5,8.5 10.6,17 4.4,17" fill="#7c9db5"/>
    <polygon points="40.5,8.5 43.6,17 37.4,17" fill="#7c9db5"/>
    <rect x="4.9" y="24" width="5.2" height="2" rx="1" fill="#d9c9a8"/>
    <rect x="37.9" y="24" width="5.2" height="2" rx="1" fill="#d9c9a8"/>
    <rect x="11.5" y="27" width="25" height="16" rx="1.8" fill="#f4ead6"/>
    <path d="M24 9.5 C33.5 14 34.5 20.5 34.5 27 L13.5 27 C13.5 20.5 14.5 14 24 9.5 Z" fill="#8fb0c6"/>
    <rect x="23.35" y="4.6" width="1.3" height="5.4" fill="#c99b3f"/>
    <circle cx="24" cy="3.8" r="1.7" fill="#e8b84b"/>
    <path d="M20.8 43 v-6.4 a3.2 3.2 0 0 1 6.4 0 V43 Z" fill="#7c5b3a"/>
    <path d="M14.4 36 v-3.4 a1.9 1.9 0 0 1 3.8 0 V36 Z" fill="#b98d54"/>
    <path d="M29.8 36 v-3.4 a1.9 1.9 0 0 1 3.8 0 V36 Z" fill="#b98d54"/>
  </svg>`,

  // Antik kent: alınlıklı, sütunlu tapınak
  antik: `
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="${PIN_W}" height="${PIN_H}">
    <ellipse cx="24" cy="44.5" rx="17" ry="2.6" fill="rgba(5,8,21,.28)"/>
    <polygon points="24,5 43,15.5 5,15.5" fill="#efe8d8"/>
    <polygon points="24,8.4 38.4,15.5 9.6,15.5" fill="#e0d6c0"/>
    <rect x="7" y="15.5" width="34" height="3.4" rx="1" fill="#d9cfb8"/>
    <rect x="10"   y="20.5" width="4.2" height="17" rx="1.2" fill="#f2ecdd"/>
    <rect x="18.6" y="20.5" width="4.2" height="17" rx="1.2" fill="#f2ecdd"/>
    <rect x="27.2" y="20.5" width="4.2" height="17" rx="1.2" fill="#f2ecdd"/>
    <rect x="35.8" y="20.5" width="4.2" height="17" rx="1.2" fill="#f2ecdd"/>
    <rect x="9.2"  y="19" width="5.8" height="2" rx="1" fill="#ddd2ba"/>
    <rect x="17.8" y="19" width="5.8" height="2" rx="1" fill="#ddd2ba"/>
    <rect x="26.4" y="19" width="5.8" height="2" rx="1" fill="#ddd2ba"/>
    <rect x="35"   y="19" width="5.8" height="2" rx="1" fill="#ddd2ba"/>
    <rect x="7" y="38" width="34" height="3" rx="1" fill="#d9cfb8"/>
    <rect x="5" y="41" width="38" height="3" rx="1" fill="#cbc0a6"/>
  </svg>`,

  // Balon: turuncu-krem şeritli sıcak hava balonu
  balon: `
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="${PIN_W}" height="${PIN_H}">
    <ellipse cx="24" cy="44.5" rx="9" ry="2.2" fill="rgba(5,8,21,.28)"/>
    <path d="M24 2 C33.5 2 38 9 38 16 C38 24 30 29.5 27.5 32.5 L20.5 32.5 C18 29.5 10 24 10 16 C10 9 14.5 2 24 2 Z" fill="#e2574c"/>
    <path d="M24 2 C30 2 32.6 9 32.6 16 C32.6 24 27.6 29.5 26.2 32.5 L21.8 32.5 C20.4 29.5 15.4 24 15.4 16 C15.4 9 18 2 24 2 Z" fill="#f2b134"/>
    <path d="M24 2 C26.6 2 27.6 9 27.6 16 C27.6 24 25.5 29.5 25 32.5 L23 32.5 C22.5 29.5 20.4 24 20.4 16 C20.4 9 21.4 2 24 2 Z" fill="#f6e7c6"/>
    <line x1="20.5" y1="32.5" x2="21.5" y2="36.5" stroke="#8a5a33" stroke-width="1.1"/>
    <line x1="27.5" y1="32.5" x2="26.5" y2="36.5" stroke="#8a5a33" stroke-width="1.1"/>
    <rect x="20" y="36.5" width="8" height="6.4" rx="1.4" fill="#a06a3c"/>
    <rect x="20" y="38.6" width="8" height="1.2" fill="#7c4f2a"/>
  </svg>`,

  // Termal: turkuaz havuzlu beyaz travertenler ve buhar
  termal: `
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="${PIN_W}" height="${PIN_H}">
    <ellipse cx="24" cy="44.5" rx="17" ry="2.6" fill="rgba(5,8,21,.28)"/>
    <path d="M18 5.5 c-1.8 2.4 1.8 3.6 0 6" stroke="#bcd9e4" stroke-width="1.6" fill="none" stroke-linecap="round"/>
    <path d="M24 3.5 c-1.8 2.4 1.8 3.6 0 6" stroke="#bcd9e4" stroke-width="1.6" fill="none" stroke-linecap="round"/>
    <path d="M30 5.5 c-1.8 2.4 1.8 3.6 0 6" stroke="#bcd9e4" stroke-width="1.6" fill="none" stroke-linecap="round"/>
    <rect x="15" y="13.5" width="18" height="8" rx="4" fill="#f4f1ea"/>
    <ellipse cx="24" cy="14.5" rx="8.4" ry="2.6" fill="#79cfc9"/>
    <rect x="10" y="23" width="28" height="9" rx="4.5" fill="#efeadf"/>
    <ellipse cx="24" cy="24" rx="13" ry="3" fill="#8fd8d2"/>
    <rect x="6" y="33.5" width="36" height="9.5" rx="4.75" fill="#eae4d6"/>
    <ellipse cx="24" cy="34.5" rx="17" ry="3.4" fill="#a5e1dc"/>
  </svg>`,

  // Kule: bronz kafes kule (Eyfel silueti)
  kule: `
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="${PIN_W}" height="${PIN_H}">
    <ellipse cx="24" cy="44.5" rx="13" ry="2.6" fill="rgba(5,8,21,.28)"/>
    <path d="M24 3 C25 10 26.2 16.5 30 26.5 C31.8 31.2 34.8 36.5 38 41 L32.6 41 C29.8 36 26.8 31.5 24 28.6 C21.2 31.5 18.2 36 15.4 41 L10 41 C13.2 36.5 16.2 31.2 18 26.5 C21.8 16.5 23 10 24 3 Z" fill="#8a6f4d"/>
    <rect x="17.6" y="19.6" width="12.8" height="2.6" rx="1.3" fill="#a5885f"/>
    <rect x="12.4" y="31.6" width="23.2" height="2.8" rx="1.4" fill="#a5885f"/>
    <circle cx="24" cy="2.8" r="1.6" fill="#a5885f"/>
  </svg>`,

  // Şehir: Şık bir şehir silueti ve altın bayrak/kule
  sehir: `
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="${PIN_W}" height="${PIN_H}">
    <ellipse cx="24" cy="44.5" rx="14" ry="2.4" fill="rgba(5,8,21,.28)"/>
    <path d="M12 40V24h6v16h12V18h6v22h4V14H8v26h4z" fill="#7c9db5"/>
    <path d="M22 10V2h4v8h-4z" fill="#e8b84b"/>
    <circle cx="24" cy="18" r="3" fill="#e8b84b"/>
    <path d="M24 4L20 8h8L24 4z" fill="#e8b84b"/>
  </svg>`,
};

// Tanımsız kategori için yedek pin: altın nokta
const PIN_ICON_DEFAULT = `
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="${PIN_W}" height="${PIN_H}">
    <ellipse cx="24" cy="44.5" rx="9" ry="2.2" fill="rgba(5,8,21,.28)"/>
    <circle cx="24" cy="24" r="12" fill="#e8b84b" stroke="#0b1026" stroke-width="2"/>
    <circle cx="24" cy="24" r="4.5" fill="#0b1026"/>
  </svg>`;

// Kategorinin SVG kaynağını döndür
function getPinSvg(category) {
  return (PIN_ICONS[category] || PIN_ICON_DEFAULT).trim();
}

// Görsel yüklenemezse gösterilecek zarif yedek (harici istek yok)
const IMAGE_FALLBACK =
  "data:image/svg+xml;charset=utf-8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="600">
       <rect width="1200" height="600" fill="#10182f"/>
       <text x="600" y="300" fill="#e8b84b" font-family="Georgia, serif"
             font-size="44" text-anchor="middle">✦ Atlas Rehber</text>
     </svg>`
  );

// Sık kullanılan DOM referansları
const el = {
  leafletBox:      document.getElementById("leaflet-container"),
  btnCountryHeritage: document.getElementById("btn-country-heritage"),
  labelCountryHeritage: document.getElementById("label-country-heritage"),
  brandName:       document.getElementById("brand-name"),
  brandTag:        document.getElementById("brand-tagline"),
  langEn:          document.getElementById("btn-lang-en"),
  langTr:          document.getElementById("btn-lang-tr"),
  sidebar:         document.getElementById("sidebar"),
  sidebarX:        document.getElementById("sidebar-close"),
  image:           document.getElementById("place-image"),
  region:          document.getElementById("place-region"),
  name:            document.getElementById("place-name"),
  desc:            document.getElementById("place-description"),
  directions:      document.getElementById("btn-directions"),
  dirLabel:        document.getElementById("directions-label"),
  routeTitle:      document.getElementById("route-title"),
  itinerary:       document.getElementById("place-itinerary"),
  
  // New elements for bucket list
  btnBucketList:   document.getElementById("btn-bucket-list"),
  labelBucketList: document.getElementById("label-bucket-list"),
  btnBackToList:   document.getElementById("btn-back-to-list"),
  btnToggleBucket: document.getElementById("btn-toggle-bucket"),
  detailsView:     document.getElementById("sidebar-details-view"),
  bucketView:      document.getElementById("sidebar-bucket-view"),
  bucketItemsUl:   document.getElementById("bucket-list-items"),
  bucketEmptyState:document.getElementById("bucket-list-empty"),
  bucketListTitle: document.getElementById("bucket-list-title"),
  labelBucketEmpty:document.getElementById("label-bucket-empty"),
  labelBackToList: document.getElementById("label-back-to-list"),

  // New elements for custom route planner
  customRouteTitle: document.getElementById("custom-route-title"),
  customRouteSection: document.getElementById("sidebar-custom-route-section"),
  btnResetRoute:   document.getElementById("btn-reset-route"),
  customRouteEmpty:document.getElementById("custom-route-empty"),
  labelCustomRouteEmpty: document.getElementById("label-custom-route-empty"),
  customRouteList: document.getElementById("custom-route-list"),

  // New elements for attraction card browser
  btnBackToCities: document.getElementById("btn-back-to-cities"),
  labelBackToCities: document.getElementById("label-back-to-cities"),
  attractionsTitle: document.getElementById("attractions-title"),
  attractionsList: document.getElementById("sidebar-attractions-list"),
  attractionsSection: document.getElementById("sidebar-attractions-section"),

  // Elements for the single-attraction detail view
  btnBackToAttractions: document.getElementById("btn-back-to-attractions"),
  labelBackToAttractions: document.getElementById("label-back-to-attractions"),
  btnToggleRoute:  document.getElementById("btn-toggle-route"),
};

// Hiyerarşik Gezinme Durumları
let currentLevel = "country"; // "country" | "city"
let leafletCityLayer = null;
let leafletAttractionLayer = null;
let leafletAdm1Layer = null;
let activeCountry = null;
let countryRegionRequestId = 0;
let maplibreMapInstance = null;
let leafletCityPolygons = new Map();

// Sidebar içi görünüm durumu: hangi bilgi gösteriliyor?
// "city"       → şehir açıklaması + gezilecek yer kartları + rota listesi
// "attraction" → tek bir gezilecek yerin kendi bilgi paneli
let sidebarMode = "city";
let currentAttraction = null; // panelde açık olan tekil gezilecek yer
// Şehir görünümüne bucket list üzerinden mi yoksa haritadan mı girildi?
// "cities" → "Şehirlere Dön" gösterilir, "bucket" → "Listeye Dön" gösterilir
let navOrigin = "cities";

// Kişisel rota planlayıcı durumları
let activeCustomRoute = [];
let leafletSubMarkers = new Map();
let leafletCustomPolyline = null;
let activeHeritageCountryId = null;
let activeHeritageSelectionZoom = null;
let activeCountryHeritageGuide = null;
let countryHeritagePinsVisible = false;
const SHOW_ATTRACTION_MAP_PINS = true;

/* ------------------------------------------------------------
   0c) BUCKET LIST (GITMEK İSTİYORUM) YÖNETİMİ
   ------------------------------------------------------------ */

function getBucketList() {
  try {
    return JSON.parse(localStorage.getItem("atlas-bucket-list")) || [];
  } catch (e) {
    return [];
  }
}

function saveBucketList(list) {
  localStorage.setItem("atlas-bucket-list", JSON.stringify(list));
  updateBucketUI();
}

function isBucketItem(id) {
  return getBucketList().includes(id);
}

function toggleBucketItem(id) {
  let list = getBucketList();
  if (list.includes(id)) {
    list = list.filter(item => item !== id);
  } else {
    list.push(id);
  }
  saveBucketList(list);
  updateMapMarkersForBucket(id);
}

function updateMapMarkersForBucket(placeId) {
  const place = DESTINATIONS.find(d => d.id === placeId);
  if (!place) return;

  // 2D: şehir sınırı etiketindeki kalp önekini güncelle
  if (hoveredCityId === placeId) {
    cityHoverTooltip.setContent(cityTooltipText(place));
  }
}

function updateBucketUI() {
  const list = getBucketList();
  
  if (list.length > 0) {
    el.btnBucketList.classList.add("has-items");
    el.labelBucketList.textContent = `${t("labelBucketList")} (${list.length})`;
  } else {
    el.btnBucketList.classList.remove("has-items");
    el.labelBucketList.textContent = t("labelBucketList");
  }

  el.bucketItemsUl.innerHTML = "";
  if (list.length === 0) {
    el.bucketEmptyState.style.display = "block";
  } else {
    el.bucketEmptyState.style.display = "none";
    
    list.forEach(id => {
      const place = DESTINATIONS.find(d => d.id === id);
      if (!place) return;

      const li = document.createElement("li");
      li.className = "bucket-list-item";
      
      li.addEventListener("click", (e) => {
        if (e.target.closest(".bucket-list-item__remove")) return;
        focusPlace(place, "bucket");
      });

      const img = document.createElement("img");
      img.className = "bucket-list-item__img";
      img.src = place.image;
      img.alt = loc(place.name);
      img.onerror = () => { img.src = IMAGE_FALLBACK; };

      const info = document.createElement("div");
      info.className = "bucket-list-item__info";

      const title = document.createElement("h4");
      title.className = "bucket-list-item__title";
      title.textContent = loc(place.name);

      const region = document.createElement("span");
      region.className = "bucket-list-item__region";
      region.textContent = loc(place.region);

      info.append(title, region);

      const removeBtn = document.createElement("button");
      removeBtn.className = "bucket-list-item__remove";
      removeBtn.type = "button";
      removeBtn.innerHTML = `
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
          <path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M10 11v6M14 11v6"/>
        </svg>
      `;
      removeBtn.addEventListener("click", () => {
        toggleBucketItem(id);
        if (currentPlace && currentPlace.id === id) {
          el.btnToggleBucket.classList.remove("is-active");
        }
      });

      li.append(img, info, removeBtn);
      el.bucketItemsUl.appendChild(li);
    });
  }
}

function showSidebarView(viewName) {
  if (viewName === "details") {
    el.detailsView.classList.remove("is-hidden");
    el.bucketView.classList.add("is-hidden");
  } else {
    el.detailsView.classList.add("is-hidden");
    el.bucketView.classList.remove("is-hidden");
    // Not: burada activeCustomRoute'u SİLMİYORUZ — bucket listesine göz atmak
    // kullanıcının o an bir şehirde oluşturduğu kişisel rotayı bozmamalı.
  }
}

/* ------------------------------------------------------------
   0b) DİL DURUMU (i18n) — varsayılan İngilizce
   ------------------------------------------------------------ */

// Kaydedilmiş tercih varsa onu, yoksa varsayılan dili kullan
let currentLang = localStorage.getItem("atlas-lang") || DEFAULT_LANG;
if (!UI_STRINGS[currentLang]) currentLang = DEFAULT_LANG;

// Arayüz metni çevirisi (eksik anahtar → İngilizce)
function t(key) {
  return UI_STRINGS[currentLang][key] ?? UI_STRINGS[DEFAULT_LANG][key] ?? key;
}

// Veri alanı çevirisi: { en, tr, ... } nesnesinden aktif dili seç
function loc(field) {
  if (typeof field === "string") return field; // dil bağımsız alan
  return field[currentLang] ?? field[DEFAULT_LANG];
}

// 2D harita altlığı: seçilen dile göre Latin alfabesi öncelikli etiket ifadesi
function getMapLabelTextField(lang, { roadsOnly = false } = {}) {
  const primary = lang === "tr" ? "name:tr" : "name:en";
  const latinOnly = [
    "coalesce",
    ["get", primary],
    ["get", "name:en"],
    ["get", "name:latin"],
    ["get", "int_name"],
    ["get", "ref"],
  ];
  if (roadsOnly) return latinOnly;

  const withLocalFallback = [
    "coalesce",
    ["get", primary],
    ["get", "name:en"],
    ["get", "name:latin"],
    ["get", "int_name"],
    ["get", "name"],
    ["get", "ref"],
  ];
  // name:nonlatin varsa (Japonca, Arapça vb.) ham "name"e düşme
  return ["case", ["has", "name:nonlatin"], latinOnly, withLocalFallback];
}

function isRoadLabelLayer(layerId) {
  return /^highway-name|^waterway_line_label|^water_name_line_label/.test(layerId);
}

// OpenFreeMap vektör katmanlarındaki coğrafi etiketleri güncelle (kalkan/ref katmanları hariç)
function updateBaseMapLabels(lang) {
  const map = maplibreMapInstance;
  if (!map || !map.isStyleLoaded()) return;

  for (const layer of map.getStyle().layers) {
    if (layer.type !== "symbol" || !layer.layout?.["text-field"]) continue;
    if (/shield|road_shield/i.test(layer.id)) continue;
    const textField = getMapLabelTextField(lang, { roadsOnly: isRoadLabelLayer(layer.id) });
    map.setLayoutProperty(layer.id, "text-field", textField);
  }
}

// Panelde açık olan mekan — dil değişince içerik yeniden çizilir
let currentPlace = null;


/* ------------------------------------------------------------
   2b) HİYERARŞİK GEZİNME VE ÇEVRESEL NOKTALAR (ATTRACTIONS) MANTIĞI
   ------------------------------------------------------------ */

function toggleLevel(level, place = null) {
  currentLevel = level;

  if (level === "country") {
    // 1. Rotaları temizle
    clearRoutes();
    if (leafletAttractionLayer) {
      leafletAttractionLayer.clearLayers();
    }
    if (leafletAdm1Layer) {
      leafletAdm1Layer.clearLayers();
      leafletMap.removeLayer(leafletAdm1Layer);
    }
    activeCountry = null;
    activeHeritageCountryId = null;
    activeHeritageSelectionZoom = null;

    // 2. Şehir pinlerini göster
    syncCityBoundaryVisibility();

    // 3. Uzaktan/Ülkeden bakış açısına uç
    leafletMap.flyTo([20, 0], 2, { duration: 1.8 });

    // 4. Paneli kapat
    closeSidebar();
  } else if (level === "city" && place) {
    // 1. Şehir pinlerini gizle
    if (leafletCityLayer) {
      leafletMap.removeLayer(leafletCityLayer);
    }
    if (leafletAdm1Layer) {
      leafletMap.removeLayer(leafletAdm1Layer);
    }
    // 2. Gezilecek alt noktaları haritaya çiz
    drawLeafletAttractions(place);

    // 3. Paneli doldur ve kartları listele
    openSidebar(place);
    renderAttractionsList(place);
    renderCustomRouteInSidebar();
  }
}

function clearRoutes() {
  leafletSubMarkers.clear();
  if (leafletCustomPolyline && leafletMap.hasLayer(leafletCustomPolyline)) {
    leafletMap.removeLayer(leafletCustomPolyline);
  }
  leafletCustomPolyline = null;

  activeCustomRoute = [];
}

function drawLeafletAttractions(place) {
  if (leafletAttractionLayer) {
    leafletAttractionLayer.clearLayers();
  }
  leafletSubMarkers.clear();
  leafletCustomPolyline = null;

  if (!SHOW_ATTRACTION_MAP_PINS) return;
  if (!place.attractions || place.attractions.length === 0) return;

  place.attractions.forEach((att) => {
    // Küçük SVG Pin İkonu
    const subIcon = L.divIcon({
      className: "",
      html: `<div class="sub-pin">${getPinSvg(att.category || "antik")}</div>`,
      iconSize: [28, 28],
      iconAnchor: [14, 28],
    });

    const marker = L.marker([att.lat, att.lng], {
      icon: subIcon,
      title: loc(att.name),
    })
      .addTo(leafletAttractionLayer)
      .on("click", (e) => {
        L.DomEvent.stopPropagation(e);
        if (currentLevel === "country") {
          focusPlace(place);
        }
        openAttractionDetail(att);
      });

    leafletSubMarkers.set(att.id, marker);
  });
}


function toggleAttractionInRoute(att) {
  const index = activeCustomRoute.findIndex((item) => item.id === att.id);
  if (index > -1) {
    activeCustomRoute.splice(index, 1);
  } else {
    activeCustomRoute.push(att);
  }

  // Pinlerdeki sıra numaralarını ve vurguları güncelle
  if (currentPlace && currentPlace.attractions) {
    currentPlace.attractions.forEach((item) => {
      updateAttractionVisuals(item);
    });
  }

  redrawCustomRouteLines();
  renderCustomRouteInSidebar();
  renderAttractionsList(currentPlace); // Kartlardaki butonların durumunu güncelle (Rotadan Çıkar / Rotaya Ekle)
}

function updateAttractionVisuals(att) {
  const attId = att.id;
  const isSelected = activeCustomRoute.some((item) => item.id === attId);
  const orderIndex = activeCustomRoute.findIndex((item) => item.id === attId) + 1;

  // Leaflet Marker güncelle
  const marker = leafletSubMarkers.get(attId);
  if (marker) {
    const element = marker.getElement();
    if (element) {
      const pinDiv = element.querySelector(".sub-pin");
      if (pinDiv) {
        pinDiv.classList.toggle("is-selected", isSelected);
        if (isSelected) {
          pinDiv.setAttribute("data-order", orderIndex);
        } else {
          pinDiv.removeAttribute("data-order");
        }
      }
    }
  }
}

function redrawCustomRouteLines() {
  if (leafletCustomPolyline && leafletMap.hasLayer(leafletCustomPolyline)) {
    leafletMap.removeLayer(leafletCustomPolyline);
  }
  leafletCustomPolyline = null;

  if (activeCustomRoute.length > 1) {
    leafletCustomPolyline = L.polyline(
      activeCustomRoute.map((item) => [item.lat, item.lng]),
      { color: "#e8b84b", weight: 4, opacity: 0.8, dashArray: "6, 8" }
    ).addTo(leafletMap);
  }
}

function renderCustomRouteInSidebar() {
  el.customRouteList.innerHTML = "";

  if (activeCustomRoute.length === 0) {
    el.customRouteEmpty.style.display = "block";
    el.btnResetRoute.style.display = "none";
  } else {
    el.customRouteEmpty.style.display = "none";
    el.btnResetRoute.style.display = "block";

    activeCustomRoute.forEach((att, index) => {
      const li = document.createElement("li");
      li.className = "custom-route-item";

      const num = document.createElement("span");
      num.className = "custom-route-item__number";
      num.textContent = index + 1;

      const name = document.createElement("span");
      name.className = "custom-route-item__name";
      name.textContent = loc(att.name);

      const removeBtn = document.createElement("button");
      removeBtn.className = "custom-route-item__remove";
      removeBtn.type = "button";
      removeBtn.innerHTML = `
        <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
          <path d="M18 6L6 18M6 6l12 12"/>
        </svg>
      `;
      removeBtn.addEventListener("click", () => {
        toggleAttractionInRoute(att);
      });

      li.append(num, name, removeBtn);
      el.customRouteList.appendChild(li);
    });
  }
}

function renderAttractionsList(city) {
  el.attractionsList.innerHTML = "";
  if (!city.attractions) return;

  city.attractions.forEach((att) => {
    const card = document.createElement("div");
    card.className = "attraction-card";
    card.id = `card-${city.id}-${att.id}`;

    // Kart tıklandığında o gezilecek yerin kendi bilgi paneli açılsın
    card.addEventListener("click", (e) => {
      if (e.target.closest(".attraction-card__btn")) return;
      openAttractionDetail(att);
    });

    const header = document.createElement("div");
    header.className = "attraction-card__header";

    const title = document.createElement("h4");
    title.className = "attraction-card__title";
    title.textContent = loc(att.name);

    header.append(title);

    const desc = document.createElement("p");
    desc.className = "attraction-card__desc";
    desc.textContent = loc(att.description);

    const btn = document.createElement("button");
    btn.className = "attraction-card__btn";
    btn.type = "button";

    const isSelected = activeCustomRoute.some((item) => item.id === att.id);
    btn.textContent = isSelected ? t("addedToRoute") : t("addToRoute");
    btn.classList.toggle("is-active", isSelected);

    btn.addEventListener("click", () => {
      toggleAttractionInRoute(att);
    });

    card.append(header, desc, btn);
    el.attractionsList.appendChild(card);
  });
}

// Kamerayı tek bir gezilecek yere yumuşakça yaklaştır
function flyToAttraction(att) {
  leafletMap.flyTo([att.lat, att.lng], 14, { duration: 1.0 });
}

/* ------------------------------------------------------------
   2) LEAFLET — 2D HARİTA (OpenFreeMap vektör altlık)
   ------------------------------------------------------------ */

const leafletMap = L.map("leaflet-container", {
  center: [20, 0],
  zoom: 2,
  minZoom: 1,
  zoomControl: false,  // varsayılan sol üst kontrol butonlarımızla çakışıyor
  worldCopyJump: true, // yatay kaydırmada pinler kopyada da görünsün
  maxBounds: [[180, -Infinity], [-180, Infinity]],
  maxBoundsViscosity: 1,
  renderer: L.canvas({ padding: 0.5 }),
});

// Zoom kontrolünü sağ alta al (sol üst, görünüm butonlarına ayrılmıştır)
L.control.zoom({ position: "bottomright" }).addTo(leafletMap);

// Vektör altlık — EN/TR seçimine göre Latin etiketler (API anahtarı gerekmez)
const leafletBaseGlLayer = L.maplibreGL({
  style: "https://tiles.openfreemap.org/styles/liberty",
}).addTo(leafletMap);

leafletBaseGlLayer.getMaplibreMap().on("load", () => {
  maplibreMapInstance = leafletBaseGlLayer.getMaplibreMap();
  updateBaseMapLabels(currentLang);
});

// Leaflet kapsayıcısı değiştiğinde vektör taban haritasını da yenile.
// Aksi halde MapLibre canvas'ı eski boyutta kalıp boş bir alan bırakabilir.
let mapResizeFrame = null;
function syncMapViewport() {
  if (mapResizeFrame) cancelAnimationFrame(mapResizeFrame);
  mapResizeFrame = requestAnimationFrame(() => {
    mapResizeFrame = null;
    leafletMap.invalidateSize({ pan: false });
    leafletBaseGlLayer.getMaplibreMap()?.resize();
  });
}

function refreshVectorBaseMap() {
  const vectorMap = leafletBaseGlLayer.getMaplibreMap();
  vectorMap?.resize();
  vectorMap?.triggerRepaint();
}

const resizeObserver = new ResizeObserver(syncMapViewport);
resizeObserver.observe(el.leafletBox);
window.addEventListener("resize", syncMapViewport);
leafletMap.on("moveend zoomend", refreshVectorBaseMap);

const mapWrapper = el.leafletBox.closest(".map-wrapper");
mapWrapper?.addEventListener("transitionend", (event) => {
  if (event.target === mapWrapper && event.propertyName === "width") {
    syncMapViewport();
  }
});

// Aynı canvas pinleri Leaflet tarafında divIcon olarak kullan.
// Dış div hover animasyonunu taşır (Leaflet konum için transform
// kullandığından ölçekleme iç öğede yapılmalıdır → bkz. css .pin).
const leafletIconCache = new Map();
function getLeafletIcon(category) {
  if (!leafletIconCache.has(category)) {
    leafletIconCache.set(
      category,
      L.divIcon({
        className: "", // Leaflet'in varsayılan kare stilini iptal et
        html: `<div class="pin">${getPinSvg(category)}</div>`, // vektör: her zoom'da keskin
        iconSize: [PIN_W, PIN_H],
        iconAnchor: [PIN_W / 2, PIN_H], // alt kenar koordinata bassın
      })
    );
  }
  return leafletIconCache.get(category);
}

// Şehir sınırlarını (poligonları) 2D haritaya ekle
leafletCityLayer = L.layerGroup().addTo(leafletMap);
leafletAttractionLayer = L.layerGroup().addTo(leafletMap);
leafletAdm1Layer = L.layerGroup();

// Tek, paylaşılan tooltip kullanmak hızlı hover sırasında eski etiketlerin
// haritada kalmasını önler.
const cityHoverTooltip = L.tooltip({
  sticky: true,
  direction: "top",
  className: "leaflet-tooltip-own"
});
let hoveredCityId = null;

function cityTooltipText(place) {
  return (isBucketItem(place.id) ? "❤️ " : "") + loc(place.name);
}

function isPointInsideBoundary(lng, lat, boundary) {
  const geometry = boundary?.geometry || boundary;
  if (!geometry) return false;
  const polygons = geometry.type === "MultiPolygon" ? geometry.coordinates : [geometry.coordinates];
  return polygons.some((polygon) => {
    const ring = polygon[0];
    let inside = false;
    for (let index = 0, previous = ring.length - 1; index < ring.length; previous = index++) {
      const [x1, y1] = ring[index];
      const [x2, y2] = ring[previous];
      const intersects = ((y1 > lat) !== (y2 > lat)) && (lng < ((x2 - x1) * (lat - y1)) / (y2 - y1) + x1);
      if (intersects) inside = !inside;
    }
    return inside;
  });
}

function drawCountryHeritagePins(place) {
  leafletAttractionLayer.clearLayers();
  leafletSubMarkers.clear();
  activeHeritageCountryId = place.id;
  resetCityBoundaryStyles();
  showActiveCountryBoundary(place);

  const iso3 = place.id.replace("country_", "").toUpperCase();
  const landmarks = (WORLD_HERITAGE_BY_ISO3[iso3] || [])
    .filter((landmark) => isPointInsideBoundary(landmark.lng, landmark.lat, place.boundaryGeoJSON));
  const heritageGuide = { ...place, attractions: landmarks };
  updateCountryHeritageBar(heritageGuide);
}

function renderCountryHeritagePins(guide) {
  leafletAttractionLayer.clearLayers();
  leafletSubMarkers.clear();

  guide.attractions.forEach((landmark) => {
    const icon = L.divIcon({
      className: "",
      html: `<div class="sub-pin">${getPinSvg(landmark.category || "antik")}</div>`,
      iconSize: [28, 28],
      iconAnchor: [14, 28],
    });
    const marker = L.marker([landmark.lat, landmark.lng], {
      icon,
      title: loc(landmark.name),
    }).addTo(leafletAttractionLayer).on("click", (event) => {
      L.DomEvent.stopPropagation(event);
      currentPlace = guide;
      openAttractionDetail(landmark);
    });
    leafletSubMarkers.set(landmark.id, marker);
  });
}

function showCityHoverTooltip(place, latlng) {
  hoveredCityId = place.id;
  cityHoverTooltip.setContent(cityTooltipText(place)).setLatLng(latlng);
  if (!leafletMap.hasLayer(cityHoverTooltip)) {
    cityHoverTooltip.addTo(leafletMap);
  }
}

function hideCityHoverTooltip(place) {
  if (hoveredCityId !== place.id) return;
  hoveredCityId = null;
  leafletMap.removeLayer(cityHoverTooltip);
}

const HOVER_COUNTRY_BOUNDARY_STYLE = {
  weight: 2.5,
  opacity: 0.95,
  fillOpacity: 0.14,
  color: "#ffffff",
  lineJoin: "round",
  lineCap: "round",
  smoothFactor: 1.5,
};

DESTINATIONS.forEach((place) => {
  if (place.category === "country" && place.boundaryGeoJSON) {
    const geojsonLayer = L.geoJSON(place.boundaryGeoJSON, {
      style: {
        color: "#e8b84b",          // Altın çerçeve
        weight: 2,
        fillColor: "#e8b84b",      // Altın dolgu
        opacity: 0,
        fillOpacity: 0,
        className: "city-boundary-polygon"
      },
      onEachFeature: (feature, layer) => {
        // Hover efektleri: kalınlık ve beyaz parlama
        layer.on("mouseover", (event) => {
          if (activeHeritageCountryId) {
            if (place.id !== activeHeritageCountryId) {
              layer.setStyle(HOVER_COUNTRY_BOUNDARY_STYLE);
              showCityHoverTooltip(place, event.latlng);
            }
            return;
          }
          layer.setStyle(HOVER_COUNTRY_BOUNDARY_STYLE);
          showCityHoverTooltip(place, event.latlng);
        });
        layer.on("mousemove", (event) => {
          if (activeHeritageCountryId) {
            if (place.id !== activeHeritageCountryId) showCityHoverTooltip(place, event.latlng);
            return;
          }
          showCityHoverTooltip(place, event.latlng);
        });
        layer.on("mouseout", () => {
          if (activeHeritageCountryId) {
            if (place.id !== activeHeritageCountryId) {
              geojsonLayer.resetStyle(layer);
              hideCityHoverTooltip(place);
            }
            return;
          }
          geojsonLayer.resetStyle(layer);
          hideCityHoverTooltip(place);
        });
        // Tıklayınca şehre odaklan
        layer.on("click", () => {
          focusPlace(place);
        });
      }
    })
    .addTo(leafletCityLayer);

    leafletCityPolygons.set(place.id, geojsonLayer);
  } else if (place.category === "country") {
    // Küçük ada devletleri gibi sınır verisi eksik ülkeler için görünmez bir
    // tıklama alanı bırak; siyah pin çizmeden ülkeye erişim korunur.
    const fallbackHitArea = L.circleMarker([place.lat, place.lng], {
      radius: 16,
      opacity: 0,
      fillOpacity: 0,
      interactive: true,
    })
    .on("mousemove", (event) => {
      if (!activeHeritageCountryId) showCityHoverTooltip(place, event.latlng);
    })
    .on("mouseout", () => {
      if (!activeHeritageCountryId) hideCityHoverTooltip(place);
    })
    .on("click", () => focusPlace(place))
    .addTo(leafletCityLayer);

    leafletCityPolygons.set(place.id, fallbackHitArea);
  }
});

const CITY_BOUNDARY_INTERACTIVE_MAX_ZOOM = 9;
const ATTRACTION_REVEAL_ZOOM = 11;
const ATTRACTION_REVEAL_DISTANCE_METERS = 40_000;

function getNearbyDestination() {
  const center = leafletMap.getCenter();
  let closestPlace = null;
  let closestDistance = Infinity;

  DESTINATIONS.forEach((place) => {
    const distance = center.distanceTo([place.lat, place.lng]);
    if (distance < closestDistance) {
      closestPlace = place;
      closestDistance = distance;
    }
  });

  return closestDistance <= ATTRACTION_REVEAL_DISTANCE_METERS ? closestPlace : null;
}

function setCityBoundaryInteractivity(enabled) {
  leafletCityPolygons.forEach((cityLayer) => {
    const applyState = (layer) => {
      if (layer.options) layer.options.interactive = enabled;
      if (!enabled && cityLayer.resetStyle) cityLayer.resetStyle(layer);
    };

    if (cityLayer.eachLayer) {
      cityLayer.eachLayer(applyState);
    } else {
      applyState(cityLayer);
    }
  });
}

function resetCityBoundaryStyles() {
  leafletCityPolygons.forEach((cityLayer) => {
    if (!cityLayer.resetStyle) return;
    cityLayer.eachLayer((layer) => cityLayer.resetStyle(layer));
  });
}

function showActiveCountryBoundary(place) {
  const countryLayer = leafletCityPolygons.get(place.id);
  if (!countryLayer?.eachLayer) return;

  countryLayer.eachLayer((layer) => {
    layer.setStyle({
      color: "#e8b84b",
      weight: 3.5,
      opacity: 1,
      lineJoin: "round",
      lineCap: "round",
      fillColor: "#e8b84b",
      fillOpacity: 0.08,
    });
  });
}

function clearActiveCountrySelection() {
  activeHeritageCountryId = null;
  activeHeritageSelectionZoom = null;
  updateCountryHeritageBar(null);
  leafletAttractionLayer.clearLayers();
  leafletSubMarkers.clear();
  resetCityBoundaryStyles();
  syncCityBoundaryVisibility();
}

function syncCityBoundaryVisibility() {
  if (!leafletCityLayer) return;

  if (activeHeritageCountryId) {
    if (activeHeritageSelectionZoom !== null && leafletMap.getZoom() < activeHeritageSelectionZoom) {
      clearActiveCountrySelection();
      return;
    }
    leafletMap.addLayer(leafletCityLayer);
    setCityBoundaryInteractivity(true);
    if (hoveredCityId) {
      hoveredCityId = null;
      leafletMap.removeLayer(cityHoverTooltip);
    }
    return;
  }

  if (currentLevel === "country") {
    leafletMap.addLayer(leafletCityLayer);
    const boundariesInteractive = leafletMap.getZoom() < CITY_BOUNDARY_INTERACTIVE_MAX_ZOOM;
    setCityBoundaryInteractivity(boundariesInteractive);
    if (!boundariesInteractive && hoveredCityId) {
      hoveredCityId = null;
      leafletMap.removeLayer(cityHoverTooltip);
    }
  } else {
    leafletMap.removeLayer(leafletCityLayer);
    if (hoveredCityId) {
      hoveredCityId = null;
      leafletMap.removeLayer(cityHoverTooltip);
    }
  }

  // İl merkezine yeterince yaklaşıldığında o ilin tarihî durağını göster.
  // Örneğin Konya merkezinde Mevlânâ Müzesi pini otomatik olarak belirir.
  if (currentLevel === "country") {
    if (activeHeritageCountryId) return;
    const nearbyPlace = leafletMap.getZoom() >= ATTRACTION_REVEAL_ZOOM ? getNearbyDestination() : null;
    if (nearbyPlace) {
      drawLeafletAttractions(nearbyPlace);
    } else {
      leafletAttractionLayer.clearLayers();
      leafletSubMarkers.clear();
    }
  }
}

let mapLayerSyncQueued = false;
function requestMapLayerSync() {
  if (mapLayerSyncQueued) return;
  mapLayerSyncQueued = true;
  requestAnimationFrame(() => {
    mapLayerSyncQueued = false;
    syncCityBoundaryVisibility();
  });
}

leafletMap.on("zoomend", requestMapLayerSync);
leafletMap.on("moveend", requestMapLayerSync);
syncCityBoundaryVisibility();

async function openCountryRegions(place, origin = "cities") {
  const iso3 = place.id.replace("country_", "").toUpperCase();
  const requestId = ++countryRegionRequestId;
  currentLevel = "regions";
  activeCountry = place;
  navOrigin = origin;
  leafletCityLayer.remove();
  leafletAttractionLayer.clearLayers();
  leafletAdm1Layer.clearLayers();
  openSidebar(place);

  try {
    const response = await fetch(`/api/countries/${iso3}/regions`);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const regions = await response.json();
    if (requestId !== countryRegionRequestId || activeCountry !== place) return false;
    const regionLayer = L.geoJSON(regions, {
      style: {
        color: "#e8b84b",
        weight: 1.4,
        fillColor: "#e8b84b",
        fillOpacity: 0.1,
      },
      onEachFeature: (feature, layer) => {
        const region = feature.properties;
        layer.bindTooltip(region.name, { sticky: true, className: "leaflet-tooltip-own" });
        layer.on("mouseover", () => layer.setStyle({ color: "#ffffff", weight: 2.5, fillOpacity: 0.28 }));
        layer.on("mouseout", () => regionLayer.resetStyle(layer));
        layer.on("click", () => {
          const center = layer.getBounds().getCenter();
          const regionPlace = {
            id: region.id,
            name: { en: region.name, tr: region.name },
            region: place.name,
            category: "region",
            lat: center.lat,
            lng: center.lng,
            image: place.image,
            description: {
              en: `${region.name} is an administrative region of ${loc(place.name)}.`,
              tr: `${region.name}, ${loc(place.name)} ülkesinin idarî bölgelerinden biridir.`
            },
            attractions: [],
            itinerary: []
          };
          focusPlace(regionPlace, "cities");
        });
      }
    }).addTo(leafletAdm1Layer);

    leafletAdm1Layer.addTo(leafletMap);
    const bounds = regionLayer.getBounds();
    if (bounds.isValid()) leafletMap.fitBounds(bounds, { padding: [28, 28], maxZoom: 6 });
  } catch (error) {
    console.error("ADM1 regions could not be loaded", error);
    currentLevel = "country";
    activeCountry = null;
    leafletCityLayer.addTo(leafletMap);
    syncCityBoundaryVisibility();
  }

  return true;
}

// Kamerayı yumuşak animasyonla noktaya kaydır (2D)
function leafletFlyTo(place) {
  leafletMap.flyTo([place.lat, place.lng], 13, { duration: 1.8 });
}

const COUNTRY_FOCUS_MIN_ZOOM = 3.5;

function leafletFlyToCountry(place) {
  const countryLayer = leafletCityPolygons.get(place.id);
  const bounds = countryLayer && countryLayer.getBounds && countryLayer.getBounds();
  if (bounds && bounds.isValid()) {
    const boundsZoom = leafletMap.getBoundsZoom(bounds, false, L.point(28, 28));
    const targetZoom = Math.max(COUNTRY_FOCUS_MIN_ZOOM, Math.min(6, boundsZoom));
    activeHeritageSelectionZoom = targetZoom;
    if (boundsZoom < COUNTRY_FOCUS_MIN_ZOOM) {
      leafletMap.flyTo([place.lat, place.lng], COUNTRY_FOCUS_MIN_ZOOM, { duration: 1.4 });
      return;
    }
    leafletMap.flyToBounds(bounds, { padding: [28, 28], maxZoom: 6, duration: 1.4 });
  } else {
    activeHeritageSelectionZoom = COUNTRY_FOCUS_MIN_ZOOM;
    leafletMap.flyTo([place.lat, place.lng], COUNTRY_FOCUS_MIN_ZOOM, { duration: 1.4 });
  }
}

/* ------------------------------------------------------------
   3) SAĞ BİLGİ PANELİ (SIDEBAR)
   ------------------------------------------------------------ */

// Üst bilgi bloğunu (görsel/başlık/açıklama/yol tarifi) ortak şekilde doldur.
// Hem şehir görünümü hem tekil gezilecek yer görünümü bunu kullanır.
function fillTopBlock({ image, name, region, description, lat, lng }) {
  el.image.src = image;
  el.image.alt = `${t("photoOf")} ${name}`;
  el.image.onerror = () => { el.image.src = IMAGE_FALLBACK; };

  el.region.textContent = region;
  el.name.textContent = name;
  el.desc.textContent = description;

  // "Nasıl Gidilir?" → koordinatlardan dinamik Google Maps yol tarifi linki.
  el.directions.href = `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`;
}

// Sidebar'ın üst kısmındaki geri butonlarından hangisinin görüneceğine karar ver
function updateNavHeader() {
  el.btnBackToAttractions.style.display = sidebarMode === "attraction" ? "inline-flex" : "none";
  el.btnBackToCities.style.display = (sidebarMode === "city" && navOrigin === "cities") ? "inline-flex" : "none";
  el.btnBackToList.style.display = (sidebarMode === "city" && navOrigin === "bucket") ? "inline-flex" : "none";
}

function openSidebarPanel() {
  el.sidebar.classList.add("is-open");
  document.body.classList.add("sidebar-open");
  el.sidebar.setAttribute("aria-hidden", "false");
  el.sidebar.scrollTop = 0; // yeni içerik → panel en üstten başlasın
}

// Paneli seçilen ŞEHRİN verisiyle doldur: açıklama + gezilecek yer kartları + rota listesi
function openSidebar(place) {
  currentPlace = place; // dil değişiminde yeniden çizmek için
  currentAttraction = null;
  sidebarMode = "city";

  fillTopBlock({
    image: place.image,
    name: loc(place.name),
    region: loc(place.region),
    description: loc(place.description),
    lat: place.lat,
    lng: place.lng,
  });

  // Bucket list toggle şehir düzeyinde anlamlı; göster ve durumunu güncelle
  el.btnToggleBucket.style.display = "";
  el.btnToggleBucket.classList.toggle("is-active", isBucketItem(place.id));
  el.btnToggleRoute.style.display = "none";

  // Gezilecek yer kartlarını ve kişisel rota listesini göster
  el.attractionsSection.classList.remove("is-hidden");
  el.customRouteSection.classList.remove("is-hidden");

  showSidebarView("details");
  updateNavHeader();
  openSidebarPanel();
}

function updateCountryHeritageBar(guide) {
  if (activeCountryHeritageGuide !== guide) countryHeritagePinsVisible = false;
  activeCountryHeritageGuide = guide;
  const isActive = Boolean(guide);
  el.btnCountryHeritage.setAttribute("aria-disabled", String(!isActive));
  el.btnCountryHeritage.classList.toggle("is-active", isActive && countryHeritagePinsVisible);
  el.labelCountryHeritage.textContent = isActive
    ? `${t("countryHeritage")} · ${loc(guide.name)}`
    : t("countryHeritageEmpty");
}

function toggleCountryHeritagePins() {
  if (!activeCountryHeritageGuide) return;
  if (leafletAttractionLayer.getLayers().length > 0) {
    countryHeritagePinsVisible = false;
    leafletAttractionLayer.clearLayers();
    leafletSubMarkers.clear();
    updateCountryHeritageBar(activeCountryHeritageGuide);
    return;
  }
  renderCountryHeritagePins(activeCountryHeritageGuide);
  countryHeritagePinsVisible = leafletAttractionLayer.getLayers().length > 0;
  updateCountryHeritageBar(activeCountryHeritageGuide);
}

// Paneli seçilen TEKİL gezilecek yerin (attraction) verisiyle doldur.
// fly:false → sadece dil değişiminde yeniden çizerken kamerayı oynatma.
function openAttractionDetail(attraction, { fly = true } = {}) {
  if (!currentPlace) return;
  currentAttraction = attraction;
  sidebarMode = "attraction";

  fillTopBlock({
    image: attraction.image || currentPlace.image,
    name: loc(attraction.name),
    region: loc(currentPlace.name),
    description: loc(attraction.description),
    lat: attraction.lat,
    lng: attraction.lng,
  });

  // Bucket list yalnızca şehir düzeyinde çalışır; tekil yerde gösterilmez
  el.btnToggleBucket.style.display = "none";

  // Rotaya ekle/çıkar butonu
  el.btnToggleRoute.style.display = "inline-flex";
  updateRouteToggleButton();

  // Kart listesini ve rota listesini gizleyip tek yere odaklan
  el.attractionsSection.classList.add("is-hidden");
  el.customRouteSection.classList.add("is-hidden");

  showSidebarView("details");
  updateNavHeader();
  openSidebarPanel();

  if (fly) flyToAttraction(attraction);
}

// "Rotaya Ekle / Rotadan Çıkar" butonunun etiket ve görünümünü güncelle
function updateRouteToggleButton() {
  if (!currentAttraction) return;
  const isSelected = activeCustomRoute.some((item) => item.id === currentAttraction.id);
  el.btnToggleRoute.classList.toggle("is-active", isSelected);
  el.btnToggleRoute.textContent = isSelected ? t("addedToRoute") : t("addToRoute");
}

// Tekil gezilecek yer görünümünden şehrin kart listesine geri dön
function backToAttractionsList() {
  if (currentPlace) openSidebar(currentPlace);
}

function closeSidebar() {
  // Bucket list katmanı açıksa: sadece onu kapat, altındaki şehir görünümüne dokunma
  if (!el.bucketView.classList.contains("is-hidden")) {
    showSidebarView("details");
    if (!currentPlace) {
      el.sidebar.classList.remove("is-open");
      document.body.classList.remove("sidebar-open");
      el.sidebar.setAttribute("aria-hidden", "true");
    }
    return;
  }

  el.sidebar.classList.remove("is-open");
  document.body.classList.remove("sidebar-open");
  el.sidebar.setAttribute("aria-hidden", "true");
  currentAttraction = null;

  if (currentLevel === "city" || currentLevel === "regions") {
    toggleLevel("country");
  } else {
    clearRoutes();
    currentPlace = null;
  }
}

el.sidebarX.addEventListener("click", closeSidebar);

// Escape tuşu ile de kapansın (erişilebilirlik)
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeSidebar();
});

/* ------------------------------------------------------------
   4) ORTAK ODAKLANMA
   ------------------------------------------------------------ */

// origin: "cities" (haritadan/şehir sınırından tıklandı) | "bucket" (Gezi Listem'den açıldı)
// Bu, panelde "Şehirlere Dön" mü yoksa "Listeye Dön" mü gösterileceğini belirler.
function focusPlace(place, origin = "cities") {
  if (place.id.startsWith("country_")) {
    leafletMap.addLayer(leafletCityLayer);
    drawCountryHeritagePins(place);
    leafletFlyToCountry(place);
    return;
  }
  navOrigin = origin;
  toggleLevel("city", place);
  leafletFlyTo(place);
}


/* ------------------------------------------------------------
   6) DİL DEĞİŞTİRME (i18n)
   ------------------------------------------------------------ */

// Tüm arayüzü ve harita etiketlerini seçilen dile çevir
function applyLanguage(lang) {
  if (!UI_STRINGS[lang]) return;
  currentLang = lang;
  localStorage.setItem("atlas-lang", lang);

  // Belge üst verileri
  document.documentElement.lang = lang;
  document.title = t("appTitle");

  // Statik arayüz metinleri
  el.brandName.textContent = t("brandName");
  el.brandTag.textContent = t("tagline");
  el.dirLabel.textContent = t("directions");
  el.routeTitle.textContent = t("routeTitle");
  el.sidebarX.setAttribute("aria-label", t("closePanel"));

  // Yeni eklenen alanların çevirileri
  el.bucketListTitle.textContent = t("bucketListTitle");
  el.labelBucketEmpty.textContent = t("bucketListEmpty");
  el.labelBackToList.textContent = t("backToList");
  el.customRouteTitle.textContent = t("customRouteTitle");
  el.labelCustomRouteEmpty.textContent = t("customRouteEmpty");
  el.btnResetRoute.textContent = t("resetRoute");

  el.labelBackToCities.textContent = t("backToCities");
  el.attractionsTitle.textContent = t("attractionsTitle");
  el.labelBackToAttractions.textContent = t("backToAttractions");
  updateCountryHeritageBar(activeCountryHeritageGuide);

  // Dil butonlarının aktiflik durumu
  el.langEn.classList.toggle("is-active", lang === "en");
  el.langTr.classList.toggle("is-active", lang === "tr");

  // 2D sınır poligon etiketleri
  DESTINATIONS.forEach((place) => {
    if (hoveredCityId === place.id) {
      cityHoverTooltip.setContent(cityTooltipText(place));
    }
  });

  // 2D harita altlığı coğrafi etiketleri (Tokyo → Latin, vb.)
  updateBaseMapLabels(lang);

  // Bucket listesi panelini dile göre güncelle
  updateBucketUI();

  // Panel açıksa içeriğini yeni dilde yeniden çiz (kamera oynatmadan)
  if (currentPlace && el.sidebar.classList.contains("is-open") && !el.detailsView.classList.contains("is-hidden")) {
    if (sidebarMode === "attraction" && currentAttraction) {
      openAttractionDetail(currentAttraction, { fly: false });
    } else {
      openSidebar(currentPlace);
    }

    // Alt noktaları ve çizimleri yeniden çizerek dil güncellenmesini sağla
    drawLeafletAttractions(currentPlace);

    activeCustomRoute.forEach((att) => {
      updateAttractionVisuals(att);
    });
    redrawCustomRouteLines();
    renderCustomRouteInSidebar();
    renderAttractionsList(currentPlace);
  }
}

el.langEn.addEventListener("click", () => applyLanguage("en"));
el.langTr.addEventListener("click", () => applyLanguage("tr"));
el.btnCountryHeritage.addEventListener("click", toggleCountryHeritagePins);

// Yeni elemanların event dinleyicilerini bağla
el.btnBucketList.addEventListener("click", () => {
  updateBucketUI();
  showSidebarView("bucket");
  el.sidebar.classList.add("is-open");
  document.body.classList.add("sidebar-open");
  el.sidebar.setAttribute("aria-hidden", "false");
  el.sidebar.scrollTop = 0;
});

el.btnBackToList.addEventListener("click", () => {
  updateBucketUI();
  showSidebarView("bucket");
  el.sidebar.scrollTop = 0;
});

el.btnBackToCities.addEventListener("click", () => {
  toggleLevel("country");
});

el.btnBackToAttractions.addEventListener("click", () => {
  backToAttractionsList();
});

el.btnToggleRoute.addEventListener("click", () => {
  if (currentAttraction) {
    toggleAttractionInRoute(currentAttraction);
    updateRouteToggleButton();
  }
});

el.btnToggleBucket.addEventListener("click", () => {
  if (currentPlace) {
    toggleBucketItem(currentPlace.id);
    const isSaved = isBucketItem(currentPlace.id);
    el.btnToggleBucket.classList.toggle("is-active", isSaved);
  }
});

el.btnResetRoute.addEventListener("click", () => {
  if (currentPlace && currentPlace.attractions) {
    const oldRoute = [...activeCustomRoute];
    activeCustomRoute = [];
    oldRoute.forEach((att) => {
      updateAttractionVisuals(att);
    });
    redrawCustomRouteLines();
    renderCustomRouteInSidebar();
    renderAttractionsList(currentPlace);
  }
});

// Açılışta kayıtlı (veya varsayılan İngilizce) dili uygula
applyLanguage(currentLang);

/* ============================================================
   MAP-BASED SEARCH WITH NOMINATIM (OpenStreetMap Geocoding)
   Real-time location search on Leaflet 2D map
   ============================================================ */

// Nominatim kısmi sorguları ("tok" gibi) her zaman sonuçlandırmaz. Bu liste,
// kullanıcı yazarken sık aranan şehirleri anında önermek için kullanılır.
const QUICK_CITY_SUGGESTIONS = [
  { name: 'Tokyo', lat: 35.6762, lon: 139.6503, type: 'city' },
  { name: 'Istanbul', lat: 41.0082, lon: 28.9784, type: 'city' },
  { name: 'Paris', lat: 48.8566, lon: 2.3522, type: 'city' },
  { name: 'Rome', lat: 41.9028, lon: 12.4964, type: 'city' },
  { name: 'London', lat: 51.5072, lon: -0.1276, type: 'city' },
  { name: 'New York', lat: 40.7128, lon: -74.0060, type: 'city' },
  { name: 'Barcelona', lat: 41.3874, lon: 2.1686, type: 'city' },
  { name: 'Berlin', lat: 52.5200, lon: 13.4050, type: 'city' },
  { name: 'Amsterdam', lat: 52.3676, lon: 4.9041, type: 'city' },
  { name: 'Dubai', lat: 25.2048, lon: 55.2708, type: 'city' }
];
const COUNTRY_SEARCH_ZOOM = 5;

// Yerel ülke indeksi, ağ yanıtını beklemeden tüm dünya ülkelerini önerir.
// Ülke adı, seçili arayüz diliyle aynı dilde aranır ve gösterilir.
const QUICK_SEARCH_SUGGESTIONS = [...QUICK_CITY_SUGGESTIONS, ...DESTINATIONS.filter(place => place.category === "country")
  .map(place => ({
    id: place.id,
    name: place.name.en,
    displayName: place.name,
    searchNames: place.name,
    lat: place.lat,
    lon: place.lng,
    type: "country"
  }))
];

function normalizeSearchText(value) {
  return String(value)
    .toLocaleLowerCase("tr-TR")
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "");
}

function initializeMapSearch() {
  if (typeof leafletMap === 'undefined') return;

  const searchLayer = L.layerGroup().addTo(leafletMap);
  const searchWrapper = document.createElement('div');
  searchWrapper.style.cssText = 'position:absolute;top:60px;left:50%;transform:translateX(-50%);z-index:1000;width:min(90vw,380px);';
  
  const searchInput = document.createElement('input');
  searchInput.type = 'text';
  searchInput.placeholder = t('searchPlaceholder') || 'Search locations...';
  searchInput.style.cssText = 'width:100%;padding:8px 12px;border:1px solid #ffffff1f;background:#10182fe6;color:#f2efe6;border-radius:8px;font-family:"Manrope",sans-serif;font-size:13px;backdrop-filter:blur(14px);box-shadow:0 4px 12px rgba(5,8,21,0.5);';
  
  const resultsList = document.createElement('ul');
  resultsList.style.cssText = 'position:absolute;top:40px;left:0;right:0;background:#10182fe6;border:1px solid #ffffff1f;border-radius:8px;max-height:300px;overflow-y:auto;list-style:none;margin:8px 0 0 0;padding:0;display:none;backdrop-filter:blur(14px);box-shadow:0 8px 24px rgba(5,8,21,0.6);';
  
  searchWrapper.appendChild(searchInput);
  searchWrapper.appendChild(resultsList);
  leafletMap.getContainer().appendChild(searchWrapper);

  let searchTimeout;
  let quickResults = [];
  let selectedSearchIndex = -1;

  const renderQuickResults = () => {
    renderSearchResults(quickResults, searchLayer, resultsList, leafletMap, searchInput, {
      selectedIndex: selectedSearchIndex
    });
  };

  searchInput.addEventListener('input', (e) => {
    clearTimeout(searchTimeout);
    const query = e.target.value.trim();
    if (query.length < 1) {
      resultsList.style.display = 'none';
      searchLayer.clearLayers();
      return;
    }
    quickResults = getQuickSuggestions(query).slice(0, 5);
    selectedSearchIndex = -1;
    renderQuickResults();
    if (!quickResults.length) {
      searchTimeout = setTimeout(() => searchNominatim(query, searchLayer, resultsList, leafletMap, searchInput), 400);
    }
  });

  searchInput.addEventListener('keydown', (event) => {
    if (!quickResults.length) return;
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      selectedSearchIndex = (selectedSearchIndex + 1) % quickResults.length;
      renderQuickResults();
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      selectedSearchIndex = (selectedSearchIndex - 1 + quickResults.length) % quickResults.length;
      renderQuickResults();
    } else if (event.key === 'Enter' && selectedSearchIndex >= 0) {
      event.preventDefault();
      selectSearchResult(quickResults[selectedSearchIndex], searchLayer, resultsList, leafletMap, searchInput);
    }
  });

  document.addEventListener('click', (e) => {
    if (!searchWrapper.contains(e.target)) resultsList.style.display = 'none';
  });
}

function getQuickSuggestions(query) {
  const normalizedQuery = normalizeSearchText(query);
  return QUICK_SEARCH_SUGGESTIONS.filter(place => {
    const searchName = place.searchNames?.[currentLang] ?? place.name;
    return normalizeSearchText(searchName).startsWith(normalizedQuery);
  }).sort((a, b) => searchResultName(a).localeCompare(searchResultName(b), "tr-TR"));
}

function searchResultName(result) {
  return result.displayName?.[currentLang] ?? result.name;
}

function renderSearchResults(results, layer, list, map, input, { selectedIndex = -1 } = {}) {
  list.innerHTML = '';
  layer.clearLayers();

  if (!results.length) {
    list.style.display = 'none';
    return;
  }

  list.style.display = 'block';
  results.slice(0, 5).forEach((r, index) => {
    const lat = parseFloat(r.lat);
    const lon = parseFloat(r.lon);
    const name = searchResultName(r);
    L.circleMarker([lat, lon], {radius:8,fillColor:'#e8b84b',color:'#f2efe6',weight:2,opacity:0.9,fillOpacity:0.7})
      .bindPopup(`<strong>${name}</strong><br><small>${r.type}</small>`)
      .addTo(layer);
    const li = document.createElement('li');
    li.className = 'search-result';
    li.classList.toggle("is-keyboard-selected", index === selectedIndex);
    li.style.cssText = 'padding:10px 12px;border-bottom:1px solid #ffffff0a;cursor:pointer;color:#f2efe6;font-size:13px;font-weight:500;transition:background 160ms;';
    li.textContent = name;
    li.addEventListener('mouseover', () => li.style.background = 'rgba(232, 184, 75, 0.1)');
    li.addEventListener('mouseout', () => li.style.background = 'transparent');
    li.addEventListener('click', () => selectSearchResult(r, layer, list, map, input));
    list.appendChild(li);
  });
}

function selectSearchResult(result, layer, list, map, input) {
  const lat = parseFloat(result.lat);
  const lon = parseFloat(result.lon);
  if (result.type === "country") {
    const place = DESTINATIONS.find(place => place.id === result.id);
    clearActiveCountrySelection();
    if (place) showActiveCountryBoundary(place);
    map.flyTo([lat, lon], COUNTRY_SEARCH_ZOOM, { duration: 1.2 });
  } else {
    map.flyTo([lat, lon], 13, { duration: 1.2 });
  }
  list.style.display = 'none';
  input.value = '';
  layer.clearLayers();
}

function searchNominatim(query, layer, list, map, input) {
  // Daha güçlü sorgu: type=city + deduplicate
  const url = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(query)}&limit=10&type=city&extratags=1`;
  list.innerHTML = '';
  layer.clearLayers();

  fetch(url)
    .then(r => r.json())
    .then(results => {
      // Kullanıcı bu sırada yeni bir şey yazdıysa eski isteğin sonucu gösterilmez.
      if (input.value.trim() !== query) return;
      // Garip sonuçları (çok kısa adlar, düşük importance) filtrele
      const filtered = results.filter(r => 
        r.name && r.name.length >= 3 && r.importance > 0.4
      ).slice(0, 5);  // maksimum 5 sonuç
      
      if (!filtered.length) {
        // Yerel öneri zaten görünüyorsa dış servisin boş yanıtı onu silmesin.
        if (getQuickSuggestions(query).length) return;
        const li = document.createElement('li');
        li.style.cssText = 'padding:12px;text-align:center;color:#b9bdcf;font-size:12px;';
        li.textContent = 'No results found';
        list.appendChild(li);
        list.style.display = 'block';
        return;
      }
      renderSearchResults(filtered, layer, list, map, input);
    })
    .catch(e => console.log('Search error:', e));
}

setTimeout(() => { if (typeof leafletMap !== 'undefined') initializeMapSearch(); }, 1000);
