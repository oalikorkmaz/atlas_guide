# Leaflet-only Map Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Remove the Cesium 3D globe entirely while preserving the 2D Leaflet travel-guide workflow.

**Architecture:** `index.html` will load only Leaflet and expose one map container. `js/app.js` will initialize and operate only the Leaflet map; country focus, attraction pins, bucket state, and route lines will use existing Leaflet functions. CSS will retain one full-size map layer without visibility switching.

**Tech Stack:** Plain HTML, CSS, browser JavaScript, Leaflet 1.9.4, Node built-in test runner.

## Global Constraints

- Preserve country-boundary selection, historical attraction pins, bucket list, route rendering, language switching, and detail panels.
- Do not reintroduce visible fallback dots for countries without a boundary.
- Do not load Cesium code or CDN resources.
- Use the existing Canvas Leaflet renderer.

---

### Task 1: Lock the Leaflet-only contract with static regression tests

**Files:**
- Modify: `test/map-stability.test.js`

**Interfaces:**
- Consumes: UTF-8 source text from `index.html`, `js/app.js`, and `css/style.css`.
- Produces: Tests that fail while Cesium and mode-toggle references remain in the startup path.

- [ ] **Step 1: Write the failing tests**

```js
const htmlSource = fs.readFileSync(path.join(__dirname, "..", "index.html"), "utf8");

test("the page loads only the Leaflet map engine", () => {
  assert.doesNotMatch(htmlSource, /cesium\.com\/downloads\/cesiumjs/i);
  assert.doesNotMatch(htmlSource, /id="cesium-container"/);
  assert.doesNotMatch(htmlSource, /id="btn-3d"/);
  assert.match(htmlSource, /id="leaflet-container"/);
});

test("application runtime contains no Cesium or 3D mode branch", () => {
  assert.doesNotMatch(appSource, /\bCesium\b/);
  assert.doesNotMatch(appSource, /activeMode/);
  assert.doesNotMatch(appSource, /function setMode/);
});
```

- [ ] **Step 2: Run the regression file and verify it fails**

Run: `& 'C:\Program Files\nodejs\node.exe' test\map-stability.test.js`

Expected: FAIL because the page and runtime still reference Cesium and `activeMode`.

- [ ] **Step 3: Keep the existing behavior tests unchanged**

Keep the tests for country focus, invisible country fallback hit areas, and `SHOW_ATTRACTION_MAP_PINS = true`; they protect the features that must survive the migration.

- [ ] **Step 4: Re-run tests after each implementation task**

Run: `& 'C:\Program Files\nodejs\node.exe' test\map-stability.test.js`

Expected: The new tests remain red until Tasks 2 and 3 are complete.

### Task 2: Remove the 3D document shell and mode-switch styling

**Files:**
- Modify: `index.html:5-60`
- Modify: `css/style.css:42-65`

**Interfaces:**
- Consumes: `#leaflet-container` as the sole map host.
- Produces: A visible Leaflet host at page load and no 3D view selector markup or CSS.

- [ ] **Step 1: Remove Cesium document dependencies**

Delete the Cesium `<script>` and widgets `<link>` tags and replace the description with:

```html
<meta name="description" content="Free and open source: an interactive world travel guide and route planner." />
```

- [ ] **Step 2: Leave one map container**

Replace the two map-layer elements with:

```html
<div id="leaflet-container" class="map-layer" aria-label="World map"></div>
```

Remove the full view-mode `<nav class="controls">` block, including `btn-3d`, `btn-2d`, and their label spans.

- [ ] **Step 3: Make the remaining map layer permanently visible**

Replace the visibility-switching rules with:

```css
.map-layer {
  position: absolute;
  inset: 0;
}
```

Delete Cesium credit-specific rules.

- [ ] **Step 4: Run the regression test**

Run: `& 'C:\Program Files\nodejs\node.exe' test\map-stability.test.js`

