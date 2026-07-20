# Country Heritage Pins Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Show verified historical, cultural, and natural landmark pins only after a user selects a country.

**Architecture:** A build script queries Wikidata for coordinates and descriptive metadata, then writes `js/world-heritage-data.js` keyed by ISO-3 country code. The Leaflet country click route resolves the selected country's array and renders it into the existing attraction layer; global map state clears that layer.

**Tech Stack:** Node.js, Wikidata SPARQL HTTP endpoint, plain browser JavaScript, Leaflet, Node built-in test runner.

## Global Constraints

- Global map starts with no heritage pins.
- Pins shown after country selection belong only to that selected country.
- Preserve current historical pins, bucket list, route, country boundaries, and 2D Leaflet-only behavior.
- Drop records without valid WGS84 coordinates.

---

### Task 1: Build the verified landmark catalog

**Files:**
- Create: `scripts/build-world-heritage-data.js`
- Create: `js/world-heritage-data.js`
- Test: `test/world-heritage-data.test.js`

**Interfaces:**
- Consumes: country ISO-3 identifiers from `data/countries.json` and Wikidata JSON bindings.
- Produces: `WORLD_HERITAGE_BY_ISO3`, where each property is an array of `{ id, name, description, lat, lng, category, image }`.

- [ ] **Step 1: Write the failing catalog-shape test**

```js
assert.ok(globalThis.WORLD_HERITAGE_BY_ISO3);
for (const places of Object.values(globalThis.WORLD_HERITAGE_BY_ISO3)) {
  for (const place of places) {
    assert.equal(Number.isFinite(place.lat), true);
    assert.equal(Number.isFinite(place.lng), true);
    assert.match(place.id, /^heritage_/);
  }
}
```

- [ ] **Step 2: Query and normalize Wikidata records**

Use a parameterized country query with `wdt:P17` (country), `wdt:P625` (coordinates), and an English label. Use UNESCO World Heritage (`wd:Q9259`) plus `wdt:P1435` heritage designations and selected natural/cultural landmark classes. Normalize identifiers as `heritage_${qid}` and retain records with longitude in `[-180, 180]` and latitude in `[-90, 90]`.

- [ ] **Step 3: Write the browser data file**

```js
const WORLD_HERITAGE_BY_ISO3 = { "TUR": [{ id: "heritage_q123", lat: 37, lng: 35 }] };
```

- [ ] **Step 4: Run catalog tests**

Run: `& 'C:\Program Files\nodejs\node.exe' test\world-heritage-data.test.js`

Expected: every emitted record has an ID and valid coordinates.

### Task 2: Render only selected-country heritage pins

**Files:**
- Modify: `index.html`
- Modify: `js/app.js`
- Modify: `test/map-stability.test.js`

**Interfaces:**
- Consumes: `WORLD_HERITAGE_BY_ISO3[iso3]`.
- Produces: `drawCountryHeritagePins(place)` and `clearCountryHeritagePins()` using `leafletAttractionLayer`.

- [ ] **Step 1: Write failing selection tests**

```js
assert.match(appSource, /function drawCountryHeritagePins\(place\)/);
assert.match(appSource, /WORLD_HERITAGE_BY_ISO3\[iso3\]/);
assert.match(appSource, /leafletAttractionLayer\.clearLayers\(\)/);
```

- [ ] **Step 2: Load data before application logic**

Add this tag before `js/app.js`:

```html
<script src="js/world-heritage-data.js"></script>
```

- [ ] **Step 3: Implement selected-country rendering**

```js
function drawCountryHeritagePins(place) {
  leafletAttractionLayer.clearLayers();
  const iso3 = place.id.replace("country_", "").toUpperCase();
  const landmarks = WORLD_HERITAGE_BY_ISO3[iso3] || [];
  landmarks.forEach((landmark) => addHeritageMarker(landmark));
}
```

Call it only in the country branch of `focusPlace`; call `clearCountryHeritagePins()` in `toggleLevel("country")` and before drawing another selected country.

- [ ] **Step 4: Run map tests and syntax check**

Run:

```powershell
& 'C:\Program Files\nodejs\node.exe' test\map-stability.test.js
& 'C:\Program Files\nodejs\node.exe' --check js\app.js
```

Expected: tests pass and global map startup has no heritage rendering call.

### Task 3: Verify user flows

**Files:**
- No source changes unless a verification failure appears.

- [ ] **Step 1: Run the local server**

Run: `npm.cmd start`

- [ ] **Step 2: Verify behavior in browser**

At global zoom, confirm no heritage pins. Select two different country boundaries in succession; confirm only the latest country's pins remain. Click a pin, add it to bucket list, and add/remove it from the route.

- [ ] **Step 3: Run final checks**

Run:

```powershell
& 'C:\Program Files\nodejs\node.exe' test\map-stability.test.js
& 'C:\Program Files\nodejs\node.exe' test\world-heritage-data.test.js
```

Expected: both commands exit with code 0.
