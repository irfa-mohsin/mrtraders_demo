/* ================= MR Traders — sample catalog data ================= */
/* SITE SETTINGS — fill in the real MR Traders details before launch.
   whatsapp: international format, digits only, e.g. "923001234567".
   While it is empty, the WhatsApp button opens WhatsApp's share picker
   so the customer can still send the quote to any number. */
var SITE = {
  whatsapp: "923214068093", phone: "0321-4068093 / 0321-4887973", email: "info@mrtraders.com",
  address: "Lahore (Ex-Godown)", ga4: "", metaPixel: "",
  contacts: [["Malik M. Riaz", "0321-4068093"], ["Malik M. Shehbaz", "0321-4887973"]]
};
/* Analytics load only when real IDs are filled in above. */
(function () {
  try {
    if (SITE.ga4) {
      var g = document.createElement("script"); g.async = true;
      g.src = "https://www.googletagmanager.com/gtag/js?id=" + SITE.ga4; document.head.appendChild(g);
      window.dataLayer = window.dataLayer || []; window.gtag = function () { dataLayer.push(arguments); };
      gtag("js", new Date()); gtag("config", SITE.ga4);
    }
    if (SITE.metaPixel) {
      var f = document.createElement("script");
      f.src = "https://connect.facebook.net/en_US/fbevents.js"; document.head.appendChild(f);
      window.fbq = function () { fbq.queue.push(arguments); }; fbq.queue = [];
      fbq("init", SITE.metaPixel); fbq("track", "PageView");
    }
  } catch (e) { }
})();
var IMG = {
  bulb: "assets/images/bulb.webp", panel: "assets/images/panel.webp", down: "assets/images/down.jpeg", tube: "assets/images/tube.webp",
  flood: "assets/images/flood.jpeg", street: "assets/images/street.webp", hero: "assets/images/hero.webp"
};
var GROUPS = [
  { id: "indoor", name: "Indoor Lighting", img: IMG.down, subs: "Panels · Pendants · Downlights · Track" },
  { id: "industrial", name: "Industrial Indoor", img: IMG.hero, subs: "High-Bay · Tri-Proof · Linear" },
  { id: "smart", name: "Smart & Decorative", img: IMG.bulb, subs: "Connected · Accent · Architectural · RGB" },
  { id: "outdoor", name: "Outdoor Lighting", img: IMG.flood, subs: "Street · Flood · Stadium · Security" }];
var CATS = [
  ["led-bulbs", "LED Bulbs", "indoor", IMG.bulb, "Everyday LED bulbs for homes and offices — bright, reliable output with clear warranty coverage."],
  ["ceiling-lights", "LED Ceiling Lights", "indoor", IMG.panel, "Surface-mounted ceiling lights that fit straight onto any ceiling — even light for every room."],
  ["tube-lights", "LED Tube Lights", "industrial", IMG.tube, "High-efficacy LED tubes from 9W to 45W for homes, offices and industrial spaces."],
  ["down-lights", "Down Lights", "indoor", IMG.down, "Recessed downlights in globe, COB and adjustable formats, 6W to 25W."],
  ["panel-lights", "Panel Lights", "indoor", IMG.panel, "Flush panel lights for false ceilings — round, square and 2×2 formats for offices and homes."],
  ["slim-panel-lights", "Slim Panel Lights", "indoor", IMG.panel, "Low-profile slim panels for false ceilings and modern interiors with clean, even light."],
  ["surface-mount-lights", "Surface Mount Lights", "indoor", IMG.down, "Round and square surface-mount luminaires that install without a false ceiling."],
  ["spot-lights", "Spot Lights", "indoor", IMG.down, "Directional spot lights for retail, galleries and accent lighting."],
  ["highbay-lights", "Highbay Lights", "industrial", IMG.hero, "Industrial highbay luminaires for warehouses, factories and tall spaces."],
  ["tri-proof-lights", "Tri Proof Lights", "industrial", IMG.tube, "Sealed tri-proof battens for damp, dusty and wash-down areas."],
  ["batten-lights", "Batten Lights", "industrial", IMG.tube, "Linear batten fittings for workshops, garages and utility areas."],
  ["strip-lights", "Strip Lights", "smart", IMG.bulb, "Flexible LED strips for coves, shelves, signage and accent lines."],
  ["track-lights", "Track Lights", "smart", IMG.down, "Adjustable track heads for retail displays and galleries."],
  ["street-lights", "Street Lights", "outdoor", IMG.street, "IP66 LED street lights from 30W to 350W for streets, roads and highways."],
  ["flood-lights", "Flood Lights", "outdoor", IMG.flood, "Waterproof LED flood lights from 20W to 400W, IP65/IP66, for security and area coverage."],
  ["canopy-lights", "Canopy Lights", "outdoor", IMG.flood, "Canopy luminaires for fuel pumps, parking decks and covered entrances."],
  ["high-mast-lights", "High Mast Lights", "outdoor", IMG.street, "High-mast floodlighting for yards, interchanges and large open areas."],
  ["tunnel-lights", "Tunnel Lights", "outdoor", IMG.street, "Tunnel and underpass luminaires with controlled glare and surge protection."],
  ["stadium-lights", "Stadium Lights", "outdoor", IMG.flood, "High-output sports floodlighting for stadiums, arenas and courts."],
  ["security-lights", "Security Lights", "outdoor", IMG.flood, "Perimeter and security floodlights for boundaries and compounds."],
  ["projection-lights", "Projection Lights", "outdoor", IMG.flood, "Long-throw projection lights for facades and large-area throws."],
  ["module-lights", "Module Lights", "outdoor", IMG.bulb, "LED modules for signage, channel letters and decorative outlines."],
  ["search-lights", "Search Lights", "outdoor", IMG.flood, "Long-range search lights for security and inspection work."],
  ["padel-court-lights", "Padel Court Lights", "outdoor", IMG.flood, "Court floodlighting tuned for padel and small-sided sports."]];
/* id,name,cat,watts[],lumens,ip,warrantyYears,price,img,extra */
var P = [
  ["bulb-12", "Aura LED Bulb", "led-bulbs", [12], "1,200 lm", "IP20", 1, 450, IMG.bulb, "E27 base · 6500K daylight"],
  ["bulb-18", "Aura LED Bulb Pro", "led-bulbs", [18], "1,800 lm", "IP20", 1, 650, IMG.bulb, "E27 base · brighter rooms & shops"],
  ["ceiling-24", "Halo Ceiling Light", "ceiling-lights", [18, 24, 36], "2,400 lm", "IP20", 2, 3200, IMG.panel, "Surface mount · no false ceiling needed"],
  ["tube-18", "T8 LED Tube 4 ft", "tube-lights", [9, 18, 22], "1,900 lm", "IP20", 1, 1450, IMG.tube, "Replaces 36W fluorescent"],
  ["tube-36", "Industrial Tube", "tube-lights", [28, 36, 45], "3,900 lm", "IP20", 2, 2650, IMG.tube, "Workshops & production floors"],
  ["down-12", "Recessed Downlight", "down-lights", [6, 12, 18, 24], "1,080 lm", "IP20", 2, 950, IMG.down, "6-inch cut-out · 4000K / 6500K"],
  ["down-cob", "COB Downlight", "down-lights", [12, 20, 30], "2,100 lm", "IP20", 2, 1750, IMG.down, "Focused beam · retail & lobbies"],
  ["panel-36", "Slim Panel Light 2×2", "panel-lights", [36, 48], "3,600 lm", "IP20", 2, 2850, IMG.panel, "Recessed / surface · offices & clinics"],
  ["panel-backlit", "Backlit Panel", "panel-lights", [40, 48, 72], "4,560 lm", "IP20", 3, 4200, IMG.panel, "Even light, no yellowing diffuser"],
  ["slim-18", "Slim Panel Round", "slim-panel-lights", [6, 12, 18, 24], "1,620 lm", "IP20", 1, 1150, IMG.panel, "False ceilings · homes & offices"],
  ["surface-18", "Surface Mount Round", "surface-mount-lights", [12, 18, 24], "1,710 lm", "IP20", 2, 1550, IMG.down, "No false ceiling required"],
  ["spot-10", "Track Spot Light", "spot-lights", [10, 20, 30], "1,100 lm", "IP20", 2, 1950, IMG.down, "Adjustable head · accent beams"],
  ["highbay-150", "High-Bay Light", "highbay-lights", [100, 150, 200], "21,000 lm", "IP65", 3, 16800, IMG.hero, "140 lm/W · 6–10 m ceilings"],
  ["highbay-240", "High-Bay Light Max", "highbay-lights", [200, 240, 300], "33,600 lm", "IP65", 3, 24500, IMG.hero, "Tall bays & heavy industry"],
  ["triproof-50", "Tri-Proof Batten", "tri-proof-lights", [40, 50], "6,250 lm", "IP66", 3, 5400, IMG.tube, "Damp & wash-down areas"],
  ["batten-36", "LED Batten", "batten-lights", [18, 36], "3,420 lm", "IP20", 2, 2350, IMG.tube, "Garages, stores & utility rooms"],
  ["strip-5m", "LED Strip 5 m", "strip-lights", [24, 48], "2,400 lm", "IP20", 1, 1850, IMG.bulb, "Coves, shelves & signage"],
  ["track-20", "Track Light Bar", "track-lights", [20, 30], "2,000 lm", "IP20", 2, 3400, IMG.down, "Retail displays & galleries"],
  ["street-120", "Street Light", "street-lights", [60, 90, 120, 150], "14,400 lm", "IP66", 3, 12400, IMG.street, "Surge protection · pole mount"],
  ["street-200", "Street Light Highway", "street-lights", [150, 200, 250, 350], "30,000 lm", "IP66", 3, 21800, IMG.street, "Main roads & highways"],
  ["flood-100", "Flood Light", "flood-lights", [50, 100, 150, 200], "11,000 lm", "IP66", 2, 6850, IMG.flood, "Die-cast body · adjustable bracket"],
  ["flood-400", "Flood Light Max", "flood-lights", [300, 400], "44,000 lm", "IP65", 3, 19800, IMG.flood, "Yards, facades & billboards"],
  ["canopy-120", "Canopy Light", "canopy-lights", [100, 120], "15,000 lm", "IP65", 3, 14200, IMG.flood, "Fuel pumps & parking decks"],
  ["mast-500", "High Mast Flood", "high-mast-lights", [400, 500, 1000], "65,000 lm", "IP66", 3, 46500, IMG.street, "Interchanges & large yards"],
  ["tunnel-140", "Tunnel Light", "tunnel-lights", [85, 140, 200], "19,600 lm", "IP66", 3, 18900, IMG.street, "Controlled glare · surge protected"],
  ["stadium-800", "Stadium Flood", "stadium-lights", [600, 800, 1000], "120,000 lm", "IP66", 3, 88500, IMG.flood, "Arenas & sports grounds"],
  ["security-50", "Security Flood", "security-lights", [30, 50, 100], "5,500 lm", "IP66", 2, 3950, IMG.flood, "Boundaries & compounds"],
  ["projection-300", "Projection Light", "projection-lights", [150, 300, 500], "36,000 lm", "IP65", 3, 26400, IMG.flood, "Long-throw facade lighting"],
  ["module-1", "Signage Module", "module-lights", [1, 2], "110 lm", "IP65", 1, 180, IMG.bulb, "Channel letters & outlines"],
  ["search-300", "Search Light", "search-lights", [200, 300, 600], "27,000 lm", "IP65", 2, 22400, IMG.flood, "Long-range security beam"],
  ["padel-240", "Padel Court Light", "padel-court-lights", [240, 320], "44,400 lm", "IP66", 3, 31800, IMG.flood, "Even court coverage, low glare"]];
var PRODUCTS = P.map(function (r) {
  return {
    id: r[0], name: r[1], cat: r[2], watts: r[3], watt: r[3][Math.min(1, r[3].length - 1)],
    lumens: r[4], ip: r[5], warranty: r[6], price: r[7], img: r[8], extra: r[9], sku: "MR-" + r[0].toUpperCase()
  };
});
var APPS = [
  ["warehouse", "Warehouse", "Highbay · Tri Proof · Tube", IMG.hero, ["highbay-lights", "tri-proof-lights", "tube-lights"]],
  ["parking-lot", "Parking Lot", "Canopy · Flood · High Mast", IMG.flood, ["canopy-lights", "flood-lights", "high-mast-lights"]],
  ["fuel-pump", "Fuel Pump", "Canopy · Street · Flood", IMG.flood, ["canopy-lights", "street-lights", "flood-lights"]],
  ["office", "Office", "Panel · Down Light · Linear", IMG.panel, ["panel-lights", "down-lights", "slim-panel-lights"]],
  ["garage", "Garage", "Tri Proof · Tube · Canopy", IMG.tube, ["tri-proof-lights", "tube-lights", "canopy-lights"]],
  ["factory", "Factory", "Highbay · Flood · Batten", IMG.hero, ["highbay-lights", "flood-lights", "batten-lights"]],
  ["industries", "Industries", "High Mast · Projection · Highbay", IMG.hero, ["high-mast-lights", "projection-lights", "highbay-lights"]],
  ["retail", "Retail", "Track · Spot · Strip · Panel", IMG.down, ["track-lights", "spot-lights", "strip-lights", "panel-lights"]],
  ["healthcare", "Healthcare", "Panel · Linear · Sealed", IMG.panel, ["panel-lights", "tri-proof-lights", "down-lights"]],
  ["hospitality", "Hospitality", "Strip · Pendant · Accent", IMG.bulb, ["strip-lights", "spot-lights", "ceiling-lights"]],
  ["security", "Security", "Flood · Projection · Emergency", IMG.flood, ["security-lights", "projection-lights", "flood-lights"]],
  ["streets", "Streets", "Street · High Mast", IMG.street, ["street-lights", "high-mast-lights"]],
  ["garden", "Garden", "Module · Flood · Security", IMG.street, ["module-lights", "flood-lights", "security-lights"]],
  ["stadium-arena", "Stadium / Arena", "Stadium · Projection · Flood", IMG.flood, ["stadium-lights", "projection-lights", "flood-lights"]],
  ["residential-home", "Residential / Home", "Bulb · Strip · Surface Mount", IMG.bulb, ["led-bulbs", "strip-lights", "surface-mount-lights", "ceiling-lights"]],
  ["landscape-pathway", "Landscape & Pathway", "Module · Street · Flood", IMG.street, ["module-lights", "street-lights", "security-lights"]]];
var TIERS = [
  { y: 1, name: "Standard Series", tag: "Everyday", desc: "Reliable everyday performance for homes, retail and offices." },
  { y: 2, name: "Plus Series", tag: "Most specified", desc: "Commercial-grade fixtures engineered for uptime and fast payback." },
  { y: 3, name: "Pro Series", tag: "Premium", desc: "Heavy-duty luminaires for the harshest environments and longest service life." }];
var PROJECTS = [
  {
    id: "warehouse-lahore", kind: "Factory", sector: "Warehouse & Logistics", title: "Distribution Warehouse, Lahore", img: IMG.hero, save: "52% energy ↓",
    desc: "High-bay LED replaced metal-halide across the picking aisles — brighter racks, lower load, faster payback.", meta: "Lahore · Sample case",
    body: "A sample case study: 180 high-bay fittings over 9 m aisles, lux levels raised at rack face while connected load fell by roughly half. Final project stories will replace this placeholder once MR Traders' real installs are documented."
  },
  {
    id: "food-plant", kind: "Factory", sector: "Food Processing", title: "Food Processing Plant", img: IMG.panel, save: "50% energy ↓",
    desc: "Sealed, wash-down-ready fixtures across processing and packing halls.", meta: "Punjab · Sample case",
    body: "A sample case study: tri-proof and panel fittings in cold rooms and packing halls, chosen for sealed housings and easy cleaning. Real numbers will be published with the client's permission."
  },
  {
    id: "street-corridor", kind: "Street", sector: "Outdoor Street Lighting", title: "Urban Street Corridor", img: IMG.street, save: "50% energy ↓",
    desc: "IP66 street luminaires along a flagship corridor — even coverage, minimal glare.", meta: "Lahore · Sample case",
    body: "A sample case study: street luminaires spaced for uniform coverage with sharp cut-off to keep light on the road, not in drivers' eyes."
  },
  {
    id: "fuel-canopy", kind: "Fuel Pump", sector: "Canopy Lighting", title: "Fuel Station Canopy", img: IMG.flood, save: "48% energy ↓",
    desc: "Canopy and forecourt lighting relit for brighter nights at half the load.", meta: "Sample case",
    body: "A sample case study: canopy fittings over the pumps plus floodlighting on the forecourt, specified for glare control and surge protection."
  },
  {
    id: "office-tower", kind: "Office", sector: "Office Lighting", title: "Corporate Office Floor", img: IMG.panel, save: "44% energy ↓",
    desc: "Backlit panels and downlights across open-plan floors and meeting rooms.", meta: "Sample case",
    body: "A sample case study: 2×2 backlit panels with downlight accents, colour temperature matched across floors for a consistent look."
  }];
var POSTS = [
  {
    id: "choose-bulbs", title: "How to choose LED bulbs: wattage, lumens and price explained", img: IMG.bulb, mins: 8,
    desc: "Compare bulb wattage, lumens and price, and pick energy-efficient bulbs that last — with a simple buyer's checklist.",
    body: ["Lumens measure brightness; watts measure power. A modern 12W LED bulb gives roughly the light of an old 75W incandescent, so shop by lumens first and watts second.", "Check the base (E27 screw or B22 bayonet), the colour temperature — 3000K warm for living rooms, 6500K daylight for kitchens and work areas — and the warranty length, which is the clearest signal of driver quality.", "Finally, compare price per lumen, not price per bulb. The cheapest bulb is rarely the cheapest light over three years."]
  },
  {
    id: "panel-guide", title: "LED panel lights: the complete guide to modern panel lighting", img: IMG.panel, mins: 10,
    desc: "Sizes, mounting, colour temperature and payback — how to pick the right LED panel for your space.",
    body: ["Panels come in 2×2 ft and 1×4 ft formats for false ceilings, plus round and square slim panels for homes. Backlit panels age more gracefully than edge-lit ones because the diffuser does not yellow.", "For offices, aim for even, glare-free light at desk level; 36–48W panels spaced on a regular grid usually beat a few overpowered fittings.", "Payback is simple maths: watts saved × hours × tariff. Our savings calculator on the Go Green page does it in seconds."]
  },
  {
    id: "downlight-price", title: "Down lights price: what affects the cost of LED down lights", img: IMG.down, mins: 7,
    desc: "Wattage, drivers, housing, brand and warranty — what drives downlight pricing and how to choose value.",
    body: ["Two downlights that look identical can differ three-fold in price. The gap is usually the driver, the heat sink mass, and the warranty behind them.", "Cut-out size matters too: measure your ceiling hole before ordering, and match colour temperature across a room so the ceiling reads as one surface.", "For bulk orders, ask for the price at your quantity — downlight pricing moves quickly with volume."]
  },
  {
    id: "strip-guide", title: "LED strip lights: types, price and where to use them", img: IMG.bulb, mins: 9,
    desc: "SMD vs COB strips, interior, kitchen and commercial use, and what affects strip-light pricing.",
    body: ["SMD strips show individual dots; COB strips give a continuous line of light and look far better in visible coves and shelves.", "Price depends on LED density, colour rendering, waterproofing and the power supply you pair with the strip — never run a long strip from one end only.", "Use aluminium channel for heat and a clean finish; it is the difference between a strip that lasts and one that dims in a year."]
  },
  {
    id: "warehouse-lighting", title: "Warehouse lighting: high-bay sizing without the guesswork", img: IMG.hero, mins: 11,
    desc: "Ceiling height, beam angle and lux targets — how to size high-bay lighting for racking and open floor.",
    body: ["Start with mounting height: 6–8 m suits 100–150W high-bays, 9–12 m usually needs 200W and above with narrower optics over racking.", "Specify lux at the working plane, not just fitting count, and check uniformity so forklift aisles do not alternate bright and dark.", "Sealed IP65 fittings keep dust out of the optics, which is where most warehouse light loss actually happens."]
  },
  {
    id: "surge-protection", title: "Surge protection for industrial LED lighting", img: IMG.flood, mins: 8,
    desc: "How power surges damage LED drivers, and what facility managers should specify for uptime.",
    body: ["LED drivers are electronics, and surges from switching, generators and lightning are their biggest killer in industrial estates.", "Specify surge protection at the fitting (kV rating) and at the distribution board, especially for street, flood and high-mast installations.", "A slightly dearer fitting with real surge rating is cheaper than a cheap fitting replaced twice."]
  }];
