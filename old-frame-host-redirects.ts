/**
 * Sends the old public Frame test site to Frame's real websites.
 *
 * template-delta-ten.vercel.app went public with Frame's name on placeholder
 * contact details, and Google indexed it. These rules match on that host only:
 * localhost, preview deployments and any client domain built from this template
 * are untouched. Paths are written out here rather than read from src/config,
 * because the old addresses stay the same when the template is reskinned.
 *
 * Undo: remove the redirects() entry in next.config.ts.
 */

const OLD_HOST = "template-.*\\.vercel\\.app"; // TEST BRANCH ONLY, never merge

const UTAH = "https://www.framerestorationutah.com";
const TEXAS = "https://www.framerestoration.com";

// Old service slug -> closest page on the Utah site
const SERVICE_PAGES: Record<string, string> = {
  "re-roof": "/pages/roof-replacement",
  "hail-damage-repair": "/pages/storm-damage",
  "wind-damage-repair": "/pages/storm-damage",
  "leak-repair": "/pages/roof-repair",
  "gutters-and-siding": "/pages/gutters",
  "commercial-roofing": "/pages/commercial-roofing",
  "roof-maintenance-agreements": "/pages/roof-maintenance",
};

// Old city slug -> that city's page
const CITY_PAGES: Record<string, string> = {
  "heber-city-ut": `${UTAH}/locations/heber-city`,
  "park-city-ut": `${UTAH}/locations/park-city`,
  "salt-lake-city-ut": `${UTAH}/locations/salt-lake-city`,
  "provo-ut": `${UTAH}/locations/provo`,
  "midway-ut": `${UTAH}/locations/midway`,
  "ogden-ut": `${UTAH}/locations/ogden`,
  "orem-ut": `${UTAH}/locations/orem`,
  "lehi-ut": `${UTAH}/locations/lehi`,
  "sandy-ut": `${UTAH}/locations/sandy`,
  "draper-ut": `${UTAH}/locations/draper`,
  "frisco-tx": `${TEXAS}/locations/frisco`,
  "plano-tx": `${TEXAS}/locations/plano`,
  "mckinney-tx": `${TEXAS}/locations/mckinney`,
  "allen-tx": `${TEXAS}/locations/allen`,
};

// City + service pairs that have their own page on the real sites.
// Every other pair goes to its city page.
const CITY_SERVICE_PAGES: Record<string, string> = {
  "salt-lake-city-ut/re-roof": "/roof-replacement",
  "salt-lake-city-ut/hail-damage-repair": "/hail-damage",
  "salt-lake-city-ut/wind-damage-repair": "/storm-damage",
  "salt-lake-city-ut/leak-repair": "/roof-repair",
  "salt-lake-city-ut/gutters-and-siding": "/siding",
  "heber-city-ut/hail-damage-repair": "/storm-damage",
  "heber-city-ut/wind-damage-repair": "/storm-damage",
  "sandy-ut/hail-damage-repair": "/storm-damage",
  "sandy-ut/wind-damage-repair": "/storm-damage",
  "draper-ut/hail-damage-repair": "/storm-damage",
  "draper-ut/wind-damage-repair": "/storm-damage",
  "frisco-tx/hail-damage-repair": "/hail-damage-roof-repair",
  "mckinney-tx/hail-damage-repair": "/hail-damage-roof-repair",
  "allen-tx/hail-damage-repair": "/hail-damage-roof-repair",
};

// First match wins, so the specific paths come before the general ones.
const PATHS: [source: string, destination: string][] = [
  ...Object.entries(CITY_SERVICE_PAGES).flatMap(
    ([pair, page]): [string, string][] => {
      const [city, service] = pair.split("/");
      const destination = `${CITY_PAGES[city]}${page}`;
      return [
        [`/areas/${city}/${service}`, destination],
        [`/lp/${service}/${city}`, destination],
      ];
    }
  ),
  ...Object.entries(CITY_PAGES).flatMap(
    ([city, destination]): [string, string][] => [
      [`/areas/${city}/:rest*`, destination],
      [`/lp/:service/${city}`, destination],
    ]
  ),
  ...Object.entries(SERVICE_PAGES).map(([service, page]): [string, string] => [
    `/services/${service}`,
    `${UTAH}${page}`,
  ]),
  ["/services", `${UTAH}/#services`],
  ["/areas", `${UTAH}/#areas`],
  ["/about", `${UTAH}/pages/about`],
  ["/contact", `${UTAH}/pages/contact`],
  ["/gallery", `${UTAH}/pages/gallery`],
  ["/blog/:rest*", `${UTAH}/blog`],
  // Everything else goes to the home page, except the CMS studio, the API
  // routes and robots.txt, which keep working on the old host.
  ["/", `${UTAH}/`],
  ["/:path((?!studio(?:/|$)|api/|robots\\.txt$).+)", `${UTAH}/`],
];

export const oldFrameHostRedirects = PATHS.map(([source, destination]) => ({
  source,
  destination,
  has: [{ type: "host" as const, value: OLD_HOST }],
  permanent: true,
}));
