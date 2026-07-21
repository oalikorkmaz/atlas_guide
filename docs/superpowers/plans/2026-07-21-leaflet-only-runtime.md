# Leaflet-Only Runtime Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Remove the obsolete Cesium runtime so Atlas Guide launches and operates exclusively with Leaflet.

**Architecture:** `js/app.js` retains its Leaflet layers and sidebar state but has a single map execution path. Country selection, attraction pin rendering, route drawing, language refresh, and camera movement use Leaflet only. Static Node tests make the no-Cesium contract enforceable.

**Tech Stack:** Vanilla JavaScript, Leaflet 1.9.4, MapLibre Leaflet binding, Node built-in test runner.

## Global Constraints

- Preserve country-boundary selection, heritage pin filtering, bucket list, route rendering, language switching, and detail panels.
- Do not load or reference Cesium in HTML, CSS, or application JavaScript.
- Retain the existing generated Turkey and world/heritage data formats.

---

## File Structure

- `js/app.js`: Leaflet map initialization and all client interactions; remove disabled 3D implementation.
- `test/map-stability.test.js`: static regression assertions for the Leaflet-only contract and current map behavior.
- `README.md`: user-facing setup, architecture, capabilities, and file map.

### Task 1: Lock the Leaflet-only contract with tests

**Files:**
- Modify: `test/map-stability.test.js`
- Test: `test/map-stability.test.js`

**Interfaces:**
- Consumes: source text from `index.html` and `js/app.js`.
- Produces: regression assertions that reject any Cesium symbol, 3D mode state, or conditional Leaflet-only route branch.

- [ ] **Step 1: Write the failing test**

Append these assertions:

```js
test("application runtime contains no Cesium or 3D mode branch", () => {
  assert.doesNotMatch(appSource, /\bCesium\b/);
  assert.doesNotMatch(appSource, /\bactiveMode\b|\bsetMode\b/);
  assert.doesNotMatch(appSource, /if \(activeCustomRoute\.length > 1 && activeMode/);
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `node test/map-stability.test.js`

Expected: FAIL at `application runtime contains no Cesium or 3D mode branch`, because `js/app.js` still contains disabled Cesium code and `activeMode` branches.

- [ ] **Step 3: Keep existing assertions**

Do not weaken the existing checks for country focus, boundary filtering, country hit targets, selection cleanup, or the Leaflet HTML container.

- [ ] **Step 4: Commit the red test**

```bash
git add test/map-stability.test.js
git commit -m "test: require Leaflet-only runtime"
```

### Task 2: Remove Cesium paths and make Leaflet unconditional

**Files:**
- Modify: `js/app.js`
- Test: `test/map-stability.test.js`

**Interfaces:**
- Consumes: `leafletMap`, `leafletAttractionLayer`, `leafletSubMarkers`, `leafletCustomPolyline`, and `leafletFlyTo*` helpers.
- Produces: `focusPlace(place, origin)` and route/pin helpers that use Leaflet only.

- [ ] **Step 1: Delete the Cesium-only setup and state**

Remove `getPinDataUri`, `pinUriCache`, all properties named `cesiumBox`, `btn3d`, `btn2d`, `label3d`, `label2d`, the `viewer`/`cesium*` state values, and the entire disabled `if (false) { ... }` Cesium block.

- [ ] **Step 2: Replace dual-mode behavior with Leaflet-only behavior**

Use these implementations:

```js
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

function flyToAttraction(att) {
  leafletMap.flyTo([att.lat, att.lng], 14, { duration: 1.0 });
}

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
```

Delete `drawCesiumAttractions`, Cesium mutation code in `clearRoutes` and `updateAttractionVisuals`, 3D label refresh in `applyLanguage`, and `setMode`.

- [ ] **Step 3: Run test to verify it passes**

Run: `node test/map-stability.test.js`

Expected: 21 passing tests, including the new no-Cesium regression test.

- [ ] **Step 4: Check syntax**

Run: `node --check js/app.js`

Expected: exit code 0.

- [ ] **Step 5: Commit the runtime change**

```bash
git add js/app.js test/map-stability.test.js
git commit -m "refactor: run map on Leaflet only"
```

### Task 3: Align documentation with the deployed architecture

**Files:**
- Modify: `README.md`
- Test: `test/map-stability.test.js`, `test/world-heritage-data.test.js`

**Interfaces:**
- Consumes: the Leaflet-only runtime and `package.json` start script.
- Produces: accurate local-run instructions and architecture documentation.

- [ ] **Step 1: Replace the technology and run sections**

Document Leaflet 1.9.4, the MapLibre Leaflet binding, Vanilla JS, `npm start`, and `http://localhost:8123`. Remove all Cesium, 3D globe, and mode-toggle claims.

- [ ] **Step 2: Update features and file map**

Describe country selection, selected-boundary highlighting, selected-country UNESCO pins, route and bucket-list behavior, and generated data files `js/turkiye-81-data.js`, `js/world-data.js`, and `js/world-heritage-data.js`.

- [ ] **Step 3: Run the complete test suite**

Run: `node test/map-stability.test.js; node test/world-heritage-data.test.js`

Expected: 21 map tests and 1 heritage-data test pass.

- [ ] **Step 4: Commit documentation**

```bash
git add README.md
git commit -m "docs: describe Leaflet-only guide"
```
