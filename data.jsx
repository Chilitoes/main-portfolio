// Local image data — references files under ../images/<country>/...
// Paths are relative to /redesign/index.html.
// Titles, country tags and full-size paths come straight from
// the live portfolio.html so the redesign mirrors real content.

// Encode each path segment so spaces/parens in filenames work everywhere.
const IMG = (path) => "/images/" + path.split("/").map(encodeURIComponent).join("/");

// Build a responsive `image-set()` for CSS background-image. Browser picks
// AVIF if it can decode it, else WebP, else the original JPEG fallback.
// `width` is the variant size (480 / 960 / 1920) appropriate for the slot.
// Paths that don't look like one of our optimized sources fall through to
// a plain url() (e.g. svg, gif, data URIs).
window.bgImageSet = function bgImageSet(src, width = 960) {
  const m = typeof src === "string" && /^(.+)\.(jpe?g|png)$/i.exec(src);
  if (!m) return `url("${src}")`;
  const base = m[1];
  return [
    `url("${base}-${width}.avif") type("image/avif")`,
    `url("${base}-${width}.webp") type("image/webp")`,
    `url("${src}") type("image/jpeg")`,
  ].join(", ");
};
// Wrap as image-set(...) — kept separate so callers can also build src-set
// strings if needed in the future.
window.bgImage = function bgImage(src, width = 960) {
  if (!src) return "none";
  const list = window.bgImageSet(src, width);
  // Fallback shape from bgImageSet is a single `url("...")` with no type();
  // anything richer should be wrapped in image-set(). Detect via the presence
  // of `type(` which only the multi-entry variant emits.
  if (!list.includes("type(")) return list;
  return `image-set(${list})`;
};

// Capitalize country slug from data-category ("hong kong" -> "Hong Kong")
const CAP = (s) => s.replace(/\b[a-z]/g, (c) => c.toUpperCase());

// City inferred from title when it includes ", <City>"; otherwise leave blank.
const CITY = (title) => {
  const m = title.match(/,\s*([A-Z][^,]+)$/);
  return m ? m[1] : "";
};

