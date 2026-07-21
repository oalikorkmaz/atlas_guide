const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");

const appSource = fs.readFileSync(path.join(__dirname, "..", "js", "app.js"), "utf8");
const htmlSource = fs.readFileSync(path.join(__dirname, "..", "index.html"), "utf8");
const serverSource = fs.readFileSync(path.join(__dirname, "..", "server.js"), "utf8");
const worldBuildSource = fs.readFileSync(path.join(__dirname, "..", "scripts", "build-world-data.js"), "utf8");

test("city-boundary interactivity never disables the shared canvas element", () => {
  assert.equal(appSource.includes("element.style.pointerEvents"), false);
});

test("failed ADM1 loads restore the country layer", () => {
  const catchBlock = appSource.match(/catch \(error\) \{([\s\S]*?)\r?\n  \}\r?\n\r?\n  return true;/)?.[1] || "";
  assert.match(catchBlock, /leafletCityLayer\.addTo\(leafletMap\)/);
});

test("countries without a polygon retain an invisible click target", () => {
  assert.match(appSource, /L\.circleMarker\(\[place\.lat, place\.lng\]/);
});

test("ADM1 endpoint prefers the source's simplified geometry", () => {
  assert.match(serverSource, /simplifiedGeometryGeoJSON \|\| metadata\?\.gjDownloadURL/);
});

test("country selection has an explicit country route", () => {
  assert.match(appSource, /if \(place\.id\.startsWith\("country_"\)\)/);
});

test("only country boundaries are drawn in the global map layer", () => {
  assert.match(appSource, /if \(place\.category === "country" && place\.boundaryGeoJSON\)/);
});

test("world generation includes Turkey as a country boundary", () => {
  assert.doesNotMatch(worldBuildSource, /country\.cca3 !== "TUR"/);
});

test("country click only focuses the country and does not load ADM1 regions", () => {
  const focusPlaceBlock = appSource.match(/function focusPlace\([\s\S]*?function applyLanguage/)?.[0] || "";
  assert.doesNotMatch(focusPlaceBlock, /openCountryRegions/);
  assert.match(focusPlaceBlock, /leafletFlyToCountry\(place\)/);
});

test("historical attraction pins remain enabled", () => {
  assert.match(appSource, /const SHOW_ATTRACTION_MAP_PINS = true;/);
});

test("the page loads only the Leaflet map engine", () => {
  assert.doesNotMatch(htmlSource, /cesium\.com\/downloads\/cesiumjs/i);
  assert.doesNotMatch(htmlSource, /id="cesium-container"/);
  assert.doesNotMatch(htmlSource, /id="btn-3d"/);
  assert.match(htmlSource, /id="leaflet-container"/);
});

test("application starts with the Leaflet map runtime", () => {
  assert.match(appSource, /const leafletMap = L\.map\("leaflet-container"/);
  assert.doesNotMatch(appSource, /btn3d\.addEventListener/);
  assert.doesNotMatch(appSource, /btn2d\.addEventListener/);
});

test("Leaflet and its vector basemap resize together", () => {
  assert.match(appSource, /function syncMapViewport\(\)/);
  assert.match(appSource, /leafletMap\.invalidateSize\(\{ pan: false \}\)/);
  assert.match(appSource, /leafletBaseGlLayer\.getMaplibreMap\(\)\?\.resize\(\)/);
  assert.match(appSource, /resizeObserver\.observe\(el\.leafletBox\)/);
  assert.match(appSource, /mapWrapper\?\.addEventListener\("transitionend"/);
  assert.match(appSource, /event\.propertyName === "width"[\s\S]*?syncMapViewport\(\)/);
});

test("Leaflet stays within MapLibre's supported panning range", () => {
  const mapSetup = appSource.match(/const leafletMap = L\.map\("leaflet-container", \{[\s\S]*?\n}\);/)?.[0] || "";
  assert.match(mapSetup, /minZoom: 1/);
  assert.match(mapSetup, /maxBounds: \[\[180, -Infinity\], \[-180, Infinity\]\]/);
  assert.match(mapSetup, /maxBoundsViscosity: 1/);
});

test("vector basemap repaints immediately after a Leaflet move", () => {
  assert.match(appSource, /function refreshVectorBaseMap\(\)/);
  assert.match(appSource, /vectorMap\?\.resize\(\)/);
  assert.match(appSource, /vectorMap\?\.triggerRepaint\(\)/);
  assert.match(appSource, /leafletMap\.on\("moveend zoomend", refreshVectorBaseMap\)/);
});

test("country selection draws only that country's heritage pins", () => {
  assert.match(appSource, /function drawCountryHeritagePins\(place\)/);
  assert.match(appSource, /WORLD_HERITAGE_BY_ISO3\[iso3\] \|\| \[\]/);
  assert.match(appSource, /drawCountryHeritagePins\(place\);/);
});

test("switching countries clears the previous country's hover outline", () => {
  const heritageBlock = appSource.slice(appSource.indexOf("function drawCountryHeritagePins"), appSource.indexOf("function showCityHoverTooltip"));
  assert.match(heritageBlock, /resetCityBoundaryStyles\(\);/);
  assert.match(heritageBlock, /showActiveCountryBoundary\(place\);/);
  assert.match(appSource, /function resetCityBoundaryStyles\(\)/);
  assert.match(appSource, /function showActiveCountryBoundary\(place\)/);
  assert.match(appSource, /color: "#e8b84b"/);
});

test("country heritage pins survive map movement after country selection", () => {
  assert.match(appSource, /let activeHeritageCountryId = null;/);
  const syncBlock = appSource.match(/function syncCityBoundaryVisibility\(\) \{[\s\S]*?\n}\r?\n\r?\nlet mapLayerSyncQueued/)?.[0] || "";
  assert.match(syncBlock, /if \(activeHeritageCountryId\) \{[\s\S]*?leafletMap\.addLayer\(leafletCityLayer\)[\s\S]*?return;/);
});

test("only countries receive invisible fallback click targets", () => {
  assert.match(appSource, /else if \(place\.category === "country"\) \{/);
});

test("country heritage pins are restricted to the selected country boundary", () => {
  assert.match(appSource, /function isPointInsideBoundary\(lng, lat, boundary\)/);
  assert.match(appSource, /filter\(\(landmark\) => isPointInsideBoundary\(landmark\.lng, landmark\.lat, place\.boundaryGeoJSON\)\)/);
});

test("selecting a country keeps invisible country hit targets active", () => {
  const focusBlock = appSource.slice(appSource.indexOf("function focusPlace"), appSource.indexOf("function applyLanguage"));
  assert.match(focusBlock, /leafletMap\.addLayer\(leafletCityLayer\)/);
});

test("heritage mode keeps invisible country hit targets after map movement", () => {
  const syncBlock = appSource.slice(appSource.indexOf("function syncCityBoundaryVisibility"), appSource.indexOf("let mapLayerSyncQueued"));
  assert.match(syncBlock, /if \(activeHeritageCountryId\) \{[\s\S]*?leafletMap\.addLayer\(leafletCityLayer\)[\s\S]*?setCityBoundaryInteractivity\(true\)[\s\S]*?return;/);
});

test("hovering another country reveals only its boundary while a country is selected", () => {
  assert.match(appSource, /if \(activeHeritageCountryId\) \{\s*if \(place\.id !== activeHeritageCountryId\) \{/);
  assert.match(appSource, /place\.id !== activeHeritageCountryId\)[\s\S]*?showCityHoverTooltip\(place, event\.latlng\);/);
  assert.match(appSource, /place\.id !== activeHeritageCountryId\)[\s\S]*?hideCityHoverTooltip\(place\);/);
  assert.match(appSource, /place\.id !== activeHeritageCountryId\)[\s\S]*?geojsonLayer\.resetStyle\(layer\);/);
});

test("hovered country boundaries stay clear with softened line styling", () => {
  const countryLayerBlock = appSource.match(/DESTINATIONS\.forEach\(\(place\) => \{[\s\S]*?const CITY_BOUNDARY_INTERACTIVE_MAX_ZOOM/)?.[0] || "";
  assert.match(appSource, /const HOVER_COUNTRY_BOUNDARY_STYLE = \{/);
  assert.match(appSource, /weight: 2\.5/);
  assert.match(appSource, /lineJoin: "round"/);
  assert.match(appSource, /lineCap: "round"/);
  assert.match(appSource, /smoothFactor: 1\.5/);
  assert.match(countryLayerBlock, /layer\.setStyle\(HOVER_COUNTRY_BOUNDARY_STYLE\)/);
});

test("zooming away from the selected country clears its highlight and heritage pins", () => {
  assert.match(appSource, /function clearActiveCountrySelection\(\)/);
  assert.match(appSource, /let activeHeritageSelectionZoom = null;/);
  assert.match(appSource, /activeHeritageSelectionZoom = targetZoom;/);
  assert.match(appSource, /activeHeritageSelectionZoom !== null && leafletMap\.getZoom\(\) < activeHeritageSelectionZoom[\s\S]*?clearActiveCountrySelection\(\);/);
  assert.match(appSource, /leafletAttractionLayer\.clearLayers\(\);/);
});

test("application runtime contains no Cesium or 3D mode branch", () => {
  assert.doesNotMatch(appSource, /\bCesium\b/);
  assert.doesNotMatch(appSource, /\bactiveMode\b|\bsetMode\b/);
  assert.doesNotMatch(appSource, /if \(activeCustomRoute\.length > 1 && activeMode/);
});

test("country heritage bar toggles selected-country pins without opening the sidebar", () => {
  assert.match(htmlSource, /id="btn-country-heritage"/);
  assert.match(appSource, /let activeCountryHeritageGuide = null;/);
  assert.match(appSource, /function updateCountryHeritageBar\(guide\)/);
  assert.match(appSource, /activeCountryHeritageGuide = guide;/);
  assert.match(appSource, /updateCountryHeritageBar\(heritageGuide\);/);
  assert.match(appSource, /activeCountryHeritageGuide = null;/);
  assert.match(appSource, /updateCountryHeritageBar\(null\);/);
  assert.match(appSource, /function renderCountryHeritagePins\(guide\)/);
  assert.match(appSource, /function toggleCountryHeritagePins\(\)/);
  assert.match(appSource, /let countryHeritagePinsVisible = false;/);
  assert.match(appSource, /classList\.toggle\("is-active", isActive && countryHeritagePinsVisible\)/);
  assert.match(appSource, /countryHeritagePinsVisible = false;[\s\S]*?leafletAttractionLayer\.clearLayers\(\);/);
  assert.match(appSource, /el\.btnCountryHeritage\.addEventListener\("click", toggleCountryHeritagePins\)/);
  assert.match(appSource, /leafletAttractionLayer\.clearLayers\(\);/);
  assert.doesNotMatch(appSource.slice(appSource.indexOf("function toggleCountryHeritagePins"), appSource.indexOf("function openAttractionDetail")), /openSidebar|renderAttractionsList/);
});

test("quick search uses the active language for country names", () => {
  assert.match(appSource, /const QUICK_SEARCH_SUGGESTIONS = \[\.\.\.QUICK_CITY_SUGGESTIONS, \.\.\.DESTINATIONS\.filter\(place => place\.category === "country"\)/);
  assert.match(appSource, /function normalizeSearchText\(value\)/);
  assert.match(appSource, /searchNames: place\.name/);
  assert.match(appSource, /const searchName = place\.searchNames\?\.\[currentLang\] \?\? place\.name/);
  assert.match(appSource, /normalizeSearchText\(searchName\)\.startsWith\(normalizedQuery\)/);
  assert.match(appSource, /if \(query\.length < 1\)/);
  assert.match(appSource, /\.sort\(\(a, b\) => searchResultName\(a\)\.localeCompare\(searchResultName\(b\), "tr-TR"\)\)/);
  assert.match(appSource, /type: "country"/);
  assert.match(worldBuildSource, /country\.translations\?\.tur\?\.common/);
});

test("keyboard country search highlights results and opens countries without heritage pins", () => {
  assert.match(appSource, /searchInput\.addEventListener\('keydown'/);
  assert.match(appSource, /classList\.toggle\("is-keyboard-selected", index === selectedIndex\)/);
  assert.match(appSource, /const COUNTRY_SEARCH_ZOOM = 5;/);
  assert.match(appSource, /function selectSearchResult\(result, layer, list, map, input\)/);
  assert.match(appSource, /if \(result\.type === "country"\)/);
  assert.match(appSource, /map\.flyTo\(\[lat, lon\], COUNTRY_SEARCH_ZOOM/);
  const selectBlock = appSource.match(/function selectSearchResult\([\s\S]*?\n}\r?\n\r?\nfunction searchNominatim/)?.[0] || "";
  assert.doesNotMatch(selectBlock, /focusPlace|drawCountryHeritagePins|openSidebar/);
});

test("country search reveals only the selected country boundary", () => {
  assert.match(appSource, /id: place\.id,/);
  const selectBlock = appSource.match(/function selectSearchResult\([\s\S]*?\n}\r?\n\r?\nfunction searchNominatim/)?.[0] || "";
  assert.match(selectBlock, /const place = DESTINATIONS\.find\(place => place\.id === result\.id\)/);
  assert.match(selectBlock, /clearActiveCountrySelection\(\);/);
  assert.match(selectBlock, /showActiveCountryBoundary\(place\);/);
  assert.doesNotMatch(selectBlock, /drawCountryHeritagePins|renderCountryHeritagePins/);
});

test("active country boundaries use rounded, light styling without visual artifacts", () => {
  const activeBoundaryBlock = appSource.match(/function showActiveCountryBoundary\(place\) \{[\s\S]*?\n}\r?\n\r?\nfunction clearActiveCountrySelection/)?.[0] || "";
  assert.match(activeBoundaryBlock, /lineJoin: "round"/);
  assert.match(activeBoundaryBlock, /lineCap: "round"/);
  assert.match(activeBoundaryBlock, /fillOpacity: 0\.08/);
});

test("wide countries keep a readable focus scale", () => {
  const countryFocusBlock = appSource.match(/function leafletFlyToCountry\(place\) \{[\s\S]*?\n}\r?\n\r?\n\/\* -+/)?.[0] || "";
  assert.match(appSource, /const COUNTRY_FOCUS_MIN_ZOOM = 3\.5;/);
  assert.match(countryFocusBlock, /const boundsZoom = leafletMap\.getBoundsZoom\(bounds, false, L\.point\(28, 28\)\);/);
  assert.match(countryFocusBlock, /if \(boundsZoom < COUNTRY_FOCUS_MIN_ZOOM\)/);
  assert.match(countryFocusBlock, /leafletMap\.flyTo\(\[place\.lat, place\.lng\], COUNTRY_FOCUS_MIN_ZOOM/);
});

test("Turkish country names are generated with an uppercase first letter", () => {
  assert.match(worldBuildSource, /function titleCaseTurkishCountryName\(name\)/);
  assert.match(worldBuildSource, /toLocaleUpperCase\("tr-TR"\)/);
  assert.match(worldBuildSource, /return titleCaseTurkishCountryName\(country\.translations\?\.tur\?\.common/);
});