var PRESS = [
  {
    date: "Sample", kind: "Company", title: "MR Traders launches its LED showcase and quote platform",
    desc: "A new way to browse specs and guide prices up front, then build a bulk quote in minutes."
  },
  {
    date: "Sample", kind: "Product", title: "Pro Series warranty tier announced for industrial range",
    desc: "High-bay, street and flood lines now carry the longest warranty in the MR Traders range."
  },
  {
    date: "Sample", kind: "Project", title: "Street-lighting corridor completed with IP66 luminaires",
    desc: "Even coverage and reduced glare along a flagship urban corridor."
  },
  {
    date: "Sample", kind: "Partnership", title: "OEM and private-label programme opens to distributors",
    desc: "Custom modules, finished fixtures and branded packaging for regional partners."
  }];
var ROLES = [
  {
    title: "Sales Engineer — Industrial Lighting", dept: "Sales", desc: "Turn a customer's lighting problem into a specified solution with real lux, savings and payback numbers.",
    do: ["Develop industrial, warehouse and infrastructure accounts", "Run lighting audits and build ROI proposals", "Own the pipeline from enquiry to close"],
    bring: ["BE / BSc with strong commercial aptitude", "2+ years in technical or B2B sales", "Confident, consultative communicator"]
  },
  {
    title: "Marketing Executive", dept: "Marketing", desc: "Promote MR Traders products, grow brand awareness and deepen customer engagement.",
    do: ["Run campaigns across digital and traditional channels", "Manage social platforms and content", "Track performance and report on leads"],
    bring: ["Bachelor's in Marketing or Business", "2–3 years in a marketing role preferred", "Strong communication skills"]
  },
  {
    title: "QA / Test Engineer", dept: "Engineering", desc: "Prove every fixture — own the test bench and the paperwork behind certified products.",
    do: ["Run photometric and ingress test cycles", "Maintain certification documentation", "Drive root-cause analysis"],
    bring: ["BE in Electrical Engineering or Physics", "Documentation discipline", "2+ years in QA or a test lab"]
  },
  {
    title: "Production Supervisor", dept: "Production", desc: "Keep quality, output and yield on target, shift after shift.",
    do: ["Supervise assembly shifts and manpower", "Hit output and first-pass-yield targets", "Enforce ESD, QC and safety procedures"],
    bring: ["Diploma or BSc in a technical discipline", "4+ years in electronics manufacturing", "Team-leadership experience"]
  },
  {
    title: "OEM / Export Executive", dept: "Sales", desc: "Grow the private-label and distributor programme across the region.",
    do: ["Manage OEM and distributor accounts", "Coordinate specs, samples and certification", "Own quotations and shipment schedules"],
    bring: ["BBA or BE with commercial experience", "Knowledge of export documentation", "3+ years in B2B or OEM sales"]
  }];

/* ================= helpers & state ================= */
var state = { quote: {}, search: "", catTab: "category" };
try { state.quote = JSON.parse(localStorage.getItem("mrtraders_quote_v2") || "{}") || {}; } catch (e) { state.quote = {}; }
function saveQuote() { try { localStorage.setItem("mrtraders_quote_v2", JSON.stringify(state.quote)); } catch (e) { } }
state.compare = []; state.recent = [];
try { state.compare = JSON.parse(localStorage.getItem("mrtraders_compare") || "[]") || []; } catch (e) { }
try { state.recent = JSON.parse(localStorage.getItem("mrtraders_recent") || "[]") || []; } catch (e) { }
function saveCompare() { try { localStorage.setItem("mrtraders_compare", JSON.stringify(state.compare)); } catch (e) { } syncCompareBar(); }
function toggleCompare(id) {
  var i = state.compare.indexOf(id);
  if (i > -1) state.compare.splice(i, 1);
  else {
    if (state.compare.length >= 3) { toast("Compare up to 3 products — remove one first"); return; }
    state.compare.push(id); toast("Added to compare");
  }
  saveCompare();
  document.querySelectorAll('[data-compare="' + id + '"]').forEach(function (b) {
    var on = state.compare.indexOf(id) > -1; b.setAttribute("aria-pressed", on);
    b.textContent = on ? "✓ Comparing" : "Compare";
  });
}
function syncCompareBar() {
  var bar = el("compareBar"); if (!bar) return;
  var n = state.compare.length, onCompare = location.hash.indexOf("#/compare") === 0;
  if (n > 0 && !onCompare) {
    bar.style.display = "flex";
    bar.innerHTML = '<span><b>' + n + '</b> to compare</span><a href="#/compare">Compare now →</a>'
      + '<button type="button" id="compareClear">Clear</button>';
    el("compareClear").addEventListener("click", function () { state.compare = []; saveCompare(); render(); });
  }
  else bar.style.display = "none";
}
function el(id) { return document.getElementById(id); }
function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
function fmt(n) { return "Rs " + Math.round(n).toLocaleString("en-PK"); }
function byId(id) { return PRODUCTS.filter(function (x) { return x.id === id; })[0]; }
function catById(id) { return CATS.filter(function (c) { return c[0] === id; })[0]; }
function groupName(id) { var g = GROUPS.filter(function (x) { return x.id === id; })[0]; return g ? g.name : id; }
function prodsInCat(id) { return PRODUCTS.filter(function (p) { return p.cat === id; }); }
function quoteEntries() {
  return Object.keys(state.quote).map(function (key) {
    var parts = key.split("@"), p = byId(parts[0]);
    return { p: p, qty: state.quote[key], key: key, watt: parts[1] ? +parts[1] : (p ? p.watt : null) };
  }).filter(function (e) { return e.p && e.qty > 0; });
}
function quoteQtyFor(id) {
  return quoteEntries().filter(function (e) { return e.p.id === id; })
    .reduce(function (s, e) { return s + e.qty; }, 0);
}
function quoteTotal() { return quoteEntries().reduce(function (s, e) { return s + e.p.price * e.qty; }, 0); }
function quoteCount() { return quoteEntries().reduce(function (s, e) { return s + e.qty; }, 0); }
var toastTimer;
function toast(msg) {
  var t = el("toast"); t.textContent = msg; t.classList.add("show"); clearTimeout(toastTimer);
  toastTimer = setTimeout(function () { t.classList.remove("show"); }, 2600);
}
function addToQuote(id, watt) {
  var p = byId(id); if (!p) return;
  watt = watt || p.watt; var key = id + "@" + watt;
  state.quote[key] = (state.quote[key] || 0) + 1; saveQuote(); syncQuoteBadge();
  toast(p.name + " (" + watt + "W) added to your quote list");
  document.querySelectorAll('[data-inq="' + id + '"]').forEach(function (n) {
    n.textContent = "In quote ×" + quoteQtyFor(id); n.style.display = "";
  });
}
function syncQuoteBadge() {
  var c = el("navCount"); if (c) c.textContent = quoteCount();
  var bar = el("quoteBar"); if (!bar) return;
  var n = quoteCount(), onContact = location.hash.indexOf("#/contact") === 0;
  if (n > 0 && !onContact) {
    bar.style.display = "flex";
    bar.innerHTML = '<span><b>' + n + '</b> item' + (n > 1 ? "s" : "") + ' in quote · <b>' + fmt(quoteTotal()) + '</b></span>'
      + '<a href="#/contact">Review &amp; send quote →</a>';
  }
  else bar.style.display = "none";
}

/* ================= header / footer (reference nav structure) ================= */
function dropCats(groupIds) {
  return groupIds.map(function (gid) {
    var links = CATS.filter(function (c) { return c[2] === gid; }).map(function (c) {
      return '<a href="#/products/' + c[0] + '">' + c[1] + '</a>';
    }).join("");
    return '<div><h4>' + groupName(gid) + '</h4>' + links + '</div>';
  }).join("");
}
function renderChrome(route) {
  var top = route.split("/")[0] || "home";
  function act(name) { return top === name ? ' class="nav-item active"' : ' class="nav-item"'; }
  el("siteNav").innerHTML =
    '<a class="logo" href="#/" aria-label="MR Traders home"><img class="logo-img" src="assets/client/logo.jpg" alt="MR Traders logo"><span><b>MR Traders</b><small>LED Lighting</small></span></a>'
    + '<span class="logo-sep"></span><span class="logo-tag"><span>Light Smart</span><br>Save More</span>'
    + '<nav class="nav-links" aria-label="Main">'
    + '<div' + act("home") + '><a href="#/">Home</a></div>'
    + '<div' + act("products") + '><a href="#/products">Products <span class="car">▾</span></a><div class="drop cols">'
    + dropCats(["indoor", "industrial", "smart", "outdoor"])
    + '<div style="grid-column:1/-1;border-top:1px solid var(--line);padding-top:12px"><a href="#/products" style="color:var(--amber)">View All Products →</a></div></div></div>'
    + '<div' + act("applications") + '><a href="#/applications">Applications <span class="car">▾</span></a><div class="drop cols2">'
    + APPS.map(function (a) { return '<a href="#/applications/' + a[0] + '">' + a[1] + '<small>' + a[2] + '</small></a>'; }).join("")
    + '<a href="#/applications" style="color:var(--amber)">All Applications →</a></div></div>'
    + '<div' + act("warranty") + '><a href="#/warranty/2">Warranty <span class="car">▾</span></a><div class="drop" style="min-width:340px">'
    + TIERS.map(function (t) { return '<a href="#/warranty/' + t.y + '">' + t.y + ' yrs — ' + t.tag + ' · ' + t.name + '<small>' + t.desc + '</small></a>'; }).join("") + '</div></div>'
    + '<div' + act("resources") + '><a href="#/projects">Resources <span class="car">▾</span></a><div class="drop" style="min-width:280px">'
    + '<a href="#/projects">Projects</a><a href="#/catalogs">Catalogs</a><a href="#/blog">Blogs</a><a href="#/press">Press Releases</a></div></div>'
    + '<div' + act("company") + '><a href="#/about">Company <span class="car">▾</span></a><div class="drop" style="min-width:300px">'
    + '<a href="#/about">About</a><a href="#/clients">Our Clients</a><a href="#/oem">OEM Partnership</a>'
    + '<a href="#/certifications">Certifications</a><a href="#/careers">Careers</a><a href="#/go-green">Go Green, Go Smart</a><a href="#/contact">Contact</a></div></div>'
    + '</nav>'
    + '<div class="head-tools"><button class="theme-toggle" type="button" id="themeToggle" '
    + 'aria-label="Toggle light and dark mode" title="Light / dark mode">'
    + ((document.documentElement && document.documentElement.getAttribute("data-theme")) === "light" ? "☾" : "☀") + '</button>'
    + '<label class="head-search">⌕ <input id="headSearch" type="search" placeholder="Search products" aria-label="Search products"></label>'
    + '<a class="quote-btn" href="#/contact">Get a quote <span aria-hidden="true">→</span><span class="count" id="navCount">' + quoteCount() + '</span></a>'
    + '<button class="burger" type="button" id="burger" aria-label="Open menu" aria-expanded="false">☰</button></div>';
  el("mobileMenu").innerHTML = '<label class="mobile-search">⌕ <input id="mobileSearch" type="search" placeholder="Search products" aria-label="Search products"></label>'
    + '<h4>Products</h4><a href="#/products">All Products</a>'
    + CATS.map(function (c) { return '<a href="#/products/' + c[0] + '">' + c[1] + '</a>'; }).join("")
    + '<h4>Applications</h4><a href="#/applications">All Applications</a>'
    + APPS.map(function (a) { return '<a href="#/applications/' + a[0] + '">' + a[1] + '</a>'; }).join("")
    + '<h4>Warranty</h4>' + TIERS.map(function (t) { return '<a href="#/warranty/' + t.y + '">' + t.y + ' Years — ' + t.name + '</a>'; }).join("")
    + '<h4>Resources</h4><a href="#/projects">Projects</a><a href="#/catalogs">Catalogs</a><a href="#/blog">Blogs</a><a href="#/press">Press Releases</a>'
    + '<h4>Company</h4><a href="#/about">About</a><a href="#/clients">Our Clients</a><a href="#/oem">OEM Partnership</a>'
    + '<a href="#/certifications">Certifications</a><a href="#/careers">Careers</a><a href="#/go-green">Go Green, Go Smart</a><a href="#/contact">Contact</a>';
  el("burger").addEventListener("click", function () {
    var m = el("mobileMenu"), open = m.classList.toggle("open");
    this.setAttribute("aria-expanded", open); this.textContent = open ? "✕" : "☰";
  });
  el("mobileMenu").addEventListener("click", function (e) { if (e.target.tagName === "A") { el("mobileMenu").classList.remove("open"); } });
  var hs = el("headSearch");
  hs.addEventListener("keydown", function (e) { if (e.key === "Enter") { state.search = hs.value.trim().toLowerCase(); location.hash = "#/products"; } });
  var ms = el("mobileSearch");
  if (ms) ms.addEventListener("keydown", function (e) {
    if (e.key === "Enter") {
      state.search = ms.value.trim().toLowerCase(); el("mobileMenu").classList.remove("open");
      if (location.hash === "#/products") render(); else location.hash = "#/products";
    }
  });
  syncQuoteBadge(); syncCompareBar();
  el("siteFooter").innerHTML = '<div class="wrap"><div class="foot">'
    + '<div><h3>MR Traders</h3><p>LED lighting for homes, offices, factories and streets. Clear specs, open guide prices, and bulk quotes without the runaround.</p>'
    + '<p style="margin-top:18px">Malik M. Riaz: <b style="color:#fff">0321-4068093</b><br>Malik M. Shehbaz: <b style="color:#fff">0321-4887973</b><br>Email: <b style="color:#fff">' + (SITE.email || "to be added") + '</b><br>Address: <b style="color:#fff">' + (SITE.address || "to be added") + '</b></p></div>'
    + '<nav class="foot-links" aria-label="Explore"><h4>Explore</h4><a href="#/products">Products</a><a href="#/applications">Applications</a><a href="#/warranty/2">Warranty</a><a href="#/catalogs">Catalogs</a></nav>'
    + '<nav class="foot-links" aria-label="Company"><h4>Company</h4><a href="#/about">About</a><a href="#/clients">Our Clients</a><a href="#/oem">OEM Partnership</a><a href="#/certifications">Certifications</a><a href="#/careers">Careers</a></nav>'
    + '<nav class="foot-links" aria-label="Resources"><h4>Resources</h4><a href="#/projects">Projects</a><a href="#/blog">Blogs</a><a href="#/press">Press Releases</a><a href="#/go-green">Go Green, Go Smart</a><a href="#/contact">Contact Us →</a></nav>'
    + '</div><div class="foot-base"><span>© MR Traders — sample demo website</span><span>Products, specs, projects &amp; prices shown are placeholders</span></div></div>';
}

/* ================= shared blocks ================= */
function wattPills(p, cls) {
  return '<div class="watt-pills ' + (cls || "") + '" role="group" aria-label="Choose wattage for ' + esc(p.name) + '">'
    + p.watts.map(function (w) {
      return '<button type="button" class="watt-pill" data-watt-pick="' + w + '"'
        + ' aria-pressed="' + (w === p.watt) + '">' + w + 'W</button>';
    }).join("") + '</div>';
}
var BESTSELLERS = { "flood-100": "Bestseller", "bulb-18": "Bestseller", "down-12": "Popular", "panel-36": "Popular" };
function prodCard(p) {
  var inq = quoteQtyFor(p.id);
  return '<article class="prod"><div class="ph"><a href="#/product/' + p.id + '" aria-label="View ' + esc(p.name) + '"><img src="' + p.img + '" alt="' + esc(p.name) + '" loading="lazy" decoding="async"></a>'
    + (BESTSELLERS[p.id] ? '<span class="best-badge">' + BESTSELLERS[p.id] + '</span>' : "")
    + '<span class="inq" data-inq="' + p.id + '"' + (inq ? '' : ' style="display:none"') + '>In quote ×' + (inq || 0) + '</span></div>'
    + '<div class="body"><span class="cat">' + groupName(catById(p.cat)[2]) + '</span>'
    + '<h3><a href="#/product/' + p.id + '">' + esc(p.name) + '</a></h3>'
    + wattPills(p)
    + '<span class="sku">' + p.sku + '</span>'
    + '<div class="spec-pills"><span><b>' + p.lumens + '</b></span><span>3000K / 4000K / 6500K</span><span>' + p.ip + '</span><span>' + p.warranty + '-yr warranty</span></div>'
    + '<div class="price-row"><span class="price">' + fmt(p.price) + '</span><span class="price-note">guide price</span></div>'
    + '<div class="actions"><button class="add" type="button" data-add="' + p.id + '" data-watt="' + p.watt + '">Add to quote</button>'
    + '<a class="det" href="#/product/' + p.id + '">Details</a></div>'
    + '<button class="compare-btn" type="button" data-compare="' + p.id + '" aria-pressed="'
    + (state.compare.indexOf(p.id) > -1) + '">' + (state.compare.indexOf(p.id) > -1 ? "✓ Comparing" : "Compare") + '</button>'
    + '</div></article>';
}
function projectCard(pr) {
  return '<a class="pcard" href="#/projects/' + pr.id + '"><div class="ph"><img src="' + pr.img + '" alt="' + esc(pr.title) + '" loading="lazy">'
    + '<span class="pill">' + pr.sector + '</span><span class="pill save">' + pr.save + '</span></div>'
    + '<div class="body"><h3>' + esc(pr.title) + '</h3><p>' + esc(pr.desc) + '</p>'
    + '<div class="foot"><span>' + pr.meta + '</span><b>Read case →</b></div></div></a>';
}
function catTilesHTML(mode) {
  if (mode === "application") return APPS.slice(0, 4).map(function (a) {
    return '<a class="cat-tile" href="#/applications/' + a[0] + '"><div class="ph"><img src="' + a[3] + '" alt="' + a[1] + ' lighting" loading="lazy"></div>'
      + '<h3>' + a[1] + '</h3><p>' + a[2] + '</p></a>';
  }).join("");
  if (mode === "warranty") return TIERS.map(function (t) {
    var n = PRODUCTS.filter(function (p) { return p.warranty === t.y; }).length;
    return '<a class="cat-tile" href="#/warranty/' + t.y + '"><div class="ph"><img src="' + IMG.hero + '" alt="' + t.name + '" loading="lazy"><span class="n">' + n + '</span></div>'
      + '<h3>' + t.y + '-Year Warranty — ' + t.name + '</h3><p>' + t.tag + ' · ' + t.desc + '</p></a>';
  }).join("")
    + '<a class="cat-tile" href="#/catalogs"><div class="ph"><img src="' + IMG.panel + '" alt="Catalogs" loading="lazy"></div>'
    + '<h3>Catalogs &amp; Spec Sheets</h3><p>Download the range brochures</p></a>';
  return GROUPS.map(function (g) {
    var n = PRODUCTS.filter(function (p) { return catById(p.cat)[2] === g.id; }).length;
    return '<a class="cat-tile" href="#/products"><div class="ph"><img src="' + g.img + '" alt="' + g.name + '" loading="lazy"><span class="n">' + n + '</span></div>'
      + '<h3>' + g.name + '</h3><p>' + g.subs + '</p></a>';
  }).join("");
}
function sustainHTML() {
  return '<section class="sustain center"><div class="wrap"><span class="tagpill">● Sustainability</span>'
    + '<h2>Brighter sites,<br>lighter bills.</h2>'
    + '<p class="lead">Efficient LED fixtures with clear specs and honest guide prices — cut the energy, keep the light. '
    + 'That is the MR Traders approach for homes, offices, factories and streets.</p>'
    + '<p style="margin:36px 0 0"><a class="btn btn-white" href="#/go-green">Explore Go Green, Go Smart →</a></p>'
    + '<div class="sus-cards">'
    + '<div class="sus-card"><div class="ic">↯</div><h3>Lower energy, same light</h3><p>LED replacements typically halve lighting load versus the legacy fittings they replace.</p></div>'
    + '<div class="sus-card"><div class="ic">◎</div><h3>Built to be serviced</h3><p>Replaceable drivers and modular housings — repair, don\'t replace.</p></div>'
    + '<div class="sus-card"><div class="ic">⛨</div><h3>Specs you can verify</h3><p>Wattage, lumens, IP rating and warranty on every product, before you spend a rupee.</p></div>'
    + '</div></div></section>';
}
function ctaHTML(title, sub) {
  return '<section style="padding:84px 0"><div class="wrap center"><p class="eyebrow2">Start a conversation</p>'
    + '<h2 class="sec" style="margin-inline:auto">' + title + '</h2><p class="lead" style="margin-inline:auto">' + sub + '</p>'
    + '<p style="margin:34px 0 0"><a class="btn btn-amber" href="#/contact">Get a quote →</a></p></div></section>';
}
function faqHTML(items) {
  return '<div class="faq">' + items.map(function (f) {
    return '<details><summary>' + f[0] + '</summary><p>' + f[1] + '</p></details>';
  }).join("") + '</div>';
}

