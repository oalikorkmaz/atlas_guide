/* Builds country-keyed UNESCO World Heritage pins from Wikidata. */
const fs = require("node:fs/promises");
const path = require("node:path");

const output = path.join(__dirname, "..", "js", "world-heritage-data.js");
const endpoint = "https://query.wikidata.org/sparql";
const countriesUrl = "https://raw.githubusercontent.com/mledoze/countries/master/countries.json";
const heritageQuery = `
SELECT ?site ?country ?coord WHERE {
  ?site wdt:P1435 wd:Q9259;
        wdt:P625 ?coord;
        wdt:P17 ?country.
}`;
const countryQuery = `SELECT ?country ?iso3 WHERE { ?country wdt:P297 ?iso3. }`;

function parsePoint(value) {
  const match = /^Point\(([-\d.]+) ([-\d.]+)\)$/.exec(value || "");
  if (!match) return null;
  const lng = Number(match[1]);
  const lat = Number(match[2]);
  return Number.isFinite(lat) && Number.isFinite(lng) && Math.abs(lat) <= 90 && Math.abs(lng) <= 180
    ? { lat, lng }
    : null;
}

function qid(uri) {
  return uri.slice(uri.lastIndexOf("/") + 1).toLowerCase();
}

async function fetchLabels(ids) {
  const labels = new Map();
  for (let index = 0; index < ids.length; index += 50) {
    const batch = ids.slice(index, index + 50).map((id) => id.toUpperCase());
    const url = new URL("https://www.wikidata.org/w/api.php");
    url.search = new URLSearchParams({
      action: "wbgetentities",
      format: "json",
      ids: batch.join("|"),
      props: "labels",
      languages: "en",
      origin: "*",
    });
    const response = await fetch(url, { headers: { "User-Agent": "AtlasGuide/1.0 (heritage-map build)" } });
    if (!response.ok) continue;
    const payload = await response.json();
    for (const [id, entity] of Object.entries(payload.entities || {})) {
      const label = entity.labels?.en?.value;
      if (label) labels.set(id.toLowerCase(), label);
    }
  }
  return labels;
}

async function build() {
  const fetchQuery = async (query) => {
    const url = `${endpoint}?format=json&query=${encodeURIComponent(query)}`;
    const response = await fetch(url, {
      headers: { "User-Agent": "AtlasGuide/1.0 (heritage-map build)" },
    });
    if (!response.ok) throw new Error(`Wikidata returned ${response.status}`);
    return response.json();
  };
  const [heritagePayload, countryPayload, countries] = await Promise.all([
    fetchQuery(heritageQuery),
    fetchQuery(countryQuery),
    fetch(countriesUrl).then((response) => response.json()),
  ]);
  const iso3ByAlpha2 = new Map(countries.map((country) => [country.cca2, country.cca3]));
  const iso3ByCountry = new Map(countryPayload.results.bindings.map((row) => [
    qid(row.country.value),
    iso3ByAlpha2.get(row.iso3.value.toUpperCase()),
  ]));
  const labelByQid = await fetchLabels([
    ...new Set(heritagePayload.results.bindings.map((row) => qid(row.site?.value || "")).filter(Boolean)),
  ]);
  const grouped = {};

  for (const row of heritagePayload.results.bindings) {
    const point = parsePoint(row.coord?.value);
    const iso3 = iso3ByCountry.get(qid(row.country?.value || ""));
    if (!point || !iso3 || !row.site?.value) continue;
    const id = `heritage_${qid(row.site.value)}`;
    const places = grouped[iso3] || (grouped[iso3] = []);
    if (places.some((place) => place.id === id)) continue;
    const name = labelByQid.get(qid(row.site.value));
    if (!name) continue;
    places.push({
      id,
      name: { en: name, tr: name },
      description: {
        en: `${name} is a UNESCO World Heritage site.`,
        tr: `${name}, UNESCO Dünya Mirası alanıdır.`,
      },
      ...point,
      category: "antik",
      image: "",
    });
  }

  for (const places of Object.values(grouped)) {
    places.sort((a, b) => a.name.en.localeCompare(b.name.en));
  }
  const source = `/* Generated with: npm.cmd run build:heritage */\nconst WORLD_HERITAGE_BY_ISO3 = ${JSON.stringify(grouped)};\n`;
  await fs.writeFile(output, source, "utf8");
  console.log(`Wrote ${Object.values(grouped).flat().length} heritage places for ${Object.keys(grouped).length} countries.`);
}

build().catch((error) => {
  console.error(`Heritage data build failed: ${error.message}`);
  process.exitCode = 1;
});