Expected: The HTML-only test passes; the runtime Cesium test still fails.

- [ ] **Step 5: Commit the self-contained shell change**

```powershell
git add index.html css/style.css test/map-stability.test.js
git commit -m "refactor: remove 3d map shell"
```

### Task 3: Make map runtime Leaflet-only

**Files:**
- Modify: `js/app.js:1-1550`
- Modify: `js/i18n.js` (remove unused `view3d` and `view2d` text keys if unreferenced)

**Interfaces:**
- Consumes: `leafletMap`, `leafletCityLayer`, `leafletAttractionLayer`, `leafletRouteLayer`, and existing `leafletFlyTo*` functions.
- Produces: `focusPlace(place, origin)` that always uses Leaflet and language updates that redraw only Leaflet features.

- [ ] **Step 1: Remove Cesium-only helpers and state**

Delete `getPinDataUri`, `pinUriCache`, `cesiumCityDataSource`, the Cesium viewer construction section, Cesium entity click/hover handlers, `cesiumFlyTo`, `cesiumFlyToCountry`, `drawCesiumAttractions`, and any Cesium route or attraction visual updates.

- [ ] **Step 2: Reduce DOM and mode state to Leaflet**

Remove `cesiumBox`, `btn3d`, `btn2d`, `label3d`, `label2d`, and `activeMode` from `el` and state. Initialize Leaflet directly without a hidden-container mode change. In the resize observer retain only:

```js
if (leafletMap) leafletMap.invalidateSize();
```

- [ ] **Step 3: Simplify focus behavior**

Use this complete Leaflet-only branch:

```js
function focusPlace(place, origin = "cities") {
  if (place.id.startsWith("country_")) {
    leafletFlyToCountry(place);
    return;
  }
  navOrigin = origin;
  toggleLevel("city", place);
  leafletFlyTo(place);
}
```

Delete `setMode` and its button event listeners.

- [ ] **Step 4: Keep language and attraction refresh Leaflet-only**

In `applyLanguage`, delete the Cesium-label update loop and remove `drawCesiumAttractions(currentPlace)`. Retain `drawLeafletAttractions(currentPlace)`, route updates, cards, and Leaflet tooltip refresh.

- [ ] **Step 5: Run tests and syntax validation**

Run:

```powershell
& 'C:\Program Files\nodejs\node.exe' test\map-stability.test.js
& 'C:\Program Files\nodejs\node.exe' --check js\app.js
& 'C:\Program Files\nodejs\node.exe' --check js\i18n.js
```

Expected: All tests pass and both syntax checks exit with code 0.

- [ ] **Step 6: Commit the Leaflet-only runtime**

```powershell
git add js/app.js js/i18n.js test/map-stability.test.js
git commit -m "refactor: run map on Leaflet only"
```

### Task 4: Browser verification

**Files:**
- No source changes required unless a verification failure is found.

**Interfaces:**
- Consumes: The local server started with `npm.cmd start` and the Leaflet-only page.
- Produces: Confirmation that retained user-facing behavior works without a 3D mode.

- [ ] **Step 1: Start the local server**

Run: `npm.cmd start`

Expected: the server prints a localhost URL without a Cesium load request.

- [ ] **Step 2: Verify the initial UI**

Open `http://localhost:3000/`. Confirm the 3D globe button is absent and the 2D map fills the viewport immediately.

- [ ] **Step 3: Verify preserved interactions**

Click a country boundary, then approach/select a city with attractions. Confirm the selected country is focused, historical pins appear at the configured proximity, an attraction opens its detail panel, bucket list toggling works, and route add/remove redraws the Leaflet route.

- [ ] **Step 4: Final verification and commit status**

Run:

```powershell
& 'C:\Program Files\nodejs\node.exe' test\map-stability.test.js
git status --short
```

Expected: all tests pass; status lists only intentional uncommitted project data or changes outside this migration.