/* ================= HOME (reference section order) ================= */
function pageHome() {
  var featured = CATS.slice(0, 12);
  return '<div class="hero"><img class="hero-bg" src="' + IMG.hero + '" alt="" aria-hidden="true"><div class="wrap hero-grid">'
    + '<div class="hero-copy"><p class="kicker">LED lights in Pakistan for homes and industry</p>'
    + '<h1>Every Site.<br><span class="hero-accent">Lit Right.</span></h1>'
    + '<p class="sub">MR Traders is a specialized LED bulb manufacturer — durable, energy-efficient bulbs and flood lights in multiple voltage ranges for homes, shops and industry across Pakistan.</p>'
    + '<div class="hero-ctas"><a class="btn btn-amber" href="#/products">Explore products →</a><a class="btn btn-ghost" href="#/contact">Get a quote →</a></div>'
    + '<div class="hero-points"><span><b>140</b> lm/W efficacy</span><span><b>IP66</b> sealed outdoor</span><span><b>3-yr</b> Pro warranty</span></div></div>'
    + '<div class="stage hero-stage"><div class="stage-top"><span class="live-dot">View in 3D</span><span>Drag to rotate · scroll to explore</span></div>'
    + '<div class="stage-canvas" id="stageCanvas"><img class="stage-fallback" id="stageFallback" src="' + IMG.hero + '" alt="Warehouse lit by LED high-bay lights"></div>'
    + '<div class="hero-spec"><div class="hero-spec-main"><b id="heroModelName">MR Flood Light</b>'
    + '<span id="heroModelSpec">50W / 150W / 200W · 85~265V · In Stock</span></div>'
    + '<div class="hero-spec-buy"><span class="price" id="heroModelPrice">Price on WhatsApp</span>'
    + '<button class="btn btn-amber hero-add" type="button" id="heroAdd" data-add="flood-100" data-watt="100">Add to quote</button></div></div>'
    + '<div class="stage-tabs" role="group" aria-label="Choose a product to view in 3D">'
    + [["flood-100", "MR Flood Light"], ["bulb-18", "MR LED Bulb"], ["panel-36", "Signature SMD"]].map(function (m) {
      return '<button class="stage-tab" type="button" data-model="' + m[0] + '" aria-pressed="' + (m[0] === "flood-100") + '">' + m[1] + '</button>';
    }).join("")
    + '</div></div></div></div>'
    + '<div class="trust-strip"><div class="wrap trust-row">'
    + [["Lahore based", "Ex-godown Lahore se supply"],
    ["WhatsApp par quote", "Malik M. Riaz · 0321-4068093"],
    ["Fan rod tamam sizes", "15 inch se 120 inch, price list site par"],
    ["Warranty tiers", "Standard 1 saal · Plus 2 · Pro 3 saal"],
    ["Bulk / dealer orders", "Dealer rates ke liye rabta karein"]]
      .map(function (t) { return '<div class="trust-item"><b>' + t[0] + '</b><span>' + t[1] + '</span></div>'; }).join("")
    + '</div></div>'
    + '<section><div class="wrap"><p class="eyebrow2">Our products</p>'
    + '<h2 class="sec">MR Traders asal products.</h2>'
    + '<p class="lead" style="margin-bottom:40px">Client ki asal range, asal tasveeron ke sath. '
    + 'Price ke liye WhatsApp par inquire karein.</p>'
    + '<div class="grid4 real-grid">'
    + [["LED Bulb", "50W", "3000K / 6500K", "assets/client/bulb-50.jpg", "50W LED bulb — 3000K aur 6500K dono mein available."],
    ["LED Bulb", "40W", "In Stock", "assets/client/bulb-40.jpg", "40W LED bulb — bade rooms aur shops ke liye."],
    ["LED Bulb", "30W", "In Stock", "assets/client/bulb-30.jpg", "30W LED bulb — tez roshni, kam bill."],
    ["LED Bulb", "20W", "In Stock", "assets/client/bulb-20.jpg", "20W LED bulb — ghar aur office ke liye."],
    ["LED Bulb", "13W", "In Stock", "assets/client/bulb-13.jpg", "13W LED bulb — rozana istemal ke liye."],
    ["Ice Panel", "24W", "In Stock", "assets/client/ice-24.jpg", "24W Ice Panel — ceiling ke liye saaf, barabar roshni."],
    ["Ice Panel", "18W", "In Stock", "assets/client/ice-18.jpg", "18W Ice Panel — slim aur energy saving."],
    ["Ice Panel", "12W", "In Stock", "assets/client/ice-12.jpg", "12W Ice Panel — chhote rooms ke liye."],
    ["Glow SMD", "7W", "In Stock", "assets/client/glow-7.jpg", "Glow 7W SMD — ultra-slim ceiling light."],
    ["Signature SMD", "7W", "In Stock", "assets/client/signature-7.jpg", "Signature 7W SMD — premium ceiling light."],
    ["Flood Light", "200W", "In Stock", "assets/client/flood-200.jpg", "200W flood light — factory, parking aur security ke liye."],
    ["Flood Light", "150W", "In Stock", "assets/client/flood-150.jpg", "150W flood light — outdoor aur commercial use."],
    ["Flood Light", "100W", "In Stock", "assets/client/flood-100.jpg", "100W flood light — gate aur courtyard ke liye."],
    ["Flood Light", "50W", "In Stock", "assets/client/flood-50.jpg", "50W flood light — ghar aur dukaan ke bahar ke liye."],
    ["Fan Rod", "15\"–120\"", "Price list", "assets/client/fan-rod.jpg", "Fan rod tamam sizes — price list neeche di gayi hai."]]
      .map(function (p) {
        return '<article class="prod real-card"><div class="ph"><img src="' + p[3] + '" alt="' + p[0] + ' ' + p[1] + '" loading="lazy" decoding="async">'
          + '<span class="best-badge">' + p[2] + '</span></div><div class="body"><span class="cat">85~265V · ' + p[1] + '</span>'
          + '<h3>' + p[0] + '</h3><p class="real-desc">' + p[4] + '</p>'
          + '<div class="actions"><a class="add real-inquire" target="_blank" rel="noopener" '
          + 'href="https://wa.me/' + SITE.whatsapp + '?text=' + encodeURIComponent("Assalam o Alaikum, mujhe " + p[0] + " " + p[1] + " ki price chahiye.") + '">Inquire on WhatsApp</a></div>'
          + '</div></article>';
      }).join("")
    + '</div></div></section>'
    + '<div class="wrap"><div class="stats-strip">'
    + '<div class="stat"><b>' + PRODUCTS.length + '<em>+</em></b><span>Products listed</span></div>'
    + '<div class="stat"><b>' + CATS.length + '</b><span>Product categories</span></div>'
    + '<div class="stat"><b>' + APPS.length + '</b><span>Application areas</span></div>'
    + '<div class="stat"><b>IP66</b><span>Rain-sealed outdoor options</span></div>'
    + '</div></div>'
    + '<section class="clients-band center"><div class="wrap"><p class="eyebrow2">Sectors we serve</p>'
    + '<h2 class="sec">Lighting for the places Pakistan works, shops and lives.</h2>'
    + '<p class="lead">From factories and warehouses to offices, retail, hospitality and public streets — one catalog, sized to the site. '
    + 'Real client names and logos will appear here once MR Traders confirms them.</p>'
    + '<div class="sector-grid">' + ["Manufacturing", "Warehousing", "Retail & Malls", "Offices", "Hospitality", "Healthcare",
      "Textiles", "Food Processing", "Fuel Stations", "Streets & Roads", "Sports & Courts", "Homes"]
      .map(function (s) { return '<div class="sector">' + s + '</div>'; }).join("") + '</div>'
    + '</div></section>'
    + '<section><div class="wrap center"><p class="eyebrow2">Our products catalog</p>'
    + '<h2 class="sec">Our Product Catalog.</h2>'
    + '<p class="lead">Browse the full MR Traders range three ways — by <a href="#/products">product category</a>, '
    + 'by <a href="#/applications">application environment</a>, or by warranty length. Tap a tab to switch, or open any tile for its full page.</p>'
    + '<div class="tabs" role="group" aria-label="Browse catalog by">'
    + '<button class="tab" type="button" data-cattab="category" aria-pressed="true">Shop by Category</button>'
    + '<button class="tab" type="button" data-cattab="application" aria-pressed="false">Shop by Application</button>'
    + '<button class="tab" type="button" data-cattab="warranty" aria-pressed="false">Shop by Warranty</button></div>'
    + '<div class="cat-tiles" id="catTiles" style="text-align:left">' + catTilesHTML("category") + '</div>'
    + '<p style="margin:52px 0 0"><a class="btn btn-amber" href="#/products">Explore the full catalog →</a></p>'
    + '</div></section>'
    + '<section style="padding-top:0"><div class="wrap"><div class="split"><div>'
    + '<p class="eyebrow2">Our approach</p><h2 class="sec">Pakistan-based LED supplier.</h2>'
    + '<p class="lead">MR Traders brings industrial-grade LED lighting to Pakistani sites — specified for local conditions, '
    + 'local voltage and local budgets, with specs and guide prices shown up front.</p>'
    + '<p class="lead" style="margin-top:18px">We help you pick fixtures that perform in challenging environments, fit your existing '
    + 'infrastructure, and pay back quickly on the electricity bill. Because the result matters.</p>'
    + '<p style="margin:32px 0 0"><a class="btn btn-amber" href="#/about">Get to know us →</a></p></div>'
    + '<div class="ph"><img src="' + IMG.hero + '" alt="Warehouse interior lit by rows of LED high-bay lights"></div>'
    + '</div></div></section>'
    + '<section class="results-band"><div class="wrap"><div class="split" style="align-items:start"><div>'
    + '<p class="eyebrow2">For us, results matter</p>'
    + '<h2 class="sec" style="font-size:clamp(1.9rem,3.4vw,2.9rem)">Are you looking for efficient fixtures that deliver real savings and safety?</h2>'
    + '<p class="lead">Our sample range is specified for uptime, sealed against dust and rain where it counts, and backed by warranty tiers '
    + 'you can compare before you buy.</p></div>'
    + '<div class="big-stats">'
    + '<div class="big-stat"><p class="eyebrow2">Efficacy up to</p><div class="big-num">140 <em>lm/W</em></div>'
    + '<p>Maximum lumens per watt across the industrial high-bay range in this catalog.</p></div>'
    + '<div class="big-stat"><p class="eyebrow2">Warranty up to</p><div class="big-num">3 <em>years</em></div>'
    + '<p>Pro Series cover on industrial lines, confirmed in writing on your quote.</p></div>'
    + '</div></div></div></section>'
    + '<section><div class="wrap"><p class="eyebrow2">Field results</p>'
    + '<h2 class="sec">See the results of working with us.</h2>'
    + '<p class="lead" style="margin-bottom:44px">Sample project stories showing how installs are documented — real sites, '
    + 'real before-and-after numbers will replace these placeholders.</p>'
    + '<div class="grid3">' + PROJECTS.slice(0, 3).map(projectCard).join("") + '</div>'
    + '<p style="margin:40px 0 0"><a class="btn btn-outline" href="#/projects">View all projects →</a></p>'
    + '</div></section>'
    + '<section style="padding-top:0"><div class="wrap"><p class="eyebrow2">Featured products</p>'
    + '<h2 class="sec">MR Traders products for every site.</h2>'
    + '<p class="lead" style="margin-bottom:44px">Flagship categories from the indoor, industrial and outdoor ranges — '
    + 'open a category to see the full lineup.</p>'
    + '<div class="grid4">' + featured.map(function (c) {
      return '<a class="fcard" href="#/products/' + c[0] + '"><div class="ph"><img src="' + c[3] + '" alt="' + c[1] + '" loading="lazy">'
        + '<span class="pill">' + c[1] + '</span></div><div class="body"><h3>' + c[1] + '</h3><p>' + c[4] + '</p>'
        + '<div class="foot"><span>MR Traders</span><b>View category →</b></div></div></a>';
    }).join("") + '</div>'
    + '</div></section>'
    + '<section style="padding-top:0"><div class="wrap"><p class="eyebrow2">Featured range</p>'
    + '<h2 class="sec">Lighting for every space.</h2>'
    + '<div class="showcase-grid">'
    + [["Panel & ceiling lights", IMG.panel, "#/products/panel-lights"],
    ["Downlights", IMG.down, "#/products/down-lights"],
    ["LED bulbs", IMG.bulb, "#/products/led-bulbs"],
    ["Tube & batten lights", IMG.tube, "#/products/tube-lights"],
    ["Flood lights", IMG.flood, "#/products/flood-lights"],
    ["Street lights", IMG.street, "#/products/street-lights"]]
      .map(function (s) {
        return '<a class="showcase-card" href="' + s[2] + '"><img src="' + s[1] + '" loading="lazy" decoding="async" alt="' + s[0] + '">'
          + '<span>' + s[0] + ' →</span></a>';
      }).join("")
    + '</div></div></section>'
    + '<section style="padding-top:0"><div class="wrap"><p class="eyebrow2">Why choose MR Lights</p>'
    + '<h2 class="sec">Seedha rabta, saaf prices.</h2>'
    + '<div class="why-grid">'
    + [["Asal price list, chhupa kuch nahi", "Fan rod ki poori price list site par lagi hai — size, carton quantity aur per-piece price ke saath."],
    ["Quote seedha WhatsApp par", "Products chunein, quantity set karein, quote ek click mein Malik M. Riaz ke WhatsApp par bhejein."],
    ["Lahore godown se supply", "Prices ex-godown Lahore hain, tamam fan rod sizes demand par bhi available hain."],
    ["Warranty claim bhi WhatsApp par", "Har product par warranty likhi hai, claim form bhi WhatsApp se hi jata hai — daftar ke chakkar nahi."],
    ["Dealer aur bulk rates", "Dukaan aur project orders ke liye Malik M. Shehbaz se dealer rates confirm karein: 0321-4887973."],
    ["Specialized manufacturer", "LED bulb production par mukammal focus — har bulb dispatch se pehle test hota hai, 25,000+ hours lifespan."]]
      .map(function (w) { return '<div class="why-card"><h3>' + w[0] + '</h3><p>' + w[1] + '</p></div>'; }).join("")
    + '</div></div></section>'
    + '<section style="padding-top:0"><div class="wrap"><p class="eyebrow2">Customer reviews</p>'
    + '<h2 class="sec">Customers kya kehte hain.</h2>'
    + '<p class="lead">Sample reviews hain — asal customer reviews client se confirm karke yahan lagaye jayenge.</p>'
    + '<div class="why-grid">'
    + [["★★★★★", "Flood lights ki quality bohat achi hai, godown ke bahar 100W lagayi, roshni poori aur bill bhi kam.", "Sample review · Lahore"],
    ["★★★★★", "Fan rod ke tamam sizes ek hi jagah mil gaye, price list pehle se saaf thi, koi behes nahi hui.", "Sample review · Gujranwala"],
    ["★★★★★", "WhatsApp par quote bheja, usi din jawab mil gaya. Dealer rates bhi munasib hain.", "Sample review · Faisalabad"]]
      .map(function (r) {
        return '<div class="why-card review-card"><div class="stars">' + r[0] + '</div><p>“' + r[1] + '”</p>'
          + '<b>' + r[2] + '</b></div>';
      }).join("")
    + '</div></div></section>'
    + '<section style="padding-top:0"><div class="wrap"><p class="eyebrow2">Delivery & ordering</p>'
    + '<h2 class="sec">Order karna asaan hai.</h2>'
    + '<div class="why-grid">'
    + [["1 · Quote bhejein", "Products chunein ya fan rod size batayein, quote WhatsApp par Malik M. Riaz ko bhejein: 0321-4068093."],
    ["2 · Price confirm", "Final price aur availability WhatsApp par confirm hogi. Prices ex-godown Lahore hain."],
    ["3 · Pickup / dispatch", "Lahore godown se pickup, ya apne sheher dispatch ki maloomat order ke waqt confirm karein."]]
      .map(function (w) { return '<div class="why-card"><h3>' + w[0] + '</h3><p>' + w[1] + '</p></div>'; }).join("")
    + '</div><p class="lead" style="margin-top:22px">Cash on delivery, delivery charges aur shehron ki list client se confirm karke yahan add ki jayegi.</p>'
    + '</div></section>'
    + '<section style="padding-top:0"><div class="wrap"><div class="split" style="align-items:start"><div>'
    + '<p class="eyebrow2">MR Lights price list</p><h2 class="sec">Fan rods, all sizes.</h2>'
    + '<p class="lead">Fan rods from 15 inch to 120 inch, plus fan hooks — prices ex-godown Lahore. '
    + 'All sizes available on demand. Prices are subject to change without notice.</p>'
    + '<p style="margin:28px 0 0"><a class="btn btn-wa" target="_blank" rel="noopener" '
    + 'href="https://wa.me/' + SITE.whatsapp + '?text=' + encodeURIComponent("Assalam o Alaikum, mujhe fan rod ki price / order ki maloomat chahiyein.") + '">Order on WhatsApp</a></p>'
    + '<p class="lead" style="margin-top:22px;font-size:.98rem">Malik M. Riaz · 0321-4068093<br>Malik M. Shehbaz · 0321-4887973</p></div>'
    + '<div class="compare-wrap"><table class="compare-table price-table"><tr><td>Size</td><td>Qty / Ctn</td><td>Price / Piece</td></tr>'
    + [["Fan Rod 15 Inch", "50 Pcs", 200], ["Fan Rod 18 Inch", "50 Pcs", 230], ["Fan Rod 24 Inch", "50 Pcs", 300],
    ["Fan Rod 30 Inch", "25 Pcs", 380], ["Fan Rod 36 Inch", "25 Pcs", 460], ["Fan Rod 42 Inch", "25 Pcs", 530],
    ["Fan Rod 48 Inch", "25 Pcs", 600], ["Fan Rod 60 Inch", "25 Pcs", 750], ["Fan Rod 72 Inch", "25 Pcs", 920],
    ["Fan Rod 84 Inch", "25 Pcs", 1070], ["Fan Rod 96 Inch", "25 Pcs", 1220], ["Fan Rod 108 Inch", "25 Pcs", 1380],
    ["Fan Rod 120 Inch", "25 Pcs", 1530], ["Fan Hook", "100 Pcs", 150]]
      .map(function (r) { return '<tr><td>' + r[0] + '</td><td>' + r[1] + '</td><td><b>Rs ' + r[2].toLocaleString() + '</b></td></tr>'; }).join("")
    + '</table></div></div></div></section>'
    + sustainHTML()
    + (state.recent.length ? '<section style="padding-bottom:0"><div class="wrap"><p class="eyebrow2">Recently viewed</p>'
      + '<h2 class="sec">Pick up where you left off.</h2><div class="grid3" style="margin-top:36px">'
      + state.recent.map(byId).filter(Boolean).slice(0, 3).map(prodCard).join("") + '</div></div></section>' : "")
    + '<section><div class="wrap"><p class="eyebrow2">FAQ</p><h2 class="sec">Frequently asked questions</h2>'
    + faqHTML([
      ["What types of LED lights does MR Traders supply?", "Bulbs, ceiling lights, panel lights, downlights, tube lights, highbay, street, flood and strip lights for indoor, industrial and outdoor use."],
      ["Which LED lights are best for a home?", "Bulbs and ceiling lights for rooms without a false ceiling; downlights or slim panels where you have one."],
      ["What is the difference between panel, ceiling and down lights?", "Panels sit flush in a false ceiling, ceiling lights mount on the surface, and downlights are small recessed fittings from 6W to 25W."],
      ["Which lights suit offices, factories and warehouses?", "Offices use panels and downlights. Factories and warehouses use highbay, tri-proof, batten and tube lights."],
      ["What street and flood lights are available?", "Street lights are IP66 from 30W to 350W; flood lights are IP65/IP66 from 20W to 400W, including 50W, 100W, 150W and 200W models."],
      ["How much energy can I save by switching to LED?", "Typically around half the lighting load versus the legacy fittings replaced — use the calculator on the Go Green page with your own tariff."],
      ["What warranty do the lights carry?", "Three tiers: Standard 1 year, Plus 2 years and Pro 3 years, shown on every product. Claims can be sent on WhatsApp from the Warranty page."],
      ["How do I buy or get a price?", "Add products to the quote list and send it on WhatsApp to Malik M. Riaz (0321-4068093), or call Malik M. Shehbaz (0321-4887973) for dealer rates. Prices are ex-godown Lahore."],
      ["Do you sell fan rods?", "Yes — fan rods from 15 inch to 120 inch plus fan hooks, with the full price list on the home page. All sizes are available on demand."],
      ["Do you offer custom or OEM lighting?", "Yes — see the OEM Partnership page for private-label and custom programmes."]])
    + '</div></section>';
}