// One row per gallery item from the live site's portfolio.html.
const ITEMS = [
  // Featured / titled
  ["japan",     "Torii Gate, Hakone",        "Japan/IMG_0393.JPG"],
  ["japan",     "Skytree & Sakura",          "Japan/IMG_0496.JPG"],
  ["japan",     "Canal Boat, Kyoto",         "Japan/IMG_0544.JPG"],
  ["japan",     "Osaka Castle",              "Japan/IMG_0590.JPG"],
  ["japan",     "Great Buddha, Kamakura",    "Japan/IMG_0893.JPG"],
  ["japan",     "Cherry Blossom Crossing",   "Japan/IMG_1282.JPG"],
  ["japan",     "Wedded Rocks, Ise",         "Japan/IMG_2564.JPG"],
  ["japan",     "Sakura Canal",              "Japan/IMG_8970.JPG"],
  ["japan",     "Daruma Dolls",              "Japan/_MG_5886.JPG"],
  ["china",     "Golden Campfire",           "China/DSCF6798.JPG"],
  ["china",     "Night Market Dumplings",    "China/DSCF7118.JPG"],
  ["china",     "Hexagon Window",            "China/DSCF8199.JPG"],
  ["china",     "Redhead Duck",              "China/DSCF8409.JPG"],
  ["china",     "Garden Pavilion",           "China/DSCF8511.JPG"],
  ["china",     "Old City, Shanghai",        "China/IMG_3029.JPG"],
  ["china",     "Canal, Suzhou",             "China/IMG_3181.JPG"],
  ["china",     "Shanghai Night",            "China/IMG_7694.JPG"],
  ["china",     "Temple Incense",            "China/IMG_9089.JPG"],
  ["japan",     "Dotonbori, Osaka",          "Japan/IMG_5583.JPG"],
  ["japan",     "Rickshaw, Kyoto",           "Japan/IMG_5305 2.JPG"],
  ["japan",     "Kanoko Train",              "Japan/IMG_5768 3.JPG"],
  ["japan",     "Tsutenkaku, Osaka",         "Japan/IMG_5931.JPG"],
  ["japan",     "Neon Alley, Tsuruhashi",    "Japan/IMG_5936.JPG"],
  ["japan",     "Sakura After Dark",         "Japan/IMG_6090.JPG"],
  ["japan",     "Night Traffic",             "Japan/IMG_6143.JPG"],
  ["japan",     "Shibuya Crossing",          "Japan/IMG_6229 2.JPG"],
  ["japan",     "Late Night Corner",         "Japan/IMG_6785.JPG"],
  ["japan",     "Street Karts, Tokyo",       "Japan/IMG_6819 2.JPG"],
  ["china",     "Night Market Vendor",       "China/DSCF7231.JPG"],
  ["china",     "West Lake, Hangzhou",       "China/IMG_3244.JPG"],
  ["malaysia",  "Steel Arch Bridge",         "Malaysia/DSCF1058.JPG"],
  ["malaysia",  "KL Skyline",                "Malaysia/DSCF1078.JPG"],
  ["singapore", "Tropical Garden",           "Singapore/IMG_6462.JPG"],

  // Winter 2026: Hong Kong, Shenzhen, Kansai and Jeju
  ["japan",      "Candy Shop Café, Osaka",              "Japan/IMG_5777.JPG"],
  ["japan",      "Dotonbori Gate, Osaka",               "Japan/IMG_5802.JPG"],
  ["japan",      "Namba Yasaka Shrine, Osaka",          "Japan/_U5A5558.JPG"],
  ["japan",      "Lion Head Stage, Osaka",              "Japan/_U5A5559.JPG"],
  ["japan",      "Lion Head, Osaka",                    "Japan/_U5A5565.JPG"],
  ["japan",      "Unit-01, Hirakata",                   "Japan/IMG_7290.JPG"],
  ["japan",      "Unit-01 in Red Light, Hirakata",      "Japan/IMG_5994.JPG"],
  ["japan",      "Unit-01 Close Up, Hirakata",          "Japan/IMG_5998.JPG"],
  ["japan",      "Framed Cel, Hirakata",                "Japan/IMG_6389.JPG"],
  ["japan",      "Exhibition Wall, Hirakata",           "Japan/IMG_6390.JPG"],
  ["japan",      "Evangelion Exhibition, Hirakata",     "Japan/IMG_6391.JPG"],
  ["japan",      "Sandbar View, Amanohashidate",        "Japan/_U5A5591.JPG"],
  ["japan",      "Sandbar and Town, Amanohashidate",    "Japan/_U5A5601.JPG"],
  ["japan",      "Ferris Wheel, Amanohashidate",        "Japan/_U5A5652.JPG"],
  ["japan",      "Pine Sandbar, Amanohashidate",        "Japan/_U5A5671.JPG"],
  ["japan",      "Shop at Dusk, Amanohashidate",        "Japan/_U5A5846.JPG"],
  ["japan",      "Alone at Dusk, Amanohashidate",       "Japan/_U5A5862.JPG"],
  ["japan",      "Cable Car Line, Amanohashidate",      "Japan/_U5A5922.JPG"],
  ["japan",      "Under the Clouds, Amanohashidate",    "Japan/_U5A5923.JPG"],
  ["japan",      "Coffee with a View, Amanohashidate",  "Japan/_U5A6006.JPG"],
  ["japan",      "Walking the Beach, Miyazu",           "Japan/_U5A6049.JPG"],
  ["japan",      "Winter Beach, Miyazu",                "Japan/_U5A6111.JPG"],
  ["japan",      "Stone Seat, Miyazu",                  "Japan/_U5A6154.JPG"],
  ["japan",      "Torii by the Water, Miyazu",          "Japan/IMG_0358.JPG"],
  ["japan",      "Facing the Torii, Miyazu",            "Japan/_U5A6191.JPG"],
  ["japan",      "Lantern by the Sea, Ine",             "Japan/DSCF9690.JPG"],
  ["japan",      "Ine Bay, Ine",                        "Japan/IMG_6101.JPG"],
  ["japan",      "Boathouses, Ine",                     "Japan/_U5A6285.JPG"],
  ["japan",      "Row of Boathouses, Ine",              "Japan/_U5A6288.JPG"],
  ["japan",      "Last Light on the Bay, Ine",          "Japan/_U5A6297.JPG"],
  ["japan",      "Village on the Water, Ine",           "Japan/_U5A6370.JPG"],
  ["japan",      "Boathouse Café, Ine",                 "Japan/_U5A6414.JPG"],
  ["japan",      "Rough Sea, Ine",                      "Japan/IMG_0544 2.JPG"],
  ["japan",      "Cliffs, Ine",                         "Japan/_U5A6449.JPG"],
  ["japan",      "Café Counter, Toyooka",               "Japan/IMG_6265.JPG"],
  ["japan",      "Castle in the Clouds, Asago",         "Japan/_U5A6727.JPG"],
  ["hong kong",  "Skyline from the Peak, Hong Kong",    "Hong Kong/_U5A9384.JPG"],
  ["hong kong",  "Lion Pavilion, Hong Kong",            "Hong Kong/_U5A9469.JPG"],
  ["hong kong",  "Peak Tram, Hong Kong",                "Hong Kong/_U5A9489.JPG"],
  ["hong kong",  "South Side, Hong Kong",               "Hong Kong/IMG_4973.JPG"],
  ["hong kong",  "Road Through the Trees, Hong Kong",   "Hong Kong/_U5A9537.JPG"],
  ["hong kong",  "Tram on the Curve, Central",          "Hong Kong/_U5A9619.JPG"],
  ["hong kong",  "Red Ferry, Victoria Harbour",         "Hong Kong/_U5A9674.JPG"],
  ["hong kong",  "Kowloon Skyline, Hong Kong",          "Hong Kong/_U5A9676.JPG"],
  ["hong kong",  "Harbour Railing, Sai Ying Pun",       "Hong Kong/_U5A9712.JPG"],
  ["hong kong",  "Red Light, Hong Kong",                "Hong Kong/_U5A9817.JPG"],
  ["hong kong",  "Street from Above, Hong Kong",        "Hong Kong/_U5A9879.JPG"],
  ["hong kong",  "Minibus Queue, Mong Kok",             "Hong Kong/_U5A9921.JPG"],
  ["hong kong",  "Red Minibuses, Mong Kok",             "Hong Kong/_U5A9924.JPG"],
  ["hong kong",  "Night Market, Mong Kok",              "Hong Kong/_U5A9954.JPG"],
  ["hong kong",  "Peak Tram Postcard, Hong Kong",       "Hong Kong/IMG_1126.JPG"],
  ["hong kong",  "Harbour in Four, Hong Kong",          "Hong Kong/IMG_1127.JPG"],
  ["china",      "Stacked Curves, Shenzhen",            "China/_U5A9977.JPG"],
  ["china",      "White Pebbles, Shenzhen",             "China/_U5A9994.JPG"],
  ["china",      "Window in the Curve, Shenzhen",       "China/_U5A0013.JPG"],
  ["china",      "Winding Path, Shenzhen",              "China/_U5A0085.JPG"],
  ["china",      "Tunnel Light, Shenzhen",              "China/_U5A0119.JPG"],
  ["china",      "Man at the Window, Shenzhen",         "China/_U5A0134.JPG"],
  ["china",      "Oval Windows, Shenzhen",              "China/_U5A0201.JPG"],
  ["korea",      "Stone Coffee Bar, Jeju",              "Korea/IMG_6327.JPG"],
  ["korea",      "Coffee Counter, Jeju",                "Korea/IMG_6333.JPG"],

  // Untitled archive — country only
  ["japan", "Japan", "Japan/DSC_0516.JPG"],
  ["japan", "Japan", "Japan/IMG_0546.JPG"],
  ["japan", "Japan", "Japan/IMG_0597.JPG"],
  ["japan", "Japan", "Japan/IMG_0911.JPG"],
  ["japan", "Japan", "Japan/IMG_1324.JPG"],
  ["japan", "Japan", "Japan/IMG_1338.JPG"],
  ["japan", "Japan", "Japan/IMG_1913.JPG"],
  ["japan", "Japan", "Japan/IMG_2010.JPG"],
  ["japan", "Japan", "Japan/IMG_2218 2.JPG"],
  ["japan", "Japan", "Japan/IMG_2253.JPG"],
  ["japan", "Japan", "Japan/IMG_2269.JPG"],
  ["japan", "Japan", "Japan/IMG_2341.JPG"],
  ["japan", "Japan", "Japan/IMG_2557.JPG"],
  ["japan", "Japan", "Japan/IMG_2558.JPG"],
  ["japan", "Japan", "Japan/IMG_2571.JPG"],
  ["japan", "Japan", "Japan/IMG_5317.JPG"],
  ["japan", "Japan", "Japan/IMG_5336 2.JPG"],
  ["japan", "Japan", "Japan/IMG_5365.JPG"],
  ["japan", "Japan", "Japan/IMG_5385 2.JPG"],
  ["japan", "Japan", "Japan/IMG_5708 2.JPG"],
  ["japan", "Japan", "Japan/IMG_5804 3.JPG"],
  ["japan", "Japan", "Japan/IMG_5876 2.JPG"],
  ["japan", "Japan", "Japan/IMG_5953.JPG"],
  ["japan", "Japan", "Japan/IMG_5959.JPG"],
  ["japan", "Japan", "Japan/IMG_6130 2.JPG"],
  ["japan", "Japan", "Japan/IMG_6248 2.JPG"],
  ["japan", "Japan", "Japan/IMG_6838 2.JPG"],
  ["japan", "Japan", "Japan/IMG_6845 2.JPG"],
  ["japan", "Japan", "Japan/IMG_6862 2.JPG"],
  ["japan", "Japan", "Japan/IMG_6969 2.JPG"],
  ["japan", "Japan", "Japan/_MG_4298 3.JPG"],

  ["china", "China", "China/DSCF7305.JPG"],
  ["china", "China", "China/DSCF8280.JPG"],
  ["china", "China", "China/DSCF8518.JPG"],
  ["china", "China", "China/DSCF8952.JPG"],
  ["china", "China", "China/IMG_2960.JPG"],
  ["china", "China", "China/IMG_3228.JPG"],
  ["china", "China", "China/IMG_3246.JPG"],
  ["china", "China", "China/IMG_3297.JPG"],
  ["china", "China", "China/IMG_3331.JPG"],
  ["china", "China", "China/IMG_3335.JPG"],
  ["china", "China", "China/IMG_3336.JPG"],
  ["china", "China", "China/IMG_3338.JPG"],
  ["china", "China", "China/IMG_3342.JPG"],
  ["china", "China", "China/IMG_6010.JPG"],
  ["china", "China", "China/IMG_6956.JPG"],
  ["china", "China", "China/IMG_7111.JPG"],
  ["china", "China", "China/IMG_7145.JPG"],
  ["china", "China", "China/IMG_7212.JPG"],
  ["china", "China", "China/IMG_7705.JPG"],
  ["china", "China", "China/IMG_8614.JPG"],
  ["china", "China", "China/IMG_8660.JPG"],
  ["china", "China", "China/IMG_8661.JPG"],
  ["china", "China", "China/IMG_8662.JPG"],
  ["china", "China", "China/IMG_9090.JPG"],
  ["china", "China", "China/IMG_9091.JPG"],

  ["malaysia", "Malaysia", "Malaysia/IMG_6274.JPG"],

  ["taiwan", "Taiwan", "Taiwan/DSCF3878.jpeg"],
  ["taiwan", "Taiwan", "Taiwan/DSCF3903.jpeg"],
  ["taiwan", "Taiwan", "Taiwan/DSCF4191.jpeg"],
  ["taiwan", "Taiwan", "Taiwan/DSCF4224.jpeg"],
  ["taiwan", "Taiwan", "Taiwan/IMG_3876.jpeg"],
  ["taiwan", "Taiwan", "Taiwan/IMG_3883.jpeg"],
  ["taiwan", "Taiwan", "Taiwan/IMG_3924.jpeg"],
  ["taiwan", "Taiwan", "Taiwan/IMG_3935.jpeg"],
  ["taiwan", "Taiwan", "Taiwan/IMG_4057.jpeg"],
  ["taiwan", "Taiwan", "Taiwan/IMG_4112.jpeg"],
  ["taiwan", "Taiwan", "Taiwan/IMG_4169.jpeg"],
  ["taiwan", "Taiwan", "Taiwan/IMG_4211.jpeg"],
  ["taiwan", "Taiwan", "Taiwan/IMG_4289.jpeg"],
  ["taiwan", "Taiwan", "Taiwan/IMG_4412.jpeg"],

  ["brunei", "Brunei", "Brunei/IMG_7949.jpeg"],
  ["brunei", "Brunei", "Brunei/IMG_7966.jpeg"],
  ["brunei", "Brunei", "Brunei/IMG_7968.jpeg"],
  ["brunei", "Brunei", "Brunei/IMG_7969.jpeg"],
  ["brunei", "Brunei", "Brunei/IMG_8029.jpeg"],
];

