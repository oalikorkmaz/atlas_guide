const http = require("node:http");
const fs = require("node:fs");
const fsp = require("node:fs/promises");
const path = require("node:path");

const root = __dirname;
const port = Number(process.env.PORT) || 3000;
const mimeTypes = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".md": "text/markdown; charset=utf-8",
  ".png": "image/png",
  ".svg": "image/svg+xml",
};

const countryIndexPath = path.join(root, "data", "countries.json");
let countryIndexPromise = null;
const regionCache = new Map();

function sendJson(response, status, data) {
  response.writeHead(status, { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" });
  response.end(JSON.stringify(data));
}

async function getCountryIndex() {
  if (!countryIndexPromise) {
    countryIndexPromise = fsp.readFile(countryIndexPath, "utf8").then(JSON.parse);
  }
  return countryIndexPromise;
}

function geometryCenter(geometry) {
  const points = [];
  const collect = (value) => {
    if (typeof value[0] === "number") points.push(value);
    else value.forEach(collect);
  };
  collect(geometry.coordinates);
  const [lng, lat] = points.reduce((sum, point) => [sum[0] + point[0], sum[1] + point[1]], [0, 0]);
  return { lat: lat / points.length, lng: lng / points.length };
}

async function getAdm1Regions(iso3) {
  if (regionCache.has(iso3)) return regionCache.get(iso3);

  const task = (async () => {
    const metadataResponse = await fetch(`https://www.geoboundaries.org/api/current/gbOpen/${iso3}/ADM1/`);
    if (!metadataResponse.ok) throw new Error(`geoBoundaries metadata returned ${metadataResponse.status}`);
    const metadataPayload = await metadataResponse.json();
    const metadata = Array.isArray(metadataPayload) ? metadataPayload[0] : metadataPayload;
    const geoJsonUrl = metadata?.simplifiedGeometryGeoJSON || metadata?.gjDownloadURL || metadata?.downloadURL;
    if (!geoJsonUrl) throw new Error("geoBoundaries did not provide an ADM1 GeoJSON URL");

    const geoResponse = await fetch(geoJsonUrl);
    if (!geoResponse.ok) throw new Error(`ADM1 GeoJSON returned ${geoResponse.status}`);
    const collection = await geoResponse.json();
    return {
      type: "FeatureCollection",
      features: collection.features.map((feature, index) => {
        const center = geometryCenter(feature.geometry);
        return {
          ...feature,
          properties: {
            ...feature.properties,
            id: `adm1_${iso3.toLowerCase()}_${index}`,
            countryIso3: iso3,
            name: feature.properties?.shapeName || feature.properties?.name || `Region ${index + 1}`,
            ...center,
          },
        };
      }),
    };
  })();

  regionCache.set(iso3, task);
  try {
    return await task;
  } catch (error) {
    regionCache.delete(iso3);
    throw error;
  }
}

http.createServer(async (request, response) => {
  if (request.method !== "GET" && request.method !== "HEAD") {
    response.writeHead(405, { Allow: "GET, HEAD" });
    response.end("Method Not Allowed");
    return;
  }

  const requestPath = decodeURIComponent(new URL(request.url, "http://localhost").pathname);

  if (requestPath === "/api/countries") {
    try {
      sendJson(response, 200, await getCountryIndex());
    } catch (error) {
      sendJson(response, 500, { error: error.message });
    }
    return;
  }

  const regionsMatch = requestPath.match(/^\/api\/countries\/([A-Za-z]{3})\/regions$/);
  if (regionsMatch) {
    try {
      sendJson(response, 200, await getAdm1Regions(regionsMatch[1].toUpperCase()));
    } catch (error) {
      sendJson(response, 502, { error: `ADM1 regions could not be loaded: ${error.message}` });
    }
    return;
  }

  const relativePath = requestPath === "/" ? "index.html" : requestPath.replace(/^\/+/, "");
  const filePath = path.resolve(root, relativePath);

  if (!filePath.startsWith(`${root}${path.sep}`) && filePath !== path.join(root, "index.html")) {
    response.writeHead(403);
    response.end("Forbidden");
    return;
  }

  fs.readFile(filePath, (error, content) => {
    if (error) {
      response.writeHead(error.code === "ENOENT" ? 404 : 500);
      response.end(error.code === "ENOENT" ? "Not Found" : "Server Error");
      return;
    }

    response.writeHead(200, {
      "Content-Type": mimeTypes[path.extname(filePath).toLowerCase()] || "application/octet-stream",
      "Cache-Control": "no-store",
    });
    response.end(request.method === "HEAD" ? undefined : content);
  });
}).listen(port, () => {
  console.log(`Atlas Rehber hazır: http://localhost:${port}`);
});