/* ================= SHOP (products / category / application / warranty) ================= */
function shopShell(title, sub, crumb) {
  return '<div class="wrap"><div class="shop"><aside class="filters" id="filtersPanel" aria-label="Filters">'
    + '<h3>⌽ Filters <button type="button" id="resetFilters">Reset all</button></h3>'
    + '<div class="fgroup"><h4>Application</h4>'
    + APPS.map(function (a) {
      var n = PRODUCTS.filter(function (p) { return a[4].indexOf(p.cat) > -1; }).length;
      return '<label class="fcheck"><input type="checkbox" data-fapp="' + a[0] + '"> ' + a[1] + '<span class="n">' + n + '</span></label>';
    }).join("")
    + '</div><div class="fgroup"><h4>Nominal Wattage</h4>'
    + '<input class="frange" type="range" id="wattRange" min="0" max="1000" value="1000" aria-label="Maximum wattage">'
    + '<div class="fvals"><span>0 <small>W</small></span><span id="wattVal">1,000 <small>W</small></span></div></div>'
    + '<div class="fgroup"><h4>Warranty</h4>'
    + TIERS.map(function (t) {
      var n = PRODUCTS.filter(function (p) { return p.warranty === t.y; }).length;
      return '<label class="fcheck"><input type="checkbox" data-fwarr="' + t.y + '"> ' + t.y + ' years — ' + t.name + '<span class="n">' + n + '</span></label>';
    }).join("")
    + '</div></aside><div class="shop-head">'
    + (crumb ? '<p class="crumb">' + crumb + '</p>' : '')
    + '<p class="eyebrow2">Browse the catalog</p><h1>' + title + '</h1><p class="lead">' + sub + '</p>'
    + '<div class="shop-tools"><button class="filters-toggle" type="button" id="filtersToggle" aria-expanded="false">⌽ Filters</button><label class="searchbox">⌕ <input id="shopSearch" type="search" placeholder="Search name, wattage, lumens, IP65, SKU…" value="' + esc(state.search) + '"></label>'
    + '<select id="shopSort" aria-label="Sort products"><option value="featured">Sort: Featured</option>'
    + '<option value="price-low">Price: low to high</option><option value="price-high">Price: high to low</option>'
    + '<option value="watt-high">Watt: high to low</option><option value="watt-low">Watt: low to high</option>'
    + '<option value="name">Name: A to Z</option></select></div>'
    + '<div class="active-filters" id="activeFilters"></div>'
    + '<p class="count-line" id="shopCount"></p><div class="prod-grid" id="shopGrid"></div>'
    + '<nav class="pagination" id="shopPager" aria-label="Product pages"></nav>'
    + '<div class="empty" id="shopEmpty" style="display:none">No product matches those filters. Reset the filters or try a different search.</div>'
    + '</div></div></div>';
}
function initShop(baseList) {
  var grid = el("shopGrid"); if (!grid) return;
  var ft = el("filtersToggle"), fp = el("filtersPanel");
  if (ft && fp) ft.addEventListener("click", function () {
    var open = fp.classList.toggle("open"); ft.setAttribute("aria-expanded", open);
  });
  var page = 1, PER_PAGE = 15;
  function render(resetPage) {
    if (resetPage) page = 1;
    var apps = [].slice.call(document.querySelectorAll("[data-fapp]:checked")).map(function (i) { return i.getAttribute("data-fapp"); });
    var warr = [].slice.call(document.querySelectorAll("[data-fwarr]:checked")).map(function (i) { return +i.getAttribute("data-fwarr"); });
    var maxW = +el("wattRange").value, q = el("shopSearch").value.trim().toLowerCase(), sort = el("shopSort").value;
    el("wattVal").innerHTML = maxW.toLocaleString() + " <small>W</small>";
    var list = baseList.filter(function (p) {
      if (apps.length && !apps.some(function (aid) {
        var a = APPS.filter(function (x) { return x[0] === aid; })[0]; return a && a[4].indexOf(p.cat) > -1;
      })) return false;
      if (warr.length && warr.indexOf(p.warranty) === -1) return false;
      if (Math.min.apply(null, p.watts) > maxW) return false;
      if (q) {
        var hay = (p.name + " " + catById(p.cat)[1] + " " + groupName(catById(p.cat)[2]) + " "
          + p.watts.join(" ") + "w " + p.lumens + " " + p.ip + " " + p.warranty + " year warranty " + p.extra + " " + p.sku).toLowerCase();
        if (!q.split(/\s+/).every(function (w) { return hay.indexOf(w) > -1; })) return false;
      }
      return true;
    });
    if (sort === "price-low") list.sort(function (a, b) { return a.price - b.price; });
    if (sort === "price-high") list.sort(function (a, b) { return b.price - a.price; });
    if (sort === "watt-high") list.sort(function (a, b) { return b.watt - a.watt; });
    if (sort === "watt-low") list.sort(function (a, b) { return a.watt - b.watt; });
    if (sort === "name") list.sort(function (a, b) { return a.name.localeCompare(b.name); });
    var chips = [];
    if (q) chips.push("Search: " + q);
    apps.forEach(function (aid) { var a = APPS.filter(function (x) { return x[0] === aid; })[0]; if (a) chips.push(a[1]); });
    warr.forEach(function (y) { chips.push(y + "-yr warranty"); });
    if (maxW < 1000) chips.push("Up to " + maxW + "W");
    var af = el("activeFilters");
    if (af) af.innerHTML = chips.length ? chips.map(function (c) {
      return '<span class="filter-chip">' + esc(c) + '</span>';
    }).join("")
      + '<button type="button" class="filter-clear" id="filterClear">Clear all ×</button>' : "";
    var fc = el("filterClear");
    if (fc) fc.addEventListener("click", function () { el("resetFilters").click(); });
    var pages = Math.max(1, Math.ceil(list.length / PER_PAGE));
    if (page > pages) page = pages;
    var start = (page - 1) * PER_PAGE, pageItems = list.slice(start, start + PER_PAGE);
    el("shopCount").innerHTML = list.length
      ? "Showing <b>" + (start + 1) + "–" + (start + pageItems.length) + "</b> of <b>" + list.length + "</b> products"
      : "<b>0</b> products";
    grid.innerHTML = pageItems.map(prodCard).join("");
    el("shopEmpty").style.display = list.length ? "none" : "block";
    var pager = el("shopPager");
    if (pager) {
      if (pages < 2) { pager.innerHTML = ""; }
      else {
        var btns = '<button type="button" data-page="prev" ' + (page === 1 ? "disabled" : "") + '>← Previous</button>';
        for (var i = 1; i <= pages; i++)btns += '<button type="button" data-page="' + i + '" '
          + (i === page ? 'class="active" aria-current="page"' : "") + '>' + i + '</button>';
        btns += '<button type="button" data-page="next" ' + (page === pages ? "disabled" : "") + '>Next →</button>';
        pager.innerHTML = btns;
        pager.querySelectorAll("[data-page]").forEach(function (b) {
          b.addEventListener("click", function () {
            var v = b.getAttribute("data-page");
            page = v === "prev" ? page - 1 : v === "next" ? page + 1 : +v;
            render();
            var top = el("shopCount"); if (top) top.scrollIntoView({ behavior: "smooth", block: "start" });
          });
        });
      }
    }
  }
  ["shopSearch", "shopSort", "wattRange"].forEach(function (id) {
    el(id).addEventListener("input", function () { render(true); }); el(id).addEventListener("change", function () { render(true); });
  });
  document.querySelectorAll("[data-fapp],[data-fwarr]").forEach(function (i) { i.addEventListener("change", function () { render(true); }); });
  el("resetFilters").addEventListener("click", function () {
    document.querySelectorAll("[data-fapp],[data-fwarr]").forEach(function (i) { i.checked = false; });
    el("wattRange").value = 1000; el("shopSearch").value = ""; state.search = ""; render(true);
  });
  render();
}
function pageProducts() {
  return shopShell("Shop by Category",
    "Start with the kind of luminaire you need. Open a category for its full page, or <a href=\"#/applications\">shop by application</a> instead. Refine by wattage and warranty with the filters.",
    "")
    + '<section style="padding-top:0"><div class="wrap"><p class="eyebrow2">Categories</p><h2 class="sec">All categories</h2>'
    + '<div class="cat-tiles">' + catTilesHTML("category") + '</div>'
    + '<div class="chips" style="margin-top:36px">' + CATS.map(function (c) {
      return '<a href="#/products/' + c[0] + '" style="text-decoration:none"><span>' + c[1] + ' (' + prodsInCat(c[0]).length + ')</span></a>';
    }).join("") + '</div>'
    + '</div></section>';
}
function pageCategory(id) {
  var c = catById(id); if (!c) return pageProducts();
  return shopShell(c[1], c[4], 'Showing <b style="color:var(--amber)">' + c[1] + '</b> · ' + groupName(c[2]))
    + '<section style="padding-top:0"><div class="wrap"><p class="eyebrow2">About this range</p>'
    + '<h2 class="sec">' + c[1] + ' for homes, offices and industry</h2><p class="lead">' + c[4]
    + ' Every item shows wattage, lumens, IP rating, warranty and a sample guide price — add what you need to the quote list.</p>'
    + '<h2 class="sec" style="margin-top:64px;font-size:clamp(1.8rem,3.4vw,2.7rem)">' + c[1] + ' FAQs</h2>'
    + faqHTML([
      ["How do I choose the right wattage?", "Match lumens to the space, not just watts: brighter rooms and higher ceilings need more lumens. Each product lists its lumen output and wattage options."],
      ["What colour temperatures are available?", "Most of the range comes in 3000K warm, 4000K neutral and 6500K daylight. Tell us your preference in the quote notes."],
      ["What warranty applies?", "Standard 1 year, Plus 2 years or Pro 3 years depending on the series — shown on every product card."],
      ["How do I get a price for bulk quantities?", "Guide prices are shown up front. Add items and quantities to the quote list and send the request for confirmed bulk pricing."]])
    + '</div></section>';
}
function pageApplications() {
  return '<div class="page-hero"><img class="bgimg" src="' + IMG.hero + '" alt=""><div class="wrap">'
    + '<p class="eyebrow2">Browse the catalog</p><h1>LED Lighting by Application</h1>'
    + '<p class="lead">Choose the place you need to light and see the MR Traders products suited to it.</p></div></div>'
    + '<section><div class="wrap"><div class="grid4">'
    + APPS.map(function (a) {
      var n = PRODUCTS.filter(function (p) { return a[4].indexOf(p.cat) > -1; }).length;
      return '<a class="fcard" href="#/applications/' + a[0] + '"><div class="ph"><img src="' + a[3] + '" alt="' + a[1] + ' lighting" loading="lazy">'
        + '<span class="pill">' + n + ' products</span></div><div class="body"><h3>' + a[1] + '</h3><p>' + a[2] + '</p>'
        + '<div class="foot"><span>Application</span><b>View →</b></div></div></a>';
    }).join("")
    + '</div></div></section>';
}
function pageApplication(id) {
  var a = APPS.filter(function (x) { return x[0] === id; })[0];
  if (!a) return pageApplications();
  return shopShell(a[1] + " Lighting",
    "Products suited to " + a[1].toLowerCase() + " — " + a[2] + ". Filter further by wattage and warranty.",
    '<a href="#/applications">Applications</a> · <b style="color:var(--amber)">' + a[1] + '</b>');
}
function pageWarranty(y) {
  var t = TIERS.filter(function (x) { return x.y === +y; })[0] || TIERS[1];
  return shopShell(t.y + "-Year Warranty — " + t.name,
    t.tag + " tier. " + t.desc + " Warranty terms are confirmed in writing on your quote.",
    '<b style="color:var(--amber)">' + t.tag + '</b> · ' + t.name)
    + '<section style="padding-top:0"><div class="wrap"><div class="grid3">'
    + TIERS.map(function (x) {
      return '<a class="num-card" href="#/warranty/' + x.y + '" style="text-decoration:none;display:block">'
        + '<span class="no">' + x.y + ' yrs</span><h3>' + x.name + '</h3><p>' + x.tag + ' — ' + x.desc + '</p></a>';
    }).join("")
    + '</div></div></section>'
    + '<section style="padding-top:0"><div class="wrap"><p class="eyebrow2">Warranty claim</p>'
    + '<h2 class="sec">Something stopped working?</h2>'
    + '<p class="lead" style="margin-bottom:36px">Tell us the product and the problem — we will reply with the next step under your warranty tier.</p>'
    + '<div class="panel" style="max-width:720px"><div class="form-grid">'
    + '<div><label for="claimName">Name *</label><input id="claimName" autocomplete="name" placeholder="Your name"></div>'
    + '<div><label for="claimPhone">Phone / WhatsApp *</label><input id="claimPhone" autocomplete="tel" inputmode="tel" placeholder="03xx-xxxxxxx"></div>'
    + '<div class="full"><label for="claimProduct">Product *</label><input id="claimProduct" placeholder="e.g. High-Bay Light 150W, bought March 2026"></div>'
    + '<div class="full"><label for="claimIssue">What happened?</label><textarea id="claimIssue" rows="3" placeholder="Stopped working, flickering, dimmer than before…"></textarea></div>'
    + '</div><div class="form-actions"><button class="btn btn-wa" type="button" id="claimBtn">Send claim on WhatsApp</button></div>'
    + '<div class="status" id="claimStatus" aria-live="polite"></div></div></div></section>';
}

/* ================= PRODUCT DETAIL ================= */
function pageProduct(id) {
  var p = byId(id); if (!p) return pageProducts();
  state.recent = [id].concat(state.recent.filter(function (x) { return x !== id; })).slice(0, 6);
  try { localStorage.setItem("mrtraders_recent", JSON.stringify(state.recent)); } catch (e) { }
  var c = catById(p.cat);
  var related = PRODUCTS.filter(function (x) { return x.cat === p.cat && x.id !== p.id; })
    .concat(PRODUCTS.filter(function (x) { return catById(x.cat)[2] === c[2] && x.cat !== p.cat; }))
    .slice(0, 3);
  var stageId = { "flood-100": "flood-100", "bulb-18": "bulb-18", "panel-36": "panel-36" }[p.id]
    || ({
      "led-bulbs": "bulb-18", "ceiling-lights": "panel-36", "panel-lights": "panel-36", "slim-panel-lights": "panel-36",
      "surface-mount-lights": "down", "down-lights": "down", "spot-lights": "spot", "track-lights": "spot",
      "tube-lights": "tube", "batten-lights": "tube", "tri-proof-lights": "tube", "strip-lights": "strip",
      "highbay-lights": "highbay-150", "canopy-lights": "highbay-150", "street-lights": "street",
      "high-mast-lights": "street", "tunnel-lights": "tube", "stadium-lights": "flood-100",
      "security-lights": "flood-100", "projection-lights": "spot", "module-lights": "panel-36",
      "search-lights": "spot", "padel-court-lights": "flood-100", "flood-lights": "flood-100"
    }[p.cat] || "flood-100");
  return '<section style="padding:56px 0 84px"><div class="wrap">'
    + '<p class="crumb"><a href="#/products">Products</a> · <a href="#/products/' + c[0] + '">' + c[1] + '</a> · <b style="color:var(--amber)">' + esc(p.name) + '</b></p>'
    + '<div class="pd"><div><div class="ph"><img src="' + p.img + '" alt="' + esc(p.name) + '"></div>'
    + '<div class="stage"><div class="stage-top"><span>● View in 3D</span><span>Drag to rotate</span></div>'
    + '<div class="stage-canvas" id="stageCanvas"><img class="stage-fallback" id="stageFallback" src="' + IMG.hero + '" alt="Warehouse lit by LED high-bay lights"></div>'
    + '<div class="stage-tabs" role="group" aria-label="Choose a product to view in 3D">'
    + [[stageId, esc(p.name)], ["flood-100", "MR Flood Light"], ["bulb-18", "MR LED Bulb"], ["panel-36", "Signature SMD"]]
      .filter(function (m, i, a) { return a.findIndex(function (x) { return x[0] === m[0]; }) === i; }).map(function (m) {
        return '<button class="stage-tab" type="button" data-model="' + m[0] + '" aria-pressed="' + (m[0] === stageId) + '">' + m[1] + '</button>';
      }).join("")
    + '</div></div></div>'
    + '<div><p class="eyebrow2">' + groupName(c[2]) + ' · ' + c[1] + '</p>'
    + '<h1 style="font-size:clamp(2.2rem,4.4vw,3.6rem);line-height:1.05;margin:0 0 14px">' + esc(p.name) + '</h1>'
    + '<p class="lead">' + c[4] + '</p><p style="color:var(--muted);font-weight:600">' + esc(p.extra) + ' · SKU ' + p.sku + '</p>'
    + '<table class="spec-table">'
    + '<tr><td>Power options</td><td>' + p.watts.map(function (w) { return w + "W"; }).join(" · ") + '</td></tr>'
    + '<tr><td>Brightness</td><td>' + p.lumens + '</td></tr>'
    + '<tr><td>Colour temperature</td><td>3000K / 4000K / 6500K</td></tr>'
    + '<tr><td>Ingress protection</td><td>' + p.ip + '</td></tr>'
    + '<tr><td>Warranty</td><td>' + p.warranty + ' year' + (p.warranty > 1 ? "s" : "") + ' (' + TIERS[p.warranty - 1].name + ')</td></tr>'
    + '<tr><td>Category</td><td>' + c[1] + '</td></tr></table>'
    + '<div class="price-row" style="display:flex;align-items:baseline;gap:10px"><span class="price" style="font-size:2rem">' + fmt(p.price) + '</span><span class="price-note">guide price</span></div>'
    + '<p class="watt-label">Choose wattage</p>' + wattPills(p, "watt-pills-lg")
    + '<div style="display:flex;gap:12px;flex-wrap:wrap;margin-top:22px">'
    + '<button class="btn btn-amber" type="button" data-add="' + p.id + '" data-watt="' + p.watt + '">Add to quote</button>'
    + '<a class="btn btn-outline" href="#/contact">Get a quote →</a>'
    + '<button class="btn btn-outline" type="button" data-compare="' + p.id + '" aria-pressed="'
    + (state.compare.indexOf(p.id) > -1) + '">' + (state.compare.indexOf(p.id) > -1 ? "✓ Comparing" : "Compare") + '</button>'
    + '<a class="btn btn-wa" target="_blank" rel="noopener" href="https://api.whatsapp.com/send?text='
    + encodeURIComponent(p.name + " " + p.watts.join("/") + "W · " + p.lumens + " · " + fmt(p.price) + " — MR Traders") + '">Share on WhatsApp</a></div>'
    + '<ul class="checks"><li>Specs and guide price shown up front</li>'
    + '<li>Bulk pricing confirmed in the quote reply</li><li>Warranty terms stated on your quote</li></ul>'
    + '</div></div>'
    + '<h2 class="sec" style="margin-top:84px">Related products</h2>'
    + '<div class="grid3">' + related.map(prodCard).join("") + '</div>'
    + '</div></section>';
}