window.PORTFOLIO = ITEMS.map(([cat, title, path], i) => ({
  id: cat.slice(0, 2) + "-" + String(i + 1).padStart(3, "0"),
  country: CAP(cat),
  city: CITY(title) || CAP(cat),
  title,
  src: IMG(path),
}));

// Helpful lookup by image filename — used by Home to pin specific cards.
window.PORTFOLIO_BY_FILE = Object.fromEntries(
  ITEMS.map(([, , path], i) => [path, window.PORTFOLIO[i]])
);

// Hero image: same shot the live site uses on home
window.HERO_IMG = IMG("Japan/IMG_2564.JPG");

// Portrait for the About page (and home teaser).
// Switched to _MG_5717.jpeg for the about page; IMG_7403.jpg used on home.
window.PORTRAIT_IMG = IMG("alston shi/_MG_5717.jpeg");
window.PORTRAIT_IMG_HOME = IMG("alston shi/IMG_7403.jpg");
window.PORTRAIT_IMG_SECONDARY = IMG("alston shi/IMG_1014.jpg");

// Filter labels (match the live portfolio's category set)
window.COUNTRIES = ["All", "Japan", "China", "Taiwan", "Hong Kong", "Korea", "Indonesia", "Malaysia", "Singapore", "Brunei"];

// Gear (current setup)
window.GEAR = [
  "Canon EOS R6 Mark III",
  "Fujifilm X100V",
  "Tamron 24-70mm f/2.8 G2",
  "Canon EF 70-300mm f/4-5.6L IS USM",
  "DJI Osmo Pocket 3",
  "iPhone Duo",
];
