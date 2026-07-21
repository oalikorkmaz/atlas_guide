/* Builds worldwide country destinations while retaining Turkey's 81 province entries. */
const fs = require("node:fs/promises");
const path = require("node:path");

const root = path.resolve(__dirname, "..");
const output = path.join(root, "js", "world-data.js");
const countryIndexOutput = path.join(root, "data", "countries.json");
const countriesUrl = "https://raw.githubusercontent.com/mledoze/countries/master/countries.json";
const boundariesUrl = "https://raw.githubusercontent.com/johan/world.geo.json/master/countries.geo.json";

async function getJson(url) {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`${url} returned ${response.status}`);
  return response.json();
}

function titleCaseTurkishCountryName(name) {
  if (!name) return name;
  return name[0].toLocaleUpperCase("tr-TR") + name.slice(1);
}

function countryName(country, language = "en") {
  if (language === "tr") {
    return titleCaseTurkishCountryName(country.translations?.tur?.common || country.name?.common || country.cca3);
  }
  return country.name?.common || country.cca3;
}

function countryDescription(country, capital) {
  const region = country.subregion || country.region || "the world";
  const name = countryName(country);
  const trName = countryName(country, "tr");
  return {
    en: `${name} is in ${region}. Its capital, ${capital}, is the starting point for exploring the country's culture, history, and local landmarks.`,
    tr: `${trName}, ${region} bölgesinde yer alır. Başkenti ${capital}, ülkenin kültürünü, tarihini ve yerel duraklarını keşfetmek için başlangıç noktasıdır.`
  };
}

function countryImage(country) {
  if (country.flags?.png || country.flags?.svg) return country.flags.png || country.flags.svg;
  return country.cca2 ? `https://flagcdn.com/w640/${country.cca2.toLowerCase()}.png` : "";
}

async function build() {
  console.log("Downloading country metadata and low-detail country boundaries...");
  const [countries, boundaryCollection] = await Promise.all([getJson(countriesUrl), getJson(boundariesUrl)]);
  const boundaryByIso3 = new Map(
    boundaryCollection.features.map((feature) => [
      feature.id || feature.properties?.ISO_A3 || feature.properties?.iso_a3 || feature.properties?.ADM0_A3,
      feature
    ])
  );

  if (!Array.isArray(countries)) throw new Error("Country API returned an unexpected response");

  const destinations = countries
    .filter((country) => country.independent !== false)
    .map((country) => {
      const capital = Array.isArray(country.capital) ? country.capital[0] : country.capital || countryName(country);
      const coordinates = country.capitalInfo?.latlng || country.latlng;
      const [lat, lng] = coordinates || [0, 0];
      const description = countryDescription(country, capital);
      const boundary = boundaryByIso3.get(country.cca3);

      return {
        id: `country_${country.cca3.toLowerCase()}`,
        name: { en: countryName(country), tr: countryName(country, "tr") },
        region: { en: country.subregion || country.region || "World", tr: country.subregion || country.region || "Dünya" },
        category: "country",
        lat,
        lng,
        image: countryImage(country),
        description,
        ...(boundary ? { boundaryGeoJSON: boundary } : {}),
        attractions: [{
          id: `capital_${country.cca3.toLowerCase()}`,
          name: { en: capital, tr: capital },
          description,
          lat,
          lng,
          category: "antik",
          image: countryImage(country)
        }],
        itinerary: []
      };
    })
    .sort((a, b) => a.name.en.localeCompare(b.name.en));

  const source = `/* Generated with: npm.cmd run build:world */\nconst WORLD_DESTINATIONS = ${JSON.stringify(destinations)};\n\n// Turkish province guides remain available alongside worldwide country guides.\nconst DESTINATIONS = [...TURKIYE_81, ...WORLD_DESTINATIONS];\n`;
  const countryIndex = destinations.map((place) => ({
    iso3: place.id.replace("country_", "").toUpperCase(),
    id: place.id,
    name: place.name,
    region: place.region,
    lat: place.lat,
    lng: place.lng,
    image: place.image,
  }));
  await fs.mkdir(path.dirname(countryIndexOutput), { recursive: true });
  await fs.writeFile(output, source, "utf8");
  await fs.writeFile(countryIndexOutput, JSON.stringify(countryIndex), "utf8");
  console.log(`Wrote ${destinations.length} worldwide destinations to ${output}`);
}

build().catch((error) => {
  console.error(`World data build failed: ${error.message}`);
  process.exitCode = 1;
});