/* ================= COMPANY PAGES ================= */
function pageAbout() {
  return '<div class="page-hero center"><img class="bgimg" src="' + IMG.hero + '" alt=""><div class="wrap">'
    + '<p class="crumb" style="text-align:center"><span style="border:1px solid rgba(30,136,199,.5);color:var(--amber);border-radius:6px;padding:5px 12px">ABOUT // MR TRADERS</span>'
    + ' &nbsp; LED LIGHTING · SHOWCASE + QUOTE · PAKISTAN</p>'
    + '<h1>Industrial LED Lighting, Specified Properly.</h1>'
    + '<p class="lead" style="margin-inline:auto">MR Traders supplies LED lighting for homes, offices, factories and streets across Pakistan — '
    + 'with clear specs, open guide prices and bulk quotes without the runaround.</p>'
    + '<div style="max-width:560px;margin:44px auto 0;text-align:left">'
    + [["Focus", "LED lighting — indoor, industrial, outdoor"], ["Catalog", PRODUCTS.length + " products · " + CATS.length + " categories"],
    ["Applications", APPS.length + " environments, home to stadium"], ["Status", "Sample demo · real details to be added"]]
      .map(function (r) {
        return '<div style="display:grid;grid-template-columns:150px 1fr;gap:20px;padding:15px 0;border-bottom:1px solid var(--line)">'
          + '<span style="font-size:.72rem;font-weight:800;letter-spacing:.16em;text-transform:uppercase;color:var(--muted)">' + r[0] + '</span><b>' + r[1] + '</b></div>';
      }).join("")
    + '</div></div></div>'
    + '<section><div class="wrap"><div class="split" style="align-items:start"><div>'
    + '<div style="font-family:\'Sora\',sans-serif;font-weight:800;font-size:clamp(3rem,7vw,6.4rem);line-height:.95">MR<span style="color:var(--amber)">TRADERS</span></div>'
    + '<p style="letter-spacing:.3em;text-transform:uppercase;color:var(--muted);font-size:1.05rem;margin:14px 0 6px">Lighting every site</p>'
    + '<p style="color:var(--amber);font-weight:800">// Showcase + quote →</p></div>'
    + '<div><p class="eyebrow2">Who we are</p>'
    + '<p class="lead">MR Traders was set up with one conviction: buying LED lighting should start with <b style="color:var(--amber)">clear information</b>, '
    + 'not sales pressure. Wattage, lumens, IP rating, warranty and a guide price on every product — compare properly before you spend a rupee.</p>'
    + '<p class="lead" style="margin-top:18px">From a single shop to a full warehouse project, the same catalog serves homes, offices, '
    + 'factories and streets — sized to the site, quoted in the open.</p></div></div>'
    + '<div class="grid4" style="margin-top:64px">'
    + [["Catalog", PRODUCTS.length + "+", "Products with full specs"], ["Categories", CATS.length, "Indoor to stadium lighting"],
    ["Warranty", "3 yrs", "Pro Series industrial cover"], ["Pricing", "Rs", "Guide price on every product"]]
      .map(function (s) {
        return '<div class="num-card"><p class="eyebrow2" style="margin-bottom:10px">' + s[0] + '</p>'
          + '<div class="big-num" style="font-size:2.6rem;font-weight:800;color:var(--amber)">' + s[1] + '</div><p style="margin-top:10px">' + s[2] + '</p></div>';
      }).join("")
    + '</div></div></section>'
    + '<section style="padding-top:0"><div class="wrap"><p class="eyebrow2">The proposition</p>'
    + '<h2 class="sec">Why buy from MR Traders?</h2>'
    + '<p class="lead" style="margin-bottom:44px">Clear information first, pressure never. That is the whole idea — and it shapes every page of this site.</p>'
    + '<div class="grid3">'
    + [["Specs before sales talk", "Wattage, lumens, IP rating and warranty shown on every product — compare properly before you buy."],
    ["Indicative prices, openly", "Every item carries a guide price so a home buyer and a factory buyer both know the range before requesting a quote."],
    ["Bulk quotes in minutes", "Add products, set quantities, and send one clean quote request — for a single shop or a full warehouse."]]
      .map(function (x, i) { return '<div class="num-card"><span class="no">0' + (i + 1) + '</span><h3>' + x[0] + '</h3><p>' + x[1] + '</p></div>'; }).join("")
    + '</div></div></section>'
    + '<section style="padding-top:0"><div class="wrap"><div class="split"><div>'
    + '<p class="eyebrow2">How we work</p><h2 class="sec">Specified for Pakistani sites.</h2>'
    + '<p class="lead">Voltage swings, dust, heat and monsoon rain — fixtures are chosen and sealed for the conditions they will actually run in, '
    + 'with surge protection where the grid demands it.</p>'
    + '<ul class="checks"><li>IP65/IP66 sealed outdoor and industrial lines</li><li>Surge-protected street and flood options</li>'
    + '<li>Colour temperature matched across a site</li><li>Warranty tier stated on every quote</li></ul></div>'
    + '<div class="ph"><img src="' + IMG.street + '" alt="LED street lights at night"></div></div></div></section>'
    + '<section style="padding-top:0"><div class="wrap"><p class="eyebrow2">Technology</p>'
    + '<h2 class="sec">Insist on LED lighting done properly.</h2>'
    + '<div class="grid2" style="margin-top:40px">'
    + [["Efficacy that pays back", "Up to 140 lm/W in the industrial range means more light per unit of electricity — the saving shows up on the bill every month."],
    ["Sealed for the environment", "IP ratings matched to the site: IP20 indoors, IP65/IP66 where rain, dust and wash-downs are part of the job."],
    ["Drivers built to last", "The driver decides a fixture's real life. Warranty tiers make that quality visible before you buy."],
    ["Sized, not guessed", "Lux targets, ceiling height and spacing decide the fitting count — tell us the site and we will size it."]]
      .map(function (x) { return '<div class="num-card"><h3>' + x[0] + '</h3><p>' + x[1] + '</p></div>'; }).join("")
    + '</div></div></section>'
    + ctaHTML("Let our team assess your facility.", "Share a few details and we will return with a tailored LED specification, indicative savings and a quote.");
}
function pageClients() {
  return '<div class="page-hero"><img class="bgimg" src="' + IMG.hero + '" alt=""><div class="wrap">'
    + '<p class="eyebrow2">Our clients</p><h1>Facilities that light with MR Traders.</h1>'
    + '<p class="lead">From warehouses and factories to offices, retail and public streets — here is the kind of proof we publish. '
    + 'Real client names, logos and numbers will replace these sample entries once confirmed.</p>'
    + '<div class="meta-row"><span>' + PROJECTS.length + ' sample case studies</span><span>12 sectors served</span><span>' + APPS.length + ' application areas</span></div>'
    + '</div></div>'
    + '<section><div class="wrap"><p class="eyebrow2">Proof, with numbers</p><h2 class="sec">Recent installs</h2>'
    + '<div class="grid3" style="margin-top:40px">' + PROJECTS.slice(0, 3).map(projectCard).join("") + '</div>'
    + '<p style="margin:40px 0 0"><a class="btn btn-outline" href="#/projects">View all projects →</a></p></div></section>'
    + '<section class="clients-band center" style="padding:84px 0"><div class="wrap"><p class="eyebrow2">Sectors</p>'
    + '<h2 class="sec">The sectors that rely on good light.</h2>'
    + '<p class="lead">Client logos will appear here. Until then, these are the sectors the catalog is built for.</p>'
    + '<div class="sector-grid">' + ["Manufacturing", "Warehousing", "Retail & Malls", "Offices", "Hospitality", "Healthcare",
      "Textiles", "Food Processing", "Fuel Stations", "Streets & Roads", "Sports & Courts", "Homes"]
      .map(function (s) { return '<div class="sector">' + s + '</div>'; }).join("") + '</div></div></section>'
    + ctaHTML("Join the list.", "Tell us about your site and we will specify the lighting, the savings and the quote.");
}
function pageOEM() {
  return '<div class="page-hero"><img class="bgimg" src="' + IMG.flood + '" alt=""><div class="wrap">'
    + '<p class="eyebrow2">Private label · OEM / ODM</p><h1>OEM &amp; Private Label LED Lighting.</h1>'
    + '<p class="lead">Put your name on proven luminaires. A complete white-label programme: custom modules, finished fixtures, '
    + 'your logo, your packaging — specified and documented properly.</p>'
    + '<div class="meta-row"><span>Custom modules</span><span>Your branding &amp; packaging</span><span>Flexible quantities</span><span>Regional delivery</span></div>'
    + '</div></div>'
    + '<section><div class="wrap"><div class="stats-strip" style="padding-top:0">'
    + '<div class="stat"><b>' + CATS.length + '</b><span>Categories to private-label</span></div>'
    + '<div class="stat"><b>140<em>lm/W</em></b><span>Peak fixture efficacy</span></div>'
    + '<div class="stat"><b>3<em>yr</em></b><span>Warranty available</span></div>'
    + '<div class="stat"><b>IP66</b><span>Sealed outdoor lines</span></div></div>'
    + '<p class="eyebrow2">White label · OEM / ODM</p><h2 class="sec">Your brand on proven luminaires.</h2>'
    + '<p class="lead" style="margin-bottom:52px">Want to launch your own LED line without building a factory? Start from a range that already works, '
    + 'put your name on it, and ship your own branded fixtures fast.</p>'
    + '<p class="eyebrow2">What we offer</p><h2 class="sec" style="font-size:clamp(1.9rem,3.6vw,3rem)">A complete turnkey OEM programme.</h2>'
    + '<p class="lead" style="margin-bottom:40px">From first sketch to a palletised, packaged product at your dock.</p>'
    + '<div class="grid3">'
    + [["Custom design & engineering", "Form factor, lumens, beam angle, CRI and colour temperature — engineered around your specification."],
    ["Your logo, your packaging", "Private-label fixtures with your branding, colours and box artwork. You sell under your own name."],
    ["Documentation handled", "Spec sheets, test data and compliance paperwork prepared for your market."],
    ["Quality control", "Every batch checked and inspected before dispatch — same line, same testing, same reliability."],
    ["Flexible minimum quantities", "Starter runs that make sense for a growing brand, scaling to full production volumes."],
    ["Regional delivery", "Export-ready logistics and documentation across Pakistan and the region."]]
      .map(function (x, i) { return '<div class="num-card"><span class="no">0' + (i + 1) + '</span><h3>' + x[0] + '</h3><p>' + x[1] + '</p></div>'; }).join("")
    + '</div></div></section>'
    + '<section style="padding-top:0"><div class="wrap"><p class="eyebrow2">Custom OEM lighting</p>'
    + '<h2 class="sec">Engineered to fit your product.</h2><div class="row-list" style="margin-top:36px">'
    + [["Custom LED modules & PCBs", "Layouts optimised for thermal management, colour accuracy and efficiency."],
    ["Profiles & housings", "Extruded or die-cast aluminium and moulded components for sealed, IP-rated enclosures."],
    ["Prototyping & tooling", "Rapid development, pilot runs and tooling preparation for volume scale-up."]]
      .map(function (x, i) { return '<div class="row-item"><span class="no">0' + (i + 1) + '</span><h3>' + x[0] + '</h3><p>' + x[1] + '</p></div>'; }).join("")
    + '</div></div></section>'
    + '<section style="padding-top:0"><div class="wrap"><p class="eyebrow2">Our process</p>'
    + '<h2 class="sec">From idea to delivery, in five steps.</h2><div class="steps" style="margin-top:40px">'
    + [["Discovery call", "Your project, volumes, market and timeline."],
    ["Specs & samples", "Detailed specs, pricing and physical samples to validate."],
    ["Documentation", "Compliance and test paperwork for your market."],
    ["Production", "Manufacturing with quality control at every stage."],
    ["Delivery & support", "Shipment to your warehouse, support as you scale."]]
      .map(function (x, i) { return '<div class="step"><b class="num">' + (i + 1) + '</b><h3>' + x[0] + '</h3><p>' + x[1] + '</p></div>'; }).join("")
    + '</div>'
    + '<p class="eyebrow2" style="margin-top:72px">Who we serve</p><h2 class="sec">Built for brands and distributors.</h2>'
    + '<div class="chips" style="margin-top:30px">' + ["Lighting brands", "Distributors & wholesalers", "Design firms & architects",
      "Electrical contractors", "Retail & hardware chains", "Specifiers & integrators", "Government & institutions"]
      .map(function (s) { return '<span>' + s + '</span>'; }).join("") + '</div>'
    + '</div></section>'
    + ctaHTML("Let's build your OEM programme.", "Tell us about your brand and project — we will come back with a clear, no-obligation proposal.");
}
function pageCertifications() {
  var bodies = [["ISO", "International", "Quality-management systems that govern how products are made and documented."],
  ["IEC", "International", "Safety and performance standards for electrical equipment and luminaires."],
  ["ANSI", "United States", "Specifications for electrical characteristics, bases and colour."],
  ["ENEC", "Europe", "The pan-European safety mark for luminaires and lighting components."]];
  var tests = [["EMC", "Interference", "Electromagnetic compatibility — verified not to emit or be disrupted by interference."],
  ["IES LM-79", "Photometric", "Laboratory measurement of total lumens, efficacy, power and colour."],
  ["IES LM-82", "Photometric", "Light-engine flux and efficacy across the operating-temperature range."],
  ["IP66", "Ingress", "Dust-tight and sealed against powerful water jets from any direction."],
  ["IK08", "Impact", "Housings withstand a 5-joule mechanical impact without loss of function."],
  ["ISTMT", "Thermal", "In-situ temperature measurement inside the running fixture."],
  ["IES TM-21", "Lifetime", "Projects long-term lumen maintenance and rated life from test data."]];
  return '<div class="page-hero"><div class="wrap"><p class="eyebrow2">Compliance &amp; quality</p>'
    + '<h1>Certifications &amp; Standards</h1>'
    + '<p class="lead">Every luminaire should be engineered, tested and documented against international standards. '
    + 'This page lists the frameworks MR Traders specifies to — certificates for specific lines are confirmed on your quote.</p></div></div>'
    + '<section><div class="wrap"><p class="eyebrow2">Accreditations</p><h2 class="sec">Standards bodies we build to.</h2>'
    + '<p class="lead" style="margin-bottom:40px">The organisations whose systems and marks govern how lighting is made and certified.</p>'
    + '<div class="grid4">' + bodies.map(function (b) {
      return '<div class="num-card"><span class="no">' + b[1] + '</span><h3 style="font-size:1.7rem">' + b[0] + '</h3><p>' + b[2] + '</p></div>';
    }).join("") + '</div>'
    + '<p class="eyebrow2" style="margin-top:80px">Test standards &amp; ratings</p><h2 class="sec">Proven, rating by rating.</h2>'
    + '<p class="lead" style="margin-bottom:40px">Photometrics, thermal behaviour, ingress and impact protection, and projected life.</p>'
    + '<div class="grid4">' + tests.map(function (t) {
      return '<div class="num-card"><span class="no">' + t[1] + '</span><h3>' + t[0] + '</h3><p>' + t[2] + '</p></div>';
    }).join("") + '</div>'
    + '</div></section>'
    + ctaHTML("Need the certificates on file?", "Request test reports and declarations for any product line with your quote.");
}
function pageCareers() {
  return '<div class="page-hero"><img class="bgimg" src="' + IMG.panel + '" alt=""><div class="wrap">'
    + '<p class="eyebrow2">Careers at MR Traders</p><h1>Build the light Pakistan works under.</h1>'
    + '<p class="lead">An engineering-led LED team shipping real product every day. If you like solving hard problems '
    + 'and seeing them run on a factory floor, come build with us.</p></div></div>'
    + '<section><div class="wrap"><div class="grid4">'
    + [["Real products", "Work on luminaires that light real factories, streets and stadiums."],
    ["Made for Pakistan", "Specify and supply locally, with export-grade standards."],
    ["Room to grow", "Small, senior teams where ownership is real and progress is visible."],
    ["Learn the trade", "Sit beside people who know lighting inside out."]]
      .map(function (x) { return '<div class="num-card"><h3>' + x[0] + '</h3><p>' + x[1] + '</p></div>'; }).join("")
    + '</div>'
    + '<p class="eyebrow2" style="margin-top:80px">Open roles</p><h2 class="sec">Current openings.</h2>'
    + '<p class="lead" style="margin-bottom:36px">Sample listings — open a role to read the description, then apply via the contact page.</p>'
    + '<div class="faq" style="max-width:none">' + ROLES.map(function (r) {
      return '<details><summary>' + r.title + ' <span style="color:var(--amber);font-size:.8rem">· ' + r.dept + '</span></summary>'
        + '<p>' + r.desc + '</p><p><b style="color:#fff">What you\'ll do</b></p><ul>'
        + r.do.map(function (d) { return '<li>✓ ' + d + '</li>'; }).join("") + '</ul>'
        + '<p><b style="color:#fff">What you bring</b></p><ul>'
        + r.bring.map(function (d) { return '<li>✓ ' + d + '</li>'; }).join("") + '</ul>'
        + '<p><a class="btn btn-amber" href="#/contact">Apply now →</a></p></details>';
    }).join("") + '</div>'
    + '</div></section>'
    + ctaHTML("Don't see your role?", "Introduce yourself anyway — strong marketers, engineers, production and sales people are always welcome.");
}
function pageGoGreen() {
  return '<div class="page-hero center"><div class="wrap"><p class="eyebrow2">Go Green, Go Smart</p>'
    + '<h1>Better light, lighter footprint.</h1>'
    + '<p class="lead" style="margin-inline:auto">Efficient, long-life fixtures with smart specification — every watt does more, '
    + 'every install runs cleaner. Go Green cuts the energy and the waste. Go Smart makes the light think.</p>'
    + '<div class="meta-row" style="justify-content:center"><span>~50% average energy cut</span><span>IP66 outdoor lines</span>'
    + '<span>140 lm/W peak efficacy</span><span>3-yr Pro warranty</span></div></div></div>'
    + '<section><div class="wrap"><h2 class="sec">A greener grid starts with smarter light.</h2>'
    + '<p class="lead" style="margin-bottom:48px">Lighting is one of the easiest wins in any building\'s energy bill — and one of the most overlooked. '
    + 'Replace legacy fixtures with efficient LED, then specify controls and surge protection so you save on day one and keep saving.</p>'
    + '<div class="grid2">'
    + '<div class="panel"><p class="eyebrow2">Go Green</p><h3 style="font-size:1.5rem">Cut energy and waste.</h3>'
    + '<ul class="checks"><li>Up to ~50% lower energy versus fluorescent and metal-halide systems</li>'
    + '<li>Repairable design — replaceable drivers, modular housings</li>'
    + '<li>Long-life fixtures that stay out of landfill</li></ul></div>'
    + '<div class="panel"><p class="eyebrow2">Go Smart</p><h3 style="font-size:1.5rem">Make the light think.</h3>'
    + '<ul class="checks"><li>Daylight and occupancy sensing for empty, sunlit spaces</li>'
    + '<li>Dimming, scheduling and connected controls</li>'
    + '<li>Surge protection specified for the local grid</li></ul></div>'
    + '</div></div></section>'
    + '<section style="padding-top:0"><div class="wrap"><p class="eyebrow2">Savings calculator</p>'
    + '<h2 class="sec">Count what switching saves you</h2>'
    + '<p class="lead" style="margin-bottom:44px">Enter your current lights and how long they run. The estimate updates instantly — '
    + 'use your own electricity rate for a realistic number.</p>'
    + '<div class="calc"><div class="calc-fields">'
    + '<div class="field"><label for="oldWatt">Current light (watts each)</label><input id="oldWatt" type="number" min="1" value="100"></div>'
    + '<div class="field"><label for="newWatt">LED replacement (watts each)</label><input id="newWatt" type="number" min="1" value="18"></div>'
    + '<div class="field"><label for="qtyLights">Number of lights</label><input id="qtyLights" type="number" min="1" value="20"></div>'
    + '<div class="field"><label for="hoursDay">Hours on per day</label><input id="hoursDay" type="number" min="0" max="24" value="10"></div>'
    + '<div class="field"><label for="rate">Electricity rate (PKR / unit)</label><input id="rate" type="number" min="0" value="60"></div>'
    + '<div class="field"><label for="preset">Quick preset</label><select id="preset"><option value="">Custom</option>'
    + '<option value="100,12">100W bulb → 12W LED bulb</option><option value="72,36">2×36W tube fitting → 36W panel</option>'
    + '<option value="400,150">400W metal halide → 150W high-bay</option><option value="250,120">250W sodium street → 120W LED street</option></select></div>'
    + '</div><div class="calc-result" aria-live="polite"><div class="big" id="saveYear">Rs 0</div><p>estimated saving per year</p>'
    + '<div class="save-bar" aria-hidden="true"><i id="saveBar"></i></div>'
    + '<div class="save-bar-label"><span>Power reduction</span><span id="savePct">0%</span></div>'
    + '<div class="calc-rows"><div><span>Saving per month</span><b id="saveMonth">Rs 0</b></div>'
    + '<div><span>Units saved / month</span><b id="saveUnits">0 kWh</b></div></div></div></div>'
    + '</div></section>'
    + '<section style="padding-top:0"><div class="wrap"><p class="eyebrow2">Room light calculator</p>'
    + '<h2 class="sec">How many lights does your space need?</h2>'
    + '<p class="lead" style="margin-bottom:44px">Enter the room size and how it is used. '
    + 'We estimate the brightness needed and how many of our lights cover it.</p>'
    + '<div class="calc"><div class="calc-fields">'
    + '<div class="field"><label for="roomL">Room length (ft)</label><input id="roomL" type="number" min="1" value="20"></div>'
    + '<div class="field"><label for="roomW">Room width (ft)</label><input id="roomW" type="number" min="1" value="15"></div>'
    + '<div class="field"><label for="roomUse">Space is used as</label><select id="roomUse">'
    + '<option value="150">Home / living (150 lux)</option><option value="300" selected>Office / shop (300 lux)</option>'
    + '<option value="500">Workshop / factory (500 lux)</option><option value="200">Warehouse (200 lux)</option></select></div>'
    + '<div class="field"><label for="roomProd">Light to use</label><select id="roomProd">'
    + PRODUCTS.slice(0, 14).map(function (p) { return '<option value="' + p.id + '">' + p.name + ' · ' + p.lumens + '</option>'; }).join("")
    + '</select></div></div>'
    + '<div class="calc-result" aria-live="polite"><div class="big" id="roomQty">–</div>'
    + '<p id="roomNote">lights estimated for this space</p>'
    + '<div class="calc-rows"><div><span>Area</span><b id="roomArea">–</b></div>'
    + '<div><span>Brightness needed</span><b id="roomLumens">–</b></div></div>'
    + '<p style="margin-top:20px"><button class="btn btn-amber" type="button" id="roomAdd">Add these to my quote</button></p>'
    + '</div></div></div></section>'
    + sustainHTML()
    + ctaHTML("Plan a greener, smarter install.", "Tell us about your site and we will model the savings, controls and payback.");
}

