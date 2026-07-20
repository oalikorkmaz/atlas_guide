const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const vm = require("node:vm");

test("world heritage data is keyed by country and contains mappable places", () => {
  const source = fs.readFileSync(path.join(__dirname, "..", "js", "world-heritage-data.js"), "utf8");
  const context = {};
  vm.createContext(context);
  vm.runInContext(`${source}; globalThis.catalog = WORLD_HERITAGE_BY_ISO3;`, context);

  assert.ok(Object.keys(context.catalog).length > 100);
  for (const places of Object.values(context.catalog)) {
    for (const place of places) {
      assert.match(place.id, /^heritage_q\d+$/);
      assert.doesNotMatch(place.name.en, /^Q\d+$/);
      assert.equal(Number.isFinite(place.lat), true);
      assert.equal(Number.isFinite(place.lng), true);
    }
  }
});