/* ================= RESOURCE PAGES ================= */
function pageProjects() {
  return '<div class="page-hero"><img class="bgimg" src="' + IMG.street + '" alt=""><div class="wrap">'
    + '<p class="eyebrow2">Projects</p><h1>LED Lighting Projects &amp; Case Studies</h1>'
    + '<p class="lead">' + PROJECTS.length + ' sample projects across factory, street, fuel-pump and office lighting — '
    + 'real installs will replace these placeholders with documented numbers.</p></div></div>'
    + '<section><div class="wrap"><div class="grid3">' + PROJECTS.map(projectCard).join("") + '</div>'
    + '<p class="eyebrow2" style="margin-top:84px">See the difference</p><h2 class="sec">Same hall. Different light.</h2>'
    + '<p class="lead" style="margin-bottom:36px">Drag the handle across the warehouse — dim, yellow conventional lighting on one side, clean LED light on the other.</p>'
    + '<div class="compare" id="compare"><img class="after" src="' + IMG.hero + '" alt="Warehouse under bright LED high-bay lighting">'
    + '<img class="before" src="' + IMG.hero + '" alt="" aria-hidden="true">'
    + '<span class="cmp-label l">Conventional</span><span class="cmp-label r">LED</span>'
    + '<div class="divider"></div><div class="handle" aria-hidden="true">⇔</div>'
    + '<input type="range" id="compareRange" min="0" max="100" value="55" aria-label="Reveal LED lighting comparison"></div>'
    + '<p style="color:var(--faint);font-size:.86rem;font-weight:600;margin-top:14px">Illustrative comparison using the same photo — actual results depend on fixture choice and layout.</p>'
    + '</div></section>';
}
function pageProject(id) {
  var pr = PROJECTS.filter(function (x) { return x.id === id; })[0];
  if (!pr) return pageProjects();
  return '<div class="page-hero"><img class="bgimg" src="' + pr.img + '" alt=""><div class="wrap">'
    + '<p class="crumb"><a href="#/projects">Projects</a> · ' + pr.kind + ' · <b style="color:var(--amber)">' + pr.sector + '</b></p>'
    + '<h1>' + esc(pr.title) + '</h1><p class="lead">' + esc(pr.desc) + '</p>'
    + '<div class="meta-row"><span>' + pr.save + '</span><span>' + pr.meta + '</span><span>Sample case study</span></div></div></div>'
    + '<section><div class="wrap"><div class="split" style="align-items:start">'
    + '<div class="ph" style="border-radius:16px;overflow:hidden"><img src="' + pr.img + '" alt="' + esc(pr.title) + '" style="width:100%;min-height:340px;object-fit:cover"></div>'
    + '<div><p class="eyebrow2">The install</p><h2 class="sec" style="font-size:clamp(1.9rem,3.6vw,3rem)">What changed on site</h2>'
    + '<p class="lead">' + esc(pr.body) + '</p>'
    + '<ul class="checks"><li>Fixtures specified by lux target, not guesswork</li>'
    + '<li>IP rating matched to the environment</li><li>Savings measured against the legacy load</li></ul>'
    + '<p style="margin:32px 0 0"><a class="btn btn-amber" href="#/contact">Start your project →</a></p></div></div>'
    + '<h2 class="sec" style="margin-top:84px">More projects</h2>'
    + '<div class="grid3">' + PROJECTS.filter(function (x) { return x.id !== pr.id; }).slice(0, 3).map(projectCard).join("") + '</div>'
    + '</div></section>';
}
function pageCatalogs() {
  return '<div class="page-hero"><div class="wrap"><p class="eyebrow2">Catalogs</p>'
    + '<h1>LED Lighting Catalogs &amp; Spec Sheets</h1>'
    + '<p class="lead">Download the sample catalog for each warranty range — product lines, wattages, lumens and IP ratings, '
    + 'ready for tender-style specification.</p></div></div>'
    + '<section><div class="wrap"><h2 class="sec">Warranty Ranges — Standard, Plus &amp; Pro Series Catalogs</h2>'
    + '<p class="lead" style="margin-bottom:44px">Three warranty tiers, three series. Every luminaire is graded for the environment it runs in.</p>'
    + '<div class="grid3">' + TIERS.map(function (t) {
      var n = PRODUCTS.filter(function (p) { return p.warranty === t.y; }).length;
      return '<div class="num-card">' + (t.y === 2 ? '<span class="no">★ Most specified</span>' : '<span class="no">' + t.tag + '</span>')
        + '<div class="big-num" style="font-size:3rem;font-weight:800;color:var(--amber);margin:12px 0 4px">' + t.y + '<span style="font-size:1.1rem;color:var(--ink)"> yrs Warranty</span></div>'
        + '<h3>' + t.name + '</h3><p>' + t.desc + '</p><p style="margin-top:10px">' + n + ' sample products</p>'
        + '<div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:22px">'
        + '<button class="btn btn-amber" type="button" data-catalog="' + t.y + '">Download catalog</button>'
        + '<a class="btn btn-outline" href="#/warranty/' + t.y + '">View range</a></div></div>';
    }).join("")
    + '</div></div></section>';
}
function pageBlog() {
  var f = POSTS[0];
  return '<div class="page-hero"><div class="wrap"><p class="eyebrow2">Blog</p>'
    + '<h1>LED Lighting Blog — Guides &amp; Insight</h1>'
    + '<p class="lead">Buyer\'s guides and field notes: wattage, lumens, pricing and specification, explained plainly.</p></div></div>'
    + '<section><div class="wrap"><a class="pcard" href="#/blog/' + f.id + '" style="margin-bottom:26px">'
    + '<div class="ph" style="aspect-ratio:21/8"><img src="' + f.img + '" alt=""><span class="pill">Featured · Guide</span></div>'
    + '<div class="body"><h3 style="font-size:1.7rem">' + f.title + '</h3><p>' + f.desc + '</p>'
    + '<div class="foot"><span>' + f.mins + ' min read</span><b>Read article →</b></div></div></a>'
    + '<p class="count-line"><b>' + POSTS.length + '</b> articles · Guides</p>'
    + '<div class="grid3">' + POSTS.slice(1).map(function (p) {
      return '<a class="pcard blog-card" href="#/blog/' + p.id + '"><div class="ph"><img src="' + p.img + '" alt="" loading="lazy">'
        + '<span class="pill">Guides</span></div><div class="body"><h3>' + p.title + '</h3><p>' + p.desc + '</p>'
        + '<div class="foot"><span>' + p.mins + ' min read</span><b>Read →</b></div></div></a>';
    }).join("") + '</div>'
    + '<div class="panel" style="margin-top:56px"><p class="eyebrow2">Stay in the loop</p>'
    + '<h3 style="font-size:1.5rem">New guides, straight to your inbox.</h3>'
    + '<p style="color:var(--muted);margin:0 0 20px">Occasional, technical, no spam — just what we learn from the field. '
    + 'Leave your email on the contact page and mention “guides”.</p>'
    + '<a class="btn btn-amber" href="#/contact">Subscribe via contact →</a></div>'
    + '</div></section>';
}
function pagePost(id) {
  var p = POSTS.filter(function (x) { return x.id === id; })[0];
  if (!p) return pageBlog();
  return '<div class="page-hero"><img class="bgimg" src="' + p.img + '" alt=""><div class="wrap">'
    + '<p class="crumb"><a href="#/blog">Blog</a> · Guides · ' + p.mins + ' min read</p>'
    + '<h1 style="max-width:24ch">' + p.title + '</h1><p class="lead">' + p.desc + '</p></div></div>'
    + '<section><div class="wrap"><article class="article">'
    + p.body.map(function (par) { return '<p>' + par + '</p>'; }).join("")
    + '<h3>Need it sized for your site?</h3><p>Add the products you are considering to the quote list and tell us the space — '
    + 'we will confirm wattage, quantities and bulk pricing.</p>'
    + '<p style="margin-top:28px"><a class="btn btn-amber" href="#/products">Browse products →</a></p></article>'
    + '<h2 class="sec" style="margin-top:72px">More guides</h2><div class="grid3">'
    + POSTS.filter(function (x) { return x.id !== p.id; }).slice(0, 3).map(function (x) {
      return '<a class="pcard blog-card" href="#/blog/' + x.id + '"><div class="ph"><img src="' + x.img + '" alt="" loading="lazy">'
        + '<span class="pill">Guides</span></div><div class="body"><h3>' + x.title + '</h3><p>' + x.desc + '</p>'
        + '<div class="foot"><span>' + x.mins + ' min read</span><b>Read →</b></div></div></a>';
    }).join("")
    + '</div></div></section>';
}
function pagePress() {
  return '<div class="page-hero"><div class="wrap"><p class="eyebrow2">Press</p><h1>On the record.</h1>'
    + '<p class="lead">Official announcements, milestones and media coverage from MR Traders. '
    + 'Sample releases are shown until real announcements are published.</p></div></div>'
    + '<section><div class="wrap"><p class="count-line"><b>' + PRESS.length + '</b> releases</p>'
    + '<div class="row-list">' + PRESS.map(function (r) {
      return '<div class="press-row"><time>' + r.date + '</time><span class="kind">' + r.kind + '</span>'
        + '<div><h3>' + r.title + '</h3><p>' + r.desc + '</p></div><b style="color:var(--amber)">Read release →</b></div>';
    }).join("") + '</div>'
    + '<div class="panel" style="margin-top:56px"><p class="eyebrow2">Media enquiries</p>'
    + '<h3 style="font-size:1.5rem">Press &amp; media desk</h3>'
    + '<p style="color:var(--muted)">For interviews, imagery, logos or official statements, contact the team via the contact page. '
    + 'Email and phone will be added before launch.</p>'
    + '<a class="btn btn-amber" href="#/contact">Contact the media desk →</a></div>'
    + '</div></section>';
}

/* ================= CONTACT / QUOTE ================= */
function quoteItemsHTML() {
  var entries = quoteEntries();
  if (!entries.length) return '<div class="q-empty">Nothing added yet.<br>Browse the <a href="#/products"><b>catalog</b></a> and tap “Add to quote”.</div>';
  return entries.map(function (e) {
    return '<div class="q-item"><img src="' + e.p.img + '" alt="">'
      + '<div class="qi-main"><b>' + esc(e.p.name) + ' · ' + e.watt + 'W</b><span>' + fmt(e.p.price) + ' each · line total ' + fmt(e.p.price * e.qty) + '</span><br>'
      + '<button class="q-remove" type="button" data-remove="' + e.key + '">Remove</button></div>'
      + '<div class="qty"><button type="button" data-dec="' + e.key + '" aria-label="Decrease quantity">−</button>'
      + '<input type="number" min="1" value="' + e.qty + '" data-qty="' + e.key + '" aria-label="Quantity">'
      + '<button type="button" data-inc="' + e.key + '" aria-label="Increase quantity">+</button></div></div>';
  }).join("");
}
function pageContact() {
  return '<div class="page-hero"><div class="wrap"><p class="eyebrow2">Contact</p>'
    + '<h1>Let\'s light your facility.</h1>'
    + '<p class="lead">Order a sample, request a quote, or ask about a specific luminaire. '
    + 'Build your quote list below, then copy or download the request to send to MR Traders.</p>'
    + '<div class="meta-row"><span>Call us: ' + (SITE.phone || "to be added") + '</span><span>Visit us: ' + (SITE.address || "address to be added") + '</span><span>Email us: ' + (SITE.email || "to be added") + '</span></div>'
    + '<div class="why-grid contact-cards">'
    + [["Malik M. Riaz", "0321-4068093 — quote aur order ke liye WhatsApp karein"],
    ["Malik M. Shehbaz", "0321-4887973 — dealer aur bulk rates ke liye"],
    ["Address", "Lahore (Ex-Godown) — poora address client se confirm karke add hoga"],
    ["Timing", "Client se confirm karke add hogi"],
    ["Email", "Client se confirm karke add hoga"],
    ["Facebook / Instagram", "Client ke page links confirm karke add honge"]]
      .map(function (c) { return '<div class="why-card"><h3>' + c[0] + '</h3><p>' + c[1] + '</p></div>'; }).join("")
    + '</div>'
    + '</div></div>'
    + '<section><div class="wrap"><p class="eyebrow2">Talk to us</p><h2 class="sec">Send us an enquiry.</h2>'
    + '<p class="lead" style="margin-bottom:44px">Tell us about your facility and what you need — a sample, a spec, or a quote.</p>'
    + '<div class="quote-grid"><div class="panel"><h3>Selected products</h3><div id="quoteItems">' + quoteItemsHTML() + '</div>'
    + '<div class="q-total"><span>Estimated total</span><b id="quoteTotal">' + fmt(quoteTotal()) + '</b></div>'
    + '<p style="font-size:.85rem;color:var(--faint);margin:7px 0 0">Estimate uses sample guide prices. Final bulk pricing is confirmed in the quote reply.</p></div>'
    + '<div class="panel"><h3>Your details</h3><form id="quoteForm" novalidate><div class="form-grid">'
    + '<div><label for="fName">Name *</label><input id="fName" autocomplete="name" placeholder="Your name"></div>'
    + '<div><label for="fPhone">Phone / WhatsApp *</label><input id="fPhone" autocomplete="tel" inputmode="tel" placeholder="03xx-xxxxxxx"></div>'
    + '<div><label for="fCity">City</label><input id="fCity" autocomplete="address-level2" placeholder="e.g. Lahore"></div>'
    + '<div><label for="fType">Project type</label><select id="fType"><option>Home</option><option>Office / Shop</option>'
    + '<option>Factory / Warehouse</option><option>Outdoor / Street</option><option>Reseller / Bulk trade</option>'
    + '<option>OEM / Private label</option><option>Careers</option><option>Press / Media</option></select></div>'
    + '<div class="full"><label for="fNotes">Notes</label><textarea id="fNotes" rows="3" '
    + 'placeholder="Anything we should know — site size, ceiling height, deadline, delivery city…"></textarea></div></div>'
    + '<div class="form-actions"><button class="btn btn-wa" type="button" id="waQuote">Send quote on WhatsApp</button>'
    + '<button class="btn btn-amber" type="button" id="copyQuote">Copy quote request</button>'
    + '<button class="btn btn-outline" type="button" id="downloadQuote">Download (.txt)</button>'
    + '<button class="btn btn-outline" type="button" id="printQuote">Print / Save PDF</button></div>'
    + '<div class="status" id="quoteStatus" aria-live="polite"></div></form></div></div>'
    + '</div></section>';
}
function quoteText() {
  var lines = ["MR Traders — Quote Request", "--------------------------"];
  var entries = quoteEntries();
  if (entries.length) {
    entries.forEach(function (e) {
      lines.push(e.p.name + " " + e.watt + "W (" + e.p.sku + ") × " + e.qty + " @ " + fmt(e.p.price) + " = " + fmt(e.p.price * e.qty));
    });
    lines.push("Estimated total: " + fmt(quoteTotal()) + " (sample guide prices)");
  }
  else lines.push("No products selected yet.");
  lines.push("", "Name: " + (el("fName").value || "-"), "Phone: " + (el("fPhone").value || "-"),
    "City: " + (el("fCity").value || "-"), "Project type: " + el("fType").value,
    "Notes: " + (el("fNotes").value || "-"));
  return lines.join("\n");
}
function validateQuote() {
  var st = el("quoteStatus");
  if (!el("fName").value.trim() || !el("fPhone").value.trim()) {
    st.textContent = "Please add your name and phone so MR Traders can reply."; st.className = "status err"; return false;
  }
  st.textContent = ""; st.className = "status"; return true;
}
function downloadText(name, text) {
  var blob = new Blob([text], { type: "text/plain" });
  var a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = name;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000);
}

function pageCompare() {
  var items = state.compare.map(byId).filter(Boolean);
  if (!items.length) return '<section><div class="wrap center"><p class="eyebrow2">Compare</p>'
    + '<h1 class="sec" style="margin-inline:auto">Nothing to compare yet.</h1>'
    + '<p class="lead" style="margin-inline:auto">Tap “Compare” on any product card to line up to 3 lights side by side.</p>'
    + '<p style="margin-top:30px"><a class="btn btn-amber" href="#/products">Browse products →</a></p></div></section>';
  function row(label, fn) {
    return '<tr><td>' + label + '</td>' + items.map(function (p) {
      return '<td>' + fn(p) + '</td>';
    }).join("") + '</tr>';
  }
  return '<section style="padding:56px 0 84px"><div class="wrap">'
    + '<p class="eyebrow2">Compare</p><h1 class="sec">Side by side.</h1>'
    + '<div class="compare-wrap"><table class="compare-table"><tr><td></td>'
    + items.map(function (p) {
      return '<td><img src="' + p.img + '" alt="' + esc(p.name) + '"><h3>' + esc(p.name) + '</h3>'
        + '<button class="q-remove" type="button" data-compare="' + p.id + '">Remove</button></td>';
    }).join("") + '</tr>'
    + row("Guide price", function (p) { return "<b>" + fmt(p.price) + "</b>"; })
    + row("Wattage options", function (p) { return p.watts.map(function (w) { return w + "W"; }).join(" · "); })
    + row("Brightness", function (p) { return p.lumens; })
    + row("IP rating", function (p) { return p.ip; })
    + row("Warranty", function (p) { return p.warranty + " year" + (p.warranty > 1 ? "s" : "") + " (" + TIERS[p.warranty - 1].name + ")"; })
    + row("Category", function (p) { return catById(p.cat)[1]; })
    + row("Notes", function (p) { return esc(p.extra); })
    + '<tr><td></td>' + items.map(function (p) {
      return '<td><button class="btn btn-amber" type="button" data-add="' + p.id + '" data-watt="' + p.watt + '">Add to quote</button></td>';
    }).join("") + '</tr>'
    + '</table></div></div></section>';
}
/* ================= router & interactions ================= */
var ROUTES = {
  "": pageHome, "products": pageProducts, "applications": pageApplications,
  "about": pageAbout, "clients": pageClients, "oem": pageOEM, "certifications": pageCertifications,
  "careers": pageCareers, "go-green": pageGoGreen, "projects": pageProjects, "catalogs": pageCatalogs,
  "blog": pageBlog, "press": pagePress, "contact": pageContact, "compare": pageCompare
};
var TOPMAP = {
  "products": "products", "product": "products", "applications": "applications", "warranty": "warranty",
  "projects": "resources", "catalogs": "resources", "blog": "resources", "press": "resources",
  "about": "company", "clients": "company", "oem": "company", "certifications": "company", "careers": "company",
  "go-green": "company", "contact": "company", "": "home"
};
var PAGE_META = {
  "": { t: "MR Traders — LED Lighting for Homes & Industry" },
  "products": { t: "Products — MR Traders LED Lighting" },
  "applications": { t: "Applications — MR Traders LED Lighting" },
  "about": { t: "About — MR Traders" }, clients: { t: "Our Clients — MR Traders" },
  oem: { t: "OEM Partnership — MR Traders" }, certifications: { t: "Certifications — MR Traders" },
  careers: { t: "Careers — MR Traders" }, "go-green": { t: "Go Green, Go Smart — MR Traders" },
  projects: { t: "Projects — MR Traders" }, catalogs: { t: "Catalogs — MR Traders" },
  blog: { t: "Blog — MR Traders" }, press: { t: "Press — MR Traders" },
  contact: { t: "Get a Quote — MR Traders" }, warranty: { t: "Warranty — MR Traders" }, compare: { t: "Compare Products — MR Traders" }
};
function setPageMeta(parts) {
  var title;
  if (parts[0] === "product" && parts[1]) {
    var p = byId(parts[1]);
    title = p ? (p.name + " " + p.watts.join("/") + "W — MR Traders") : PAGE_META.products.t;
  }
  else if (parts[0] === "products" && parts[1]) {
    var c = catById(parts[1]);
    title = c ? (c[1] + " — MR Traders") : PAGE_META.products.t;
  }
  else title = (PAGE_META[parts[0] || ""] || PAGE_META[""]).t;
  document.title = title;
  var og = document.querySelector('meta[property="og:title"]');
  if (og) og.setAttribute("content", title);
}
function render() {
  var hash = location.hash.replace(/^#\/?/, "");
  var parts = hash.split("/").filter(Boolean);
  var route = parts.join("/");
  var html, baseList = null;
  if (parts[0] === "products" && parts[1]) { html = pageCategory(parts[1]); baseList = prodsInCat(parts[1]); }
  else if (parts[0] === "applications" && parts[1]) {
    html = pageApplication(parts[1]);
    var a = APPS.filter(function (x) { return x[0] === parts[1]; })[0];
    baseList = a ? PRODUCTS.filter(function (p) { return a[4].indexOf(p.cat) > -1; }) : PRODUCTS;
  }
  else if (parts[0] === "warranty" && parts[1]) {
    html = pageWarranty(parts[1]);
    baseList = PRODUCTS.filter(function (p) { return p.warranty === +parts[1]; });
  }
  else if (parts[0] === "product" && parts[1]) html = pageProduct(parts[1]);
  else if (parts[0] === "projects" && parts[1]) html = pageProject(parts[1]);
  else if (parts[0] === "blog" && parts[1]) html = pagePost(parts[1]);
  else if (ROUTES[route]) { html = ROUTES[route](); if (route === "products") baseList = PRODUCTS; }
  else html = pageHome();
  setPageMeta(parts);
  renderChrome(TOPMAP[parts[0] || ""] || "home");
  el("app").innerHTML = html;
  window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  if (baseList) initShop(baseList);
  initPage(parts);
  try {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      });
    }, { threshold: .12 });
    document.querySelectorAll("section,.prod,.why-card,.fcard,.showcase-card,.num-card").forEach(function (n, i) {
      n.classList.add("reveal"); n.style.transitionDelay = (i % 4) * 70 + "ms"; io.observe(n);
    });
  } catch (e) { }
}
function initPage(parts) {
  /* catalog tabs (home) */
  document.querySelectorAll("[data-cattab]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      document.querySelectorAll("[data-cattab]").forEach(function (b) { b.setAttribute("aria-pressed", "false"); });
      btn.setAttribute("aria-pressed", "true");
      el("catTiles").innerHTML = catTilesHTML(btn.getAttribute("data-cattab"));
    });
  });
  /* 3D stage (home hero + product page) */
  var holder = el("stageCanvas");
  if (holder) {
    var startStage = function () {
      if (!window.initMRStage) return;
      var p = byId(parts[1]);
      var initial = "flood-100";
      if (p) {
        initial = { "flood-100": "flood-100", "bulb-18": "bulb-18", "panel-36": "panel-36" }[p.id]
        || ({
          "led-bulbs": "bulb-18", "ceiling-lights": "panel-36", "panel-lights": "panel-36", "slim-panel-lights": "panel-36",
          "surface-mount-lights": "down", "down-lights": "down", "spot-lights": "spot", "track-lights": "spot",
          "tube-lights": "tube", "batten-lights": "tube", "tri-proof-lights": "tube", "strip-lights": "strip",
          "highbay-lights": "highbay-150", "canopy-lights": "highbay-150", "street-lights": "street",
          "high-mast-lights": "street", "tunnel-lights": "tube", "stadium-lights": "flood-100",
          "security-lights": "flood-100", "projection-lights": "spot", "module-lights": "panel-36",
          "search-lights": "spot", "padel-court-lights": "flood-100", "flood-lights": "flood-100"
        }[p.cat] || "flood-100");
      }
      window.initMRStage(holder, initial);
      document.querySelectorAll("[data-model]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var id = btn.getAttribute("data-model");
          document.querySelectorAll("[data-model]").forEach(function (b) { b.setAttribute("aria-pressed", "false"); });
          btn.setAttribute("aria-pressed", "true");
          if (window.MRStage) window.MRStage.show(id);
          /* keep the hero spec / price / quote button in sync with the 3D model */
          var mp = byId(id);
          var REAL3D = {
            "flood-100": ["MR Flood Light", "50W / 150W / 200W · 85~265V · In Stock"],
            "bulb-18": ["MR LED Bulb", "30W / 40W / 50W · 85~265V · Coming Soon"],
            "panel-36": ["Signature SMD", "7W · 85~265V · In Stock"]
          };
          if (mp && el("heroModelName")) {
            el("heroModelName").textContent = (REAL3D[id] || [mp.name])[0];
            el("heroModelSpec").textContent = (REAL3D[id] || ["", mp.lumens])[1];
            el("heroModelPrice").textContent = "Price on WhatsApp";
            el("heroAdd").setAttribute("data-add", mp.id); el("heroAdd").setAttribute("data-watt", mp.watt);
          }
        });
      });
    };
    if (window.THREE) startStage();
    else {
      var s = document.createElement("script"); s.src = "js/vendor/three.min.js";
      s.onload = startStage; s.onerror = function () {/* photo fallback stays visible */ };
      document.head.appendChild(s);
    }
  }
  /* compare slider */
  var cmp = el("compare"), rng = el("compareRange");
  if (cmp && rng) rng.addEventListener("input", function () { cmp.style.setProperty("--split", rng.value + "%"); });
  /* calculator */
  if (el("oldWatt")) {
    var calc = function () {
      var oldW = +el("oldWatt").value || 0, newW = +el("newWatt").value || 0, qty = +el("qtyLights").value || 0,
        hrs = Math.min(24, +el("hoursDay").value || 0), rate = +el("rate").value || 0;
      var unitsMonth = Math.max(0, (oldW - newW)) * qty * hrs * 30 / 1000;
      var saveMonth = unitsMonth * rate;
      var pct = oldW > 0 ? Math.max(0, Math.round((oldW - newW) / oldW * 100)) : 0;
      el("saveYear").textContent = fmt(saveMonth * 12);
      el("saveMonth").textContent = fmt(saveMonth);
      el("saveUnits").textContent = Math.round(unitsMonth).toLocaleString() + " kWh";
      el("savePct").textContent = pct + "%"; el("saveBar").style.width = pct + "%";
    };
    ["oldWatt", "newWatt", "qtyLights", "hoursDay", "rate"].forEach(function (id) {
      el(id).addEventListener("input", calc);
    });
    el("preset").addEventListener("change", function () {
      if (!this.value) return; var v = this.value.split(",");
      el("oldWatt").value = v[0]; el("newWatt").value = v[1]; calc();
    });
    calc();
  }
  /* room light calculator */
  if (el("roomL")) {
    var roomCalc = function () {
      var L = +el("roomL").value || 0, W = +el("roomW").value || 0, lux = +el("roomUse").value || 300;
      var p = byId(el("roomProd").value) || PRODUCTS[0], per = parseInt(String(p.lumens).replace(/[^0-9]/g, ""), 10) || 1000;
      var areaFt = L * W, areaM = areaFt * 0.0929, need = Math.round(areaM * lux / 0.7);
      var qty = Math.max(1, Math.ceil(need / per));
      el("roomQty").textContent = qty;
      el("roomNote").textContent = "× " + p.name + " (" + p.watt + "W) estimated for this space";
      el("roomArea").textContent = areaFt.toLocaleString() + " sq ft";
      el("roomLumens").textContent = need.toLocaleString() + " lm";
      return { p: p, qty: qty };
    };
    ["roomL", "roomW", "roomUse", "roomProd"].forEach(function (id) {
      el(id).addEventListener("input", roomCalc); el(id).addEventListener("change", roomCalc);
    });
    el("roomAdd").addEventListener("click", function () {
      var r = roomCalc(), key = r.p.id + "@" + r.p.watt;
      state.quote[key] = (state.quote[key] || 0) + r.qty; saveQuote(); syncQuoteBadge();
      toast(r.qty + " × " + r.p.name + " added to your quote");
    });
    roomCalc();
  }
  /* warranty claim */
  if (el("claimBtn")) {
    el("claimBtn").addEventListener("click", function () {
      var name = el("claimName").value.trim(), phone = el("claimPhone").value.trim(),
        prod = el("claimProduct").value.trim(), issue = el("claimIssue").value.trim();
      var st = el("claimStatus");
      if (!name || !phone || !prod) {
        st.textContent = "Please add your name, phone and the product.";
        st.className = "status err"; return;
      }
      var text = "MR Traders — Warranty Claim\nName: " + name + "\nPhone: " + phone
        + "\nProduct: " + prod + "\nIssue: " + (issue || "-");
      var url = SITE.whatsapp ? ("https://wa.me/" + SITE.whatsapp + "?text=" + encodeURIComponent(text))
        : ("https://api.whatsapp.com/send?text=" + encodeURIComponent(text));
      window.open(url, "_blank", "noopener");
      st.textContent = "Opening WhatsApp with your warranty claim ready to send.";
      st.className = "status ok";
    });
  }
  /* quote form */
  if (el("quoteItems")) {
    var refresh = function () {
      saveQuote(); el("quoteItems").innerHTML = quoteItemsHTML();
      el("quoteTotal").textContent = fmt(quoteTotal()); syncQuoteBadge();
    };
    el("quoteItems").addEventListener("click", function (e) {
      var t = e.target;
      if (t.hasAttribute("data-inc")) { state.quote[t.getAttribute("data-inc")]++; refresh(); }
      if (t.hasAttribute("data-dec")) {
        var id = t.getAttribute("data-dec");
        state.quote[id] = Math.max(0, state.quote[id] - 1); if (!state.quote[id]) delete state.quote[id]; refresh();
      }
      if (t.hasAttribute("data-remove")) { delete state.quote[t.getAttribute("data-remove")]; refresh(); }
    });
    el("quoteItems").addEventListener("change", function (e) {
      if (e.target.hasAttribute("data-qty")) {
        var id = e.target.getAttribute("data-qty"), v = Math.max(0, parseInt(e.target.value, 10) || 0);
        if (v) state.quote[id] = v; else delete state.quote[id]; refresh();
      }
    });
    el("waQuote").addEventListener("click", function () {
      if (!validateQuote()) return;
      var url = SITE.whatsapp ? ("https://wa.me/" + SITE.whatsapp + "?text=" + encodeURIComponent(quoteText()))
        : ("https://api.whatsapp.com/send?text=" + encodeURIComponent(quoteText()));
      window.open(url, "_blank", "noopener");
      var st = el("quoteStatus");
      st.textContent = SITE.whatsapp ? "Opening WhatsApp with your quote ready to send."
        : "Opening WhatsApp — choose the MR Traders number to send your quote.";
      st.className = "status ok";
    });
    el("copyQuote").addEventListener("click", function () {
      if (!validateQuote()) return;
      var text = quoteText(), st = el("quoteStatus");
      function done() { st.textContent = "Quote request copied — paste it into WhatsApp or email to send."; st.className = "status ok"; }
      if (navigator.clipboard && navigator.clipboard.writeText)
        navigator.clipboard.writeText(text).then(done, function () { downloadText("mr-traders-quote.txt", text); done(); });
      else { downloadText("mr-traders-quote.txt", text); done(); }
    });
    el("printQuote").addEventListener("click", function () {
      if (!validateQuote()) return;
      var rows = quoteEntries().map(function (e) {
        return "<tr><td>" + esc(e.p.name) + " " + e.watt + "W</td><td>" + e.p.sku + "</td><td>" + e.qty
          + "</td><td>" + fmt(e.p.price) + "</td><td>" + fmt(e.p.price * e.qty) + "</td></tr>";
      }).join("");
      var w = window.open("", "_blank");
      if (!w) { toast("Allow pop-ups to print your quote"); return; }
      w.document.write("<html><head><title>MR Traders Quote</title><style>"
        + "body{font-family:Arial,sans-serif;padding:40px;color:#111}h1{margin:0}"
        + "table{width:100%;border-collapse:collapse;margin:24px 0}td,th{border-bottom:1px solid #ddd;padding:10px;text-align:left}"
        + ".total{font-size:20px;font-weight:800}</style></head><body>"
        + "<h1>MR Traders</h1><p>LED Lighting — Quote Request</p>"
        + "<p>Name: " + esc(el("fName").value) + "<br>Phone: " + esc(el("fPhone").value)
        + "<br>City: " + esc(el("fCity").value || "-") + "</p>"
        + "<table><tr><th>Product</th><th>SKU</th><th>Qty</th><th>Guide price</th><th>Total</th></tr>"
        + (rows || '<tr><td colspan="5">No products selected</td></tr>') + "</table>"
        + '<p class="total">Estimated total: ' + fmt(quoteTotal()) + "</p>"
        + "<p>Guide prices only — final bulk pricing is confirmed in the quote reply.</p>"
        + "</body></html>");
      w.document.close(); w.focus(); w.print();
    });
    el("downloadQuote").addEventListener("click", function () {
      if (!validateQuote()) return;
      downloadText("mr-traders-quote.txt", quoteText());
      var st = el("quoteStatus"); st.textContent = "Quote request downloaded."; st.className = "status ok";
    });
  }
}
document.addEventListener("click", function (e) {
  var pick = e.target.closest ? e.target.closest("[data-watt-pick]") : null;
  if (pick) {
    var scope = pick.closest("article,section,div.pd") || document;
    pick.parentNode.querySelectorAll("[data-watt-pick]").forEach(function (b) {
      b.setAttribute("aria-pressed", b === pick);
    });
    var addBtn = scope.querySelector("[data-add]");
    if (addBtn) addBtn.setAttribute("data-watt", pick.getAttribute("data-watt-pick"));
    return;
  }
  var cmp = e.target.closest ? e.target.closest("[data-compare]") : null;
  if (cmp) {
    toggleCompare(cmp.getAttribute("data-compare"));
    if (location.hash.indexOf("#/compare") === 0) render(); return;
  }
  var add = e.target.closest ? e.target.closest("[data-add]") : null;
  if (add) { addToQuote(add.getAttribute("data-add"), +add.getAttribute("data-watt") || null); return; }
  var cat = e.target.closest ? e.target.closest("[data-catalog]") : null;
  if (cat) {
    var y = +cat.getAttribute("data-catalog"), t = TIERS[y - 1];
    var lines = ["MR Traders — " + t.name + " Catalog (" + y + "-year warranty)", "Sample demo catalog", ""];
    PRODUCTS.filter(function (p) { return p.warranty === y; }).forEach(function (p) {
      lines.push(p.name + " · " + p.sku + " · " + p.watts.join("/") + "W · " + p.lumens + " · " + p.ip + " · " + fmt(p.price));
    });
    downloadText("mr-traders-" + t.name.toLowerCase().replace(/[^a-z]+/g, "-") + "-catalog.txt", lines.join("\n"));
    toast(t.name + " catalog downloaded");
  }
});
/* 3D card tilt — pointer-fine devices only, respects reduced motion.
   Delegated so shop grids that re-render on filter keep working. */
(function () {
  if (!window.matchMedia("(hover:hover) and (pointer:fine)").matches) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var SEL = ".prod,.pcard,.fcard,.cat-tile,.sector,.num-card,.step,.sus-card,.big-stat";
  var current = null, raf = 0, lastEvent = null;
  document.addEventListener("pointermove", function (e) {
    lastEvent = e; if (raf) return;
    raf = requestAnimationFrame(function () {
      raf = 0; var ev = lastEvent; if (!ev) return;
      var card = ev.target.closest ? ev.target.closest(SEL) : null;
      if (current && current !== card) { current.style.setProperty("--rx", "0deg"); current.style.setProperty("--ry", "0deg"); current = null; }
      if (!card) return;
      var r = card.getBoundingClientRect(); if (!r.width || !r.height) return;
      var px = (ev.clientX - r.left) / r.width, py = (ev.clientY - r.top) / r.height;
      card.style.setProperty("--ry", ((px - .5) * 9).toFixed(2) + "deg");
      card.style.setProperty("--rx", ((.5 - py) * 7).toFixed(2) + "deg");
      current = card;
    });
  }, { passive: true });
  document.addEventListener("pointerleave", function () {
    if (current) { current.style.setProperty("--rx", "0deg"); current.style.setProperty("--ry", "0deg"); current = null; }
  });
})();
/* ---------- chat assistant ---------- */
(function () {
  var ANSWERS = [
    ["Prices", "Guide prices har product par likhi hain. Fan rod Rs 200 (15 inch) se Rs 1,530 (120 inch) tak hai, fan hook Rs 150. Bulk order par final price quote mein confirm hoti hai."],
    ["Delivery", "Prices ex-godown Lahore hain. Delivery ki maloomat ke liye WhatsApp par order confirm karein: Malik M. Riaz 0321-4068093."],
    ["Warranty", "Teen warranty tiers hain: Standard 1 saal, Plus 2 saal, Pro 3 saal. Har product par uski warranty likhi hoti hai."],
    ["Bulk / dealer order", "Products ko quote list mein add karein, quantity set karein, phir Contact page se quote WhatsApp par bhej dein. Dealer rates ke liye Malik M. Shehbaz: 0321-4887973."],
    ["Fan rod sizes", "Fan rod 15 inch se 120 inch tak tamam sizes available hain, demand par bhi mil jate hain. Home page par poori price list di gayi hai."],
    ["Contact", "Malik M. Riaz: 0321-4068093\nMalik M. Shehbaz: 0321-4887973\nAddress: Lahore (Ex-Godown)"]];
  function bubble(text, me) {
    var b = document.createElement("div");
    b.className = "chat-msg" + (me ? " me" : ""); b.textContent = text;
    el("chatBody").appendChild(b); el("chatBody").scrollTop = el("chatBody").scrollHeight;
  }
  function openChat() {
    var p = el("chatPanel"); p.hidden = false;
    el("chatFloat").setAttribute("aria-expanded", "true");
    if (!el("chatBody").children.length) {
      bubble("Assalam o Alaikum! Main MR Lights assistant hun. Prices, delivery, warranty ya bulk order — kya maloomat chahiyein?");
      el("chatQuick").innerHTML = ANSWERS.map(function (a, i) {
        return '<button type="button" data-chat-q="' + i + '">' + a[0] + '</button>';
      }).join("")
        + '<a href="https://wa.me/' + SITE.whatsapp + '" target="_blank" rel="noopener">WhatsApp par baat karein</a>';
    }
  }
  function sendChat() {
    var inp = el("chatText"), text = inp.value.trim(); if (!text) return;
    bubble(text, true); inp.value = "";
    var low = text.toLowerCase(), found = null;
    var keys = [["price", "Prices"], ["rate", "Prices"], ["kitna", "Prices"], ["delivery", "Delivery"],
    ["warranty", "Warranty"], ["guarantee", "Warranty"], ["bulk", "Bulk / dealer order"],
    ["dealer", "Bulk / dealer order"], ["fan rod", "Fan rod sizes"], ["contact", "Contact"],
    ["number", "Contact"], ["address", "Contact"], ["lahore", "Delivery"]];
    for (var i = 0; i < keys.length; i++) {
      if (low.indexOf(keys[i][0]) > -1) {
        found = ANSWERS.filter(function (a) { return a[0] === keys[i][1]; })[0]; break;
      }
    }
    setTimeout(function () {
      bubble(found ? found[1] :
        "Is sawal ka jawab main WhatsApp par confirm kar dunga — neeche WhatsApp button se Malik M. Riaz (0321-4068093) ko message karein.");
    }, 250);
  }
  document.addEventListener("keydown", function (e) {
    if (e.key === "Enter" && document.activeElement && document.activeElement.id === "chatText") sendChat();
  });
  document.addEventListener("click", function (e) {
    if (e.target.closest && e.target.closest("#chatFloat")) { openChat(); return; }
    if (e.target.closest && e.target.closest("#chatClose")) {
      el("chatPanel").hidden = true; el("chatFloat").setAttribute("aria-expanded", "false"); return;
    }
    if (e.target.closest && e.target.closest("#chatSend")) { sendChat(); return; }
    var q = e.target.closest ? e.target.closest("[data-chat-q]") : null;
    if (q) {
      var a = ANSWERS[+q.getAttribute("data-chat-q")]; bubble(a[0], true);
      setTimeout(function () { bubble(a[1]); }, 250);
    }
  });
})();
document.addEventListener("click", function (e) {
  var t = e.target.closest ? e.target.closest("#themeToggle") : null; if (!t) return;
  var next = document.documentElement.getAttribute("data-theme") === "light" ? "dark" : "light";
  document.documentElement.setAttribute("data-theme", next);
  try { localStorage.setItem("mrtraders_theme", next); } catch (err) { }
  t.textContent = next === "light" ? "☾" : "☀";
});
window.addEventListener("hashchange", render);
/* ---------- Interactive 3D product stage (three.js) ---------- */
window.initMRStage = function (holder, initialId) {
  if (!holder || typeof THREE === "undefined") return;
  /* defer heavy WebGL setup so the page itself loads first */
  setTimeout(function () { try { initStage(); } catch (e) { } }, 60);

  function initStage() {
    var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    if (THREE.SRGBColorSpace) renderer.outputColorSpace = THREE.SRGBColorSpace;
    holder.appendChild(renderer.domElement);

    var scene = new THREE.Scene();
    var camera = new THREE.PerspectiveCamera(38, 1, 0.1, 60);
    camera.position.set(0, 0.75, 7.4);

    /* no PMREM environment: keeps startup fast on low-end phones;
       the light rig below carries the metal/glass look */

    scene.add(new THREE.AmbientLight(0xdfe9f2, 0.55));
    var key = new THREE.DirectionalLight(0xffffff, 2.2); key.position.set(4, 6, 6); scene.add(key);
    var rim = new THREE.DirectionalLight(0x8fd8ff, 1.1); rim.position.set(-6, 3, -4); scene.add(rim);
    var glow = new THREE.PointLight(0xffc266, 26, 14, 1.8); glow.position.set(0, -0.3, 2.4); scene.add(glow);

    /* materials */
    var graphite = new THREE.MeshStandardMaterial({ color: 0x33404d, roughness: 0.38, metalness: 0.85 });
    var alu = new THREE.MeshStandardMaterial({ color: 0xb9c4cd, roughness: 0.28, metalness: 1.0 });
    var darkMetal = new THREE.MeshStandardMaterial({ color: 0x39434e, roughness: 0.45, metalness: 0.9 });
    var plastic = new THREE.MeshStandardMaterial({ color: 0xf2f4f6, roughness: 0.42, metalness: 0.05 });
    var lensWarm = new THREE.MeshStandardMaterial({ color: 0xfff3d6, emissive: 0xffd98a, emissiveIntensity: 2.4, roughness: 0.35 });
    var lensCool = new THREE.MeshStandardMaterial({ color: 0xf4fbff, emissive: 0xd9f1ff, emissiveIntensity: 1.9, roughness: 0.35 });
    var amberRing = new THREE.MeshStandardMaterial({ color: 0x1e88c7, emissive: 0x14719f, emissiveIntensity: 1.1, roughness: 0.4 });

    function mesh(geo, mat, x, y, z, rx, ry, rz) {
      var m = new THREE.Mesh(geo, mat);
      m.position.set(x || 0, y || 0, z || 0);
      m.rotation.set(rx || 0, ry || 0, rz || 0);
      return m;
    }
    function lathe(points, mat) {
      var pts = points.map(function (p) { return new THREE.Vector2(p[0], p[1]); });
      return new THREE.Mesh(new THREE.LatheGeometry(pts, 64), mat);
    }
    function lightCone(radius, height, opacity) {
      var m = new THREE.Mesh(
        new THREE.ConeGeometry(radius, height, 48, 1, true),
        new THREE.MeshBasicMaterial({
          color: 0xffbe4d, transparent: true, opacity: opacity,
          blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide
        })
      );
      m.renderOrder = 5;
      return m;
    }

    /* --- High-Bay (UFO) --- */
    function buildHighBay() {
      var g = new THREE.Group();
      g.add(mesh(new THREE.CylinderGeometry(0.035, 0.035, 1.15, 16), darkMetal, 0, 1.32, 0));
      g.add(mesh(new THREE.TorusGeometry(0.15, 0.035, 14, 36), alu, 0, 2.02, 0));
      g.add(mesh(new THREE.CylinderGeometry(0.3, 0.36, 0.24, 40), graphite, 0, 0.72, 0));
      g.add(lathe([[0.01, 0.62], [0.32, 0.6], [0.64, 0.42], [0.96, 0.12], [1.1, -0.08], [1.1, -0.2], [0.94, -0.27], [0.01, -0.27]], graphite));
      [[0.8, 0.3], [0.92, 0.17], [1.02, 0.04]].forEach(function (r) {
        g.add(mesh(new THREE.TorusGeometry(r[0], 0.028, 12, 72), darkMetal, 0, r[1], 0, Math.PI / 2));
      });
      g.add(mesh(new THREE.TorusGeometry(1.1, 0.032, 12, 80), amberRing, 0, -0.2, 0, Math.PI / 2));
      g.add(mesh(new THREE.CylinderGeometry(0.9, 0.9, 0.06, 56), lensWarm, 0, -0.28, 0));
      for (var i = 0; i < 18; i++) {
        var a = i / 18 * Math.PI * 2;
        g.add(mesh(new THREE.SphereGeometry(0.04, 12, 10), lensWarm, Math.cos(a) * 0.56, -0.33, Math.sin(a) * 0.56));
      }
      g.add(mesh(new THREE.SphereGeometry(0.05, 12, 10), lensWarm, 0, -0.33, 0));
      var cone = lightCone(1.65, 1.75, 0.14); cone.position.y = -1.18; g.add(cone);
      return g;
    }

    /* --- Flood light --- */
    function floodFaceTexture() {
      var c = document.createElement("canvas"); c.width = 512; c.height = 320;
      var x = c.getContext("2d");
      x.fillStyle = "#141a20"; x.fillRect(0, 0, 512, 320);
      var grad = x.createLinearGradient(0, 0, 512, 320);
      grad.addColorStop(0, "#e8eef2"); grad.addColorStop(0.55, "#aebbc4"); grad.addColorStop(1, "#7e8d98");
      x.fillStyle = grad;
      x.beginPath(); x.moveTo(46, 34); x.lineTo(466, 34); x.lineTo(410, 286); x.lineTo(102, 286); x.closePath(); x.fill();
      x.fillStyle = "#20262d"; x.fillRect(176, 96, 160, 128);
      for (var r = 0; r < 5; r++) for (var col = 0; col < 6; col++) {
        x.beginPath();
        x.fillStyle = "#bfe3f5";
        x.shadowColor = "#35a3dd"; x.shadowBlur = 14;
        x.arc(198 + col * 23, 118 + r * 21, 7, 0, Math.PI * 2); x.fill();
      }
      var t = new THREE.CanvasTexture(c);
      if (THREE.SRGBColorSpace) t.colorSpace = THREE.SRGBColorSpace;
      return t;
    }
    function buildFlood() {
      var g = new THREE.Group();
      var body = new THREE.Group(); body.rotation.x = -0.14; g.add(body);
      body.add(mesh(new THREE.BoxGeometry(2.05, 1.38, 0.42), graphite, 0, 0.25, 0));
      for (var i = 0; i < 7; i++)
        body.add(mesh(new THREE.BoxGeometry(0.09, 1.2, 0.22), darkMetal, -0.84 + i * 0.28, 0.25, -0.3));
      var faceTex = floodFaceTexture();
      var face = new THREE.Mesh(new THREE.PlaneGeometry(1.8, 1.14),
        new THREE.MeshStandardMaterial({ map: faceTex, emissive: 0xffffff, emissiveMap: faceTex, emissiveIntensity: 0.85, roughness: 0.3, metalness: 0.4 }));
      face.position.set(0, 0.25, 0.215); body.add(face);
      body.add(mesh(new THREE.BoxGeometry(2.05, 0.1, 0.06), alu, 0, 0.92, 0.22));
      body.add(mesh(new THREE.BoxGeometry(2.05, 0.1, 0.06), alu, 0, -0.42, 0.22));
      body.add(mesh(new THREE.BoxGeometry(0.1, 1.38, 0.06), alu, -0.99, 0.25, 0.22));
      body.add(mesh(new THREE.BoxGeometry(0.1, 1.38, 0.06), alu, 0.99, 0.25, 0.22));
      [-1, 1].forEach(function (s) {
        body.add(mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.14, 24), alu, s * 1.08, 0.25, 0, 0, 0, Math.PI / 2));
        var arm = mesh(new THREE.BoxGeometry(0.1, 1.15, 0.16), darkMetal, s * 1.08, -0.55, -0.12);
        arm.rotation.x = 0.28; g.add(arm);
      });
      g.add(mesh(new THREE.BoxGeometry(2.26, 0.12, 0.34), darkMetal, 0, -1.12, -0.28));
      var cone = lightCone(1.5, 2.4, 0.055);
      cone.rotation.x = Math.PI / 2 + 0.22; cone.position.set(0, -0.05, 1.45); g.add(cone);
      return g;
    }

    /* --- Bulb --- */
    function buildBulb() {
      var g = new THREE.Group();
      var diffuser = lathe([[0.01, 1.62], [0.3, 1.54], [0.56, 1.3], [0.7, 0.9], [0.68, 0.48], [0.52, 0.08], [0.35, -0.14]], lensCool);
      g.add(diffuser);
      g.add(lathe([[0.35, -0.14], [0.42, -0.46], [0.35, -0.86], [0.27, -1.06], [0.01, -1.08]], plastic));
      g.add(mesh(new THREE.CylinderGeometry(0.27, 0.27, 0.44, 36), alu, 0, -1.3, 0));
      for (var i = 0; i < 4; i++)
        g.add(mesh(new THREE.TorusGeometry(0.275, 0.03, 10, 40), alu, 0, -1.14 - i * 0.11, 0, Math.PI / 2));
      var tip = mesh(new THREE.SphereGeometry(0.16, 24, 18), plastic, 0, -1.56, 0);
      tip.scale.y = 0.65; g.add(tip);
      g.add(mesh(new THREE.TorusGeometry(0.36, 0.025, 10, 48), amberRing, 0, -0.14, 0, Math.PI / 2));
      return g;
    }

    /* --- Panel --- */
    function buildPanel() {
      var g = new THREE.Group();
      var body = new THREE.Group(); body.rotation.x = -0.1; g.add(body);
      body.add(mesh(new THREE.BoxGeometry(2.45, 1.6, 0.13), alu, 0, 0, 0));
      body.add(mesh(new THREE.BoxGeometry(2.28, 1.43, 0.05), lensCool, 0, 0, 0.07));
      body.add(mesh(new THREE.BoxGeometry(2.45, 0.07, 0.16), graphite, 0, 0.8, 0));
      body.add(mesh(new THREE.BoxGeometry(2.45, 0.07, 0.16), graphite, 0, -0.8, 0));
      [-1, 1].forEach(function (s) {
        body.add(mesh(new THREE.CylinderGeometry(0.016, 0.016, 1.15, 8), darkMetal, s * 1.0, 1.38, 0));
      });
      body.add(mesh(new THREE.BoxGeometry(2.3, 0.09, 0.24), graphite, 0, 1.98, 0));
      var cone = lightCone(1.9, 1.5, 0.05);
      cone.scale.z = 0.55; cone.position.y = -1.55; g.add(cone);
      return g;
    }


    function buildTube() {
      var g = new THREE.Group();
      g.add(mesh(new THREE.CylinderGeometry(0.16, 0.16, 3.4, 32), plastic, 0, 0, 0, 0, 0, Math.PI / 2));
      g.add(mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.22, 32), alu, -1.8, 0, 0, 0, 0, Math.PI / 2));
      g.add(mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.22, 32), alu, 1.8, 0, 0, 0, 0, Math.PI / 2));
      g.add(mesh(new THREE.BoxGeometry(3.2, 0.05, 0.18), lensWarm, 0, -0.15, 0));
      g.add(lightCone(1.6, 1.6, 0.10)).children;
      var cone = lightCone(1.7, 1.7, 0.10); cone.position.y = -1.0; cone.scale.z = 0.4; g.add(cone);
      return g;
    }
    function buildDown() {
      var g = new THREE.Group();
      g.add(mesh(new THREE.CylinderGeometry(0.95, 0.8, 0.35, 48), plastic, 0, 0.55, 0));
      g.add(mesh(new THREE.TorusGeometry(0.92, 0.06, 14, 64), alu, 0, 0.38, 0, Math.PI / 2));
      g.add(mesh(new THREE.CylinderGeometry(0.72, 0.72, 0.08, 48), lensWarm, 0, 0.34, 0));
      var cone = lightCone(1.25, 2.0, 0.13); cone.position.y = -0.75; g.add(cone);
      return g;
    }
    function buildSpot() {
      var g = new THREE.Group();
      g.add(mesh(new THREE.BoxGeometry(2.6, 0.12, 0.22), graphite, 0, 1.25, 0));
      [-0.85, 0, 0.85].forEach(function (x) {
        g.add(mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.35, 12), darkMetal, x, 1.02, 0));
        var head = new THREE.Group(); head.position.set(x, 0.62, 0); head.rotation.x = 0.5;
        head.add(mesh(new THREE.CylinderGeometry(0.3, 0.38, 0.75, 32), graphite, 0, 0, 0));
        head.add(mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.06, 32), lensWarm, 0, -0.4, 0));
        g.add(head);
      });
      var cone = lightCone(1.5, 2.0, 0.10); cone.position.y = -0.7; g.add(cone);
      return g;
    }
    function buildStreet() {
      var g = new THREE.Group();
      g.add(mesh(new THREE.CylinderGeometry(0.09, 0.11, 3.0, 16), darkMetal, -1.15, -0.4, 0));
      g.add(mesh(new THREE.CylinderGeometry(0.06, 0.06, 1.5, 12), darkMetal, -0.45, 1.08, 0, 0, 0, Math.PI / 2.25));
      var head = new THREE.Group(); head.position.set(0.55, 1.25, 0); head.rotation.z = -0.08;
      head.add(mesh(new THREE.BoxGeometry(1.7, 0.18, 0.62), graphite, 0, 0, 0));
      head.add(mesh(new THREE.BoxGeometry(1.45, 0.05, 0.45), lensCool, 0.05, -0.12, 0));
      g.add(head);
      var cone = lightCone(1.35, 2.2, 0.12); cone.position.set(0.6, -0.1, 0); g.add(cone);
      return g;
    }
    function buildStrip() {
      var g = new THREE.Group();
      var pts = []; for (var i = 0; i <= 60; i++) {
        var t = i / 60;
        pts.push(new THREE.Vector3(-1.9 + t * 3.8, Math.sin(t * Math.PI * 2.2) * 0.55, Math.cos(t * Math.PI * 2.2) * 0.35));
      }
      var curve = new THREE.CatmullRomCurve3(pts);
      g.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 120, 0.055, 10),
        new THREE.MeshStandardMaterial({ color: 0xfff3d6, emissive: 0x1e88c7, emissiveIntensity: 2.2, roughness: 0.4 })));
      g.add(mesh(new THREE.BoxGeometry(0.55, 0.28, 0.4), graphite, -2.05, -0.75, 0));
      return g;
    }

    var models = {
      "highbay-150": buildHighBay(),
      "flood-100": buildFlood(),
      "bulb-18": buildBulb(),
      "panel-36": buildPanel(),
      "tube": buildTube(),
      "down": buildDown(),
      "spot": buildSpot(),
      "street": buildStreet(),
      "strip": buildStrip()
    };
    var stage = new THREE.Group(); scene.add(stage);
    if (!models[initialId]) initialId = "flood-100";
    Object.keys(models).forEach(function (id) {
      models[id].visible = (id === initialId);
      stage.add(models[id]);
    });
    stage.position.y = 0.12;

    /* floor + glow ring + dust */
    var floor = mesh(new THREE.CircleGeometry(2.35, 64),
      new THREE.MeshStandardMaterial({ color: 0x141c25, roughness: 0.35, metalness: 0.6 }),
      0, -2.02, 0, -Math.PI / 2);
    scene.add(floor);
    scene.add(mesh(new THREE.TorusGeometry(1.75, 0.016, 10, 90),
      new THREE.MeshStandardMaterial({ color: 0x1e88c7, emissive: 0x14719f, emissiveIntensity: 0.45, roughness: 0.5 }),
      0, -2.0, 0, Math.PI / 2));

    var sprite = (function () {
      var c = document.createElement("canvas"); c.width = c.height = 64;
      var x = c.getContext("2d");
      var g = x.createRadialGradient(32, 32, 0, 32, 32, 32);
      g.addColorStop(0, "rgba(255,230,180,1)"); g.addColorStop(0.4, "rgba(255,200,110,.55)"); g.addColorStop(1, "rgba(255,200,110,0)");
      x.fillStyle = g; x.fillRect(0, 0, 64, 64);
      return new THREE.CanvasTexture(c);
    })();
    var count = 200, pos = new Float32Array(count * 3);
    for (var i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 7;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 4.6;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 3.5;
    }
    var pgeo = new THREE.BufferGeometry();
    pgeo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    var dust = new THREE.Points(pgeo, new THREE.PointsMaterial({
      size: 0.07, map: sprite, transparent: true, opacity: 0.6,
      blending: THREE.AdditiveBlending, depthWrite: false
    }));
    scene.add(dust);

    /* interaction */
    var targetRotY = -0.45, rotY = -0.45, targetTilt = 0.06, tilt = 0.06;
    var dragging = false, lastX = 0, lastY = 0, popStart = 0;
    var parX = 0, parY = 0, mouseX = 0, mouseY = 0;

    holder.addEventListener("pointerdown", function (e) {
      dragging = true; lastX = e.clientX; lastY = e.clientY;
      holder.setPointerCapture(e.pointerId);
    });
    holder.addEventListener("pointermove", function (e) {
      var r = holder.getBoundingClientRect();
      mouseX = ((e.clientX - r.left) / r.width - 0.5) * 2;
      mouseY = ((e.clientY - r.top) / r.height - 0.5) * 2;
      if (!dragging) return;
      targetRotY += (e.clientX - lastX) * 0.011;
      targetTilt = Math.max(-0.45, Math.min(0.5, targetTilt + (e.clientY - lastY) * 0.005));
      lastX = e.clientX; lastY = e.clientY;
    });
    ["pointerup", "pointercancel"].forEach(function (ev) {
      holder.addEventListener(ev, function () { dragging = false; });
    });

    window.MRStage = {
      show: function (id) {
        if (!models[id]) return;
        Object.keys(models).forEach(function (k) { models[k].visible = (k === id); });
        popStart = performance.now();
      }
    };

    function resize() {
      var w = holder.clientWidth, h = holder.clientHeight;
      if (!w || !h) return;
      renderer.setSize(w, h);
      camera.aspect = w / h;
      camera.position.z = camera.aspect < 0.9 ? 9.2 : 7.4;
      camera.updateProjectionMatrix();
    }
    resize();
    window.addEventListener("resize", resize);

    var visible = true;
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (entries) { visible = entries[0].isIntersecting; })
        .observe(holder);
    }

    var fallback = document.getElementById("stageFallback");
    var firstFrame = true, startMs = performance.now(), lastMs = startMs;

    function frame() {
      if (!document.body.contains(holder)) return;
      requestAnimationFrame(frame);
      if (!visible && !firstFrame) return;
      var now = performance.now();
      var dt = Math.min((now - lastMs) / 1000, 0.05);
      lastMs = now;
      var t = (now - startMs) / 1000;

      if (!dragging && !reduced) targetRotY += dt * 0.35;
      rotY += (targetRotY - rotY) * Math.min(1, dt * 7);
      tilt += (targetTilt - tilt) * Math.min(1, dt * 7);
      stage.rotation.y = rotY;
      stage.rotation.x = tilt;
      stage.position.y = 0.12 + (reduced ? 0 : Math.sin(t * 1.15) * 0.07);

      var pop = popStart ? Math.min(1, (performance.now() - popStart) / 380) : 1;
      var s = 0.9 + 0.1 * (1 - Math.pow(1 - pop, 3));
      stage.scale.set(s, s, s);

      parX += (mouseX - parX) * Math.min(1, dt * 3.5);
      parY += (mouseY - parY) * Math.min(1, dt * 3.5);
      camera.position.x = parX * 0.55;
      camera.position.y = 0.75 - parY * 0.35;
      camera.lookAt(0, 0, 0);

      dust.rotation.y = t * 0.02;
      glow.intensity = 24 + Math.sin(t * 2.2) * 3;

      renderer.render(scene, camera);
      if (firstFrame) { firstFrame = false; if (fallback) fallback.style.display = "none"; }
    }
    frame();
  }
};
/* first render runs after the 3D stage is defined, so the hero
   model mounts on initial load (not only after navigation) */
render();
