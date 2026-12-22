/* MR Traders — storefront app. Real catalogue range only; quotes on WhatsApp. */
var SITE = {
  whatsapp: "923282100028",
  phone: "0328-2100028",
  email: "info@mrtraderslights.com",
  address: "Canal Road, Naya Pull, Tajpura, Opp PSO Pump, Lahore",
  hours: "9:00 AM to 5:00 PM",
  contactName: "Malik M. Riaz",
  contacts: [
    { name: "Malik M. Riaz", phone: "0321-4068093", wa: "923214068093" },
    { name: "Malik Faryad", phone: "0315-1515624", wa: "923151515624" }
  ],
  ga4: "", metaPixel: ""
};
/* Analytics load only when real IDs are filled in above. */
(function () {
  try {
    if (SITE.ga4) {
      var g = document.createElement("script"); g.async = true;
      g.src = "https://www.googletagmanager.com/gtag/js?id=" + SITE.ga4;
      document.head.appendChild(g);
      window.dataLayer = window.dataLayer || [];
      window.gtag = function () { dataLayer.push(arguments); };
      gtag("js", new Date()); gtag("config", SITE.ga4);
    }
    if (SITE.metaPixel) {
      var f = document.createElement("script");
      f.src = "https://connect.facebook.net/en_US/fbevents.js";
      document.head.appendChild(f);
      window.fbq = function () { fbq.queue.push(arguments); }; fbq.queue = [];
      fbq("init", SITE.metaPixel); fbq("track", "PageView");
    }
  } catch (e) {}
})();

/* ---------- real categories (5) ---------- */
var CATS = [
  { id: "led-bulbs", name: "LED Bulbs", eyebrow: "Everyday Brightness",
    img: "assets/client/bulb-50.svg",
    blurb: "High-lumen bulbs for homes, study rooms, shops and halls.",
    range: "13W to 50W" },
  { id: "ice-panels", name: "Ice Panels", eyebrow: "SMD Moon Light",
    img: "assets/client/ice-panel-24-front.svg?v=20261222",
    blurb: "Slim flush ceiling panels with soft, even light for every room.",
    range: "12W, 18W and 24W" },
  { id: "smd-lights", name: "SMD Lights", eyebrow: "Ceiling Downlights",
    img: "assets/client/signature-7.svg",
    blurb: "Signature, Glow and COB downlights for ceilings and showrooms.",
    range: "COB 5W and SMD 7W" },
  { id: "flood-lights", name: "Flood Lights", eyebrow: "IP66 Outdoor",
    img: "assets/client/flood-200.svg",
    blurb: "Heavy duty sealed flood lights for facades, gardens and grounds.",
    range: "50W to 200W" },
  { id: "fan-rods", name: "Fan Rods", eyebrow: "All Sizes",
    img: "assets/client/fan-rod-original.svg?v=20261222",
    blurb: "Ceiling fan rods in every length, made for high and low ceilings.",
    range: "15 inch to 120 inch" }
];

/* ---------- real products (16) ----------
   img = product photo without packaging, box = flip-side photo (also without packaging).
   Specs are the client-confirmed catalogue details. No prices on site. */
var PRODUCTS = [
  { id: "bulb-50", name: "LED Bulb 50W", cat: "led-bulbs", badge: "In Stock",
    img: "assets/client/bulb-50.svg", box: "assets/client/bulb-50.svg",
    desc: "50W high-lumen LED bulb for large halls, commercial outlets and warehouses.",
    specs: [["Wattage", "50W"], ["Base", "E27"], ["Light Colour", "3000K / 6500K"],
      ["Voltage", "85~265V"], ["Power Factor", "PF above 0.90"],
      ["Body", "Aluminium heat sink"], ["Warranty", "1 year"]] },
  { id: "bulb-40", name: "LED Bulb 40W", cat: "led-bulbs", badge: "In Stock",
    img: "assets/client/bulb-40.svg", box: "assets/client/bulb-40.svg",
    desc: "40W high-lumen LED bulb for large halls, commercial outlets and warehouses.",
    specs: [["Wattage", "40W"], ["Base", "E27"], ["Light Colour", "3000K / 6500K"],
      ["Voltage", "85~265V"], ["Power Factor", "PF above 0.90"],
      ["Body", "Aluminium heat sink"], ["Warranty", "1 year"]] },
  { id: "bulb-30", name: "LED Bulb 30W", cat: "led-bulbs", badge: "In Stock",
    img: "assets/client/bulb-30.svg", box: "assets/client/bulb-30.svg",
    desc: "30W high-lumen LED bulb for homes, study rooms and small shops.",
    specs: [["Wattage", "30W"], ["Base", "E27"], ["Light Colour", "3000K / 6500K"],
      ["Voltage", "85~265V"], ["Power Factor", "PF above 0.90"],
      ["Body", "Aluminium heat sink"], ["Warranty", "1 year"]] },
  { id: "bulb-20", name: "LED Bulb 20W", cat: "led-bulbs", badge: "In Stock",
    img: "assets/client/bulb-20.svg", box: "assets/client/bulb-20.svg",
    desc: "20W LED bulb for homes, study rooms and small shops.",
    specs: [["Wattage", "20W"], ["Base", "E27 / B22"], ["Light Colour", "3000K / 6500K"],
      ["Voltage", "85~265V"], ["Power Factor", "PF above 0.90"],
      ["Body", "Aluminium heat sink"], ["Warranty", "1 year"]] },
  { id: "bulb-13", name: "LED Bulb 13W", cat: "led-bulbs", badge: "In Stock",
    img: "assets/client/bulb-13.svg", box: "assets/client/bulb-13.svg",
    desc: "13W LED bulb for homes, study rooms and small shops.",
    specs: [["Wattage", "13W"], ["Base", "E27 / B22"], ["Light Colour", "3000K / 6500K"],
      ["Voltage", "85~265V"], ["Power Factor", "PF above 0.90"],
      ["Body", "Aluminium heat sink"], ["Warranty", "1 year"]] },
  { id: "ice-24", name: "SMD Moon Light Ice Panel 24W", cat: "ice-panels", badge: "In Stock",
    img: "assets/client/ice-panel-24-front.svg?v=20261222", box: "assets/client/ice-panel-24-back.svg",
    desc: "24W slim flush ceiling panel with soft, even light for living rooms and offices.",
    specs: [["Wattage", "24W"], ["Light Colour", "3000K / 6500K"], ["Voltage", "85~265V"],
      ["Body", "Slim flush body"], ["Warranty", "1 year"]] },
  { id: "ice-18", name: "SMD Moon Light Ice Panel 18W", cat: "ice-panels", badge: "In Stock",
    img: "assets/client/ice-panel-18-front.svg?v=20261222", box: "assets/client/ice-panel-18-back.svg",
    desc: "18W slim flush ceiling panel with soft, even light for bedrooms and shops.",
    specs: [["Wattage", "18W"], ["Light Colour", "3000K / 6500K"], ["Voltage", "85~265V"],
      ["Body", "Slim flush body"], ["Warranty", "1 year"]] },
  { id: "ice-12", name: "SMD Moon Light Ice Panel 12W", cat: "ice-panels", badge: "In Stock",
    img: "assets/client/ice-panel-12-front.svg?v=20261222", box: "assets/client/ice-panel-12-back.svg",
    desc: "12W slim flush ceiling panel with soft, even light for smaller rooms.",
    specs: [["Wattage", "12W"], ["Light Colour", "3000K / 6500K"], ["Voltage", "85~265V"],
      ["Cutout", "3 inch"], ["Body", "Slim flush body"], ["Warranty", "1 year"]] },
  { id: "signature-7", name: "MR Signature SMD 7W", cat: "smd-lights", badge: "2-Year Warranty",
    img: "assets/client/signature-7.svg", box: "assets/client/signature-7.svg",
    desc: "Deep body recessed downlight for living rooms and offices, backed by a 2-year warranty.",
    specs: [["Wattage", "7W"], ["Brightness", "595 lumens"],
      ["Light Colour", "3000K / 4000K / 6500K"], ["Voltage", "85~265V"],
      ["Cutout", "3 inch"], ["Warranty", "2 years"]] },
  { id: "glow-7", name: "MR Glow SMD 7W", cat: "smd-lights", badge: "In Stock",
    img: "assets/client/glow-7.svg", box: "assets/client/glow-7.svg",
    desc: "Slim SMD downlight for false ceilings, tight spaces and shops.",
    specs: [["Wattage", "7W"], ["Brightness", "595 lumens"],
      ["Light Colour", "3000K / 4000K / 6500K"], ["Voltage", "85~265V"],
      ["Cutout", "3 inch"], ["Warranty", "1 year"]] },
  { id: "cob-5", name: "MR COB Light 5W", cat: "smd-lights", badge: "New",
    img: "assets/client/cob-5.svg", box: "assets/client/cob-5.svg",
    desc: "Focused COB spot light for showrooms, counters and display areas.",
    specs: [["Wattage", "5W"], ["Brightness", "480 lumens"], ["Light Colour", "6500K"],
      ["Voltage", "85~265V"], ["Cutout", "2 inch"], ["Body", "Slim flush body"],
      ["Warranty", "1 year"]] },
  { id: "flood-200", name: "Flood Light 200W", cat: "flood-lights", badge: "In Stock",
    img: "assets/client/flood-200.svg", box: "assets/client/flood-200.svg",
    desc: "200W heavy duty IP66 flood light for building facades, gardens and sports grounds.",
    specs: [["Wattage", "200W"], ["Protection", "IP66 sealed outdoor"], ["Voltage", "85~265V"],
      ["Body", "Die-cast aluminium"], ["Glass", "Toughened glass"],
      ["Protection Features", "Surge protection"], ["Certification", "CE / RoHS"],
      ["Warranty", "1 to 2 years, by model"]] },
  { id: "flood-150", name: "Flood Light 150W", cat: "flood-lights", badge: "In Stock",
    img: "assets/client/flood-150.svg", box: "assets/client/flood-150.svg",
    desc: "150W heavy duty IP66 flood light for building facades, gardens and sports grounds.",
    specs: [["Wattage", "150W"], ["Protection", "IP66 sealed outdoor"], ["Voltage", "85~265V"],
      ["Body", "Die-cast aluminium"], ["Glass", "Toughened glass"],
      ["Protection Features", "Surge protection"], ["Certification", "CE / RoHS"],
      ["Warranty", "1 to 2 years, by model"]] },
  { id: "flood-100", name: "Flood Light 100W", cat: "flood-lights", badge: "In Stock",
    img: "assets/client/flood-100.svg", box: "assets/client/flood-100.svg",
    desc: "100W heavy duty IP66 flood light for building facades, gardens and sports grounds.",
    specs: [["Wattage", "100W"], ["Protection", "IP66 sealed outdoor"], ["Voltage", "85~265V"],
      ["Body", "Die-cast aluminium"], ["Glass", "Toughened glass"],
      ["Protection Features", "Surge protection"], ["Certification", "CE / RoHS"],
      ["Warranty", "1 to 2 years, by model"]] },
  { id: "flood-50", name: "Flood Light 50W", cat: "flood-lights", badge: "In Stock",
    img: "assets/client/flood-50.svg", box: "assets/client/flood-50.svg",
    desc: "50W heavy duty IP66 flood light for building facades, gardens and sports grounds.",
    specs: [["Wattage", "50W"], ["Protection", "IP66 sealed outdoor"], ["Voltage", "85~265V"],
      ["Body", "Die-cast aluminium"], ["Glass", "Toughened glass"],
      ["Protection Features", "Surge protection"], ["Certification", "CE / RoHS"],
      ["Warranty", "1 to 2 years, by model"]] },
  { id: "fan-rod", name: "Fan Rod", cat: "fan-rods", badge: "All Sizes",
    img: "assets/client/fan-rod-original.svg?v=20261222", box: "assets/client/fan-rod-original.svg?v=20261222",
    desc: "Ceiling fan rods in all sizes from 15 inch to 120 inch, for high and low ceilings.",
    specs: [["Sizes", "15 inch to 120 inch"], ["Use", "Ceiling fan mounting"],
      ["Availability", "All sizes, also on demand"]] }
];

/* ---------- helpers ---------- */
function el(id) { return document.getElementById(id); }
function esc(s) {
  return String(s).replace(/[&<>"']/g, function (c) {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
  });
}
function byId(id) { return PRODUCTS.filter(function (p) { return p.id === id; })[0]; }
function catById(id) { return CATS.filter(function (c) { return c.id === id; })[0]; }
function prodsInCat(id) { return PRODUCTS.filter(function (p) { return p.cat === id; }); }
function waLink(text) {
  return "https://wa.me/" + SITE.whatsapp + "?text=" + encodeURIComponent(text);
}
var WA_ICON = '<svg viewBox="0 0 32 32" aria-hidden="true"><path fill-rule="evenodd" d="M14.73 1.12L16.87 1.10L18.47 1.31L19.93 1.65L22.23 2.53L23.73 3.39L25.40 4.64L26.70 5.93L27.53 6.98L28.32 8.20L29.28 10.27L29.81 12.07L30.09 13.80L30.10 16.13L29.96 17.27L29.61 18.80L28.88 20.73L28.35 21.80L27.47 23.15L26.56 24.27L25.53 25.30L24.20 26.35L22.80 27.21L21.40 27.88L19.87 28.41L17.47 28.89L14.33 28.89L11.87 28.41L8.93 27.25L1.20 29.62L1.19 29.40L3.63 22.27L2.79 20.60L2.25 19.20L1.77 17.20L1.63 16.07L1.63 14.00L1.84 12.47L2.19 11.07L2.72 9.60L3.59 7.93L4.77 6.27L6.17 4.80L7.33 3.85L9.40 2.59L10.80 1.99L12.33 1.51L14.73 1.12ZM14.73 3.32L13.47 3.51L11.73 3.99L10.00 4.78L9.00 5.39L7.73 6.37L6.50 7.67L5.72 8.73L4.85 10.33L4.25 12.00L3.97 13.33L3.83 14.73L3.91 16.20L4.12 17.53L4.65 19.27L5.32 20.67L6.10 21.93L4.72 26.00L4.73 26.20L9.20 24.86L11.80 26.08L13.93 26.63L15.20 26.77L16.60 26.76L17.80 26.63L19.53 26.21L21.73 25.28L23.02 24.47L24.20 23.50L25.87 21.55L26.95 19.60L27.48 18.07L27.83 16.33L27.90 14.53L27.76 13.27L27.41 11.73L26.95 10.47L26.15 8.93L25.33 7.78L23.97 6.33L22.95 5.53L20.53 4.19L17.93 3.44L16.87 3.30L14.73 3.32ZM10.73 8.72L12.07 8.72L12.48 9.20L13.69 12.07L13.48 12.67L12.59 13.73L12.52 14.13L13.64 15.73L14.53 16.63L15.87 17.61L17.67 18.43L18.10 18.27L19.53 16.66L20.49 16.93L23.07 18.27L23.01 19.40L22.57 20.33L21.80 20.95L21.00 21.35L20.13 21.56L19.27 21.56L17.53 21.08L15.67 20.35L14.00 19.35L12.73 18.30L11.50 17.00L9.72 14.53L9.25 13.53L8.97 12.60L8.91 11.73L9.20 10.44L9.84 9.40L10.31 8.93L10.73 8.72Z"/></svg>';
var toastTimer;
function toast(msg) {
  var t = el("toast"); if (!t) return;
  t.textContent = msg; t.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function () { t.classList.remove("show"); }, 2600);
}
function specPills(p) {
  return '<div class="spec-pills">' + p.specs.slice(0, 4).map(function (s) {
    return "<span>" + esc(s[1]) + "</span>";
  }).join("") + "</div>";
}
function prodCard(p) {
  var cat = catById(p.cat);
  return '<article class="prod">'
    + '<a class="ph" href="#/product/' + p.id + '" aria-label="View ' + esc(p.name) + ' details">'
    + '<span class="badge' + (p.badge === "New" ? " green" : "") + '">' + esc(p.badge) + "</span>"
    + '<span class="flip-inner">'
    + '<img class="flip-front" src="' + p.img + '" alt="' + esc(p.name) + '" loading="lazy" decoding="async">'
    + '<img class="flip-back" src="' + p.box + '" alt="' + esc(p.name) + ' back view" loading="lazy" decoding="async">'
    + "</span></a>"
    + '<div class="body"><span class="cat">' + esc(cat.name) + "</span>"
    + '<h3><a href="#/product/' + p.id + '">' + esc(p.name) + "</a></h3>"
    + '<p class="desc">' + esc(p.desc) + "</p>"
    + specPills(p)
    + '<div class="actions">'
    + '<a class="btn btn-teal" href="#/product/' + p.id + '">View Details</a>'
    + '<a class="btn btn-green" target="_blank" rel="noopener" href="'
    + waLink("Hello, I need the price of " + p.name + ".") + '">Chat on WhatsApp</a>'
    + "</div>"
    + '<p class="flip-hint">Hover to flip the image</p>'
    + "</div></article>";
}
function faqHTML(items) {
  return '<div class="faq">' + items.map(function (f) {
    return "<details><summary>" + f[0] + "</summary><p>" + f[1] + "</p></details>";
  }).join("") + "</div>";
}
var FAQS = [
  ["What products does MR Traders supply?",
   "LED bulbs from 13W to 50W, SMD Moon Light ice panels in 12W, 18W and 24W, Signature and Glow SMD downlights, a 5W COB light, IP66 flood lights from 50W to 200W, and fan rods from 15 inch to 120 inch."],
  ["How do I get a price or place an order?",
   "Prices depend on quantity and project size, so every product is quoted on WhatsApp. Tap Chat on WhatsApp on any product, or message " + SITE.contactName + " on " + SITE.phone + " with the product and quantity you need."],
  ["What warranty do the products carry?",
   "The MR Signature SMD 7W carries a 2-year warranty. Bulbs, ice panels, Glow SMD and the COB light carry a 1-year warranty. Flood lights carry 1 to 2 years depending on the model."],
  ["Which light colour should I choose?",
   "3000K warm white suits living rooms and bedrooms, 4000K balanced white suits kitchens and focus areas, and 6500K bright white suits workshops and detailed tasks. Confirm shade availability for your model on WhatsApp before ordering."],
  ["Are the flood lights suitable for outdoor use?",
   "Yes. MR Traders flood lights are IP66 sealed with a die-cast aluminium body, toughened glass and surge protection, made for building facades, gardens and sports grounds."],
  ["Where is MR Traders located?",
   SITE.address + ". Opening hours are " + SITE.hours + ". You can also reach us on WhatsApp at " + SITE.phone + " or by email at " + SITE.email + "."],
  ["Do you supply dealers and bulk orders?",
   "Yes, factory and wholesale enquiries are welcome. Send your product list and quantities on WhatsApp and we will reply with a quote."]
];

/* ---------- header / footer ---------- */
var NAV = [
  ["shop", "Shop", "#/shop"],
  ["about", "About", "#/about"],
  ["catalogue", "Catalogue", "#/catalogue"],
  ["faq", "FAQ", "#/faq"],
  ["contact", "Contact", "#/contact"]
];
function renderChrome(top) {
  var links = NAV.map(function (n) {
    return '<a href="' + n[2] + '"' + (top === n[0] ? ' class="active"' : "") + ">" + n[1] + "</a>";
  }).join("");
  el("siteNav").innerHTML =
    '<a class="logo" href="#/" aria-label="MR Traders home">'
    + '<img class="logo-img" src="assets/client/logo.svg?v=20261217-45" alt="MR Traders logo">'
    + '<span class="logo-text"><b>MR Traders</b><small>LED Lighting</small></span></a>'
    + '<nav class="nav-links" aria-label="Main">' + links + "</nav>"
    + '<a class="btn btn-teal quote-btn" target="_blank" rel="noopener" href="'
    + waLink("Hello, I need a quote from MR Traders.") + '">Get a Quote</a>'
    + '<button class="burger" type="button" id="burger" aria-label="Open menu" aria-expanded="false">☰</button>';
  el("mobileMenu").innerHTML = links
    + '<a class="btn btn-green" target="_blank" rel="noopener" href="'
    + waLink("Hello, I need a quote from MR Traders.") + '">' + WA_ICON + "Get a Quote on WhatsApp</a>";
  el("burger").addEventListener("click", function () {
    var m = el("mobileMenu"), open = m.classList.toggle("open");
    this.setAttribute("aria-expanded", open);
    this.textContent = open ? "✕" : "☰";
    this.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  });
  el("mobileMenu").addEventListener("click", function (e) {
    if (e.target.closest && e.target.closest("a")) {
      el("mobileMenu").classList.remove("open");
      var b = el("burger");
      if (b) { b.textContent = "☰"; b.setAttribute("aria-expanded", "false"); }
    }
  });
  function catLinks(ids) {
    return ids.map(function (id) {
      var c = catById(id);
      return '<a href="#/shop/' + c.id + '">' + esc(c.name) + "</a>";
    }).join("");
  }
  el("siteFooter").innerHTML = '<div class="wrap"><div class="foot">'
    + '<div><img class="footer-logo" src="assets/client/logo.svg?v=20261217-45" alt="MR Traders logo">'
    + "<h3>MR Traders</h3>"
    + "<p>High-performance LED lighting for homes, shops, offices and outdoor spaces, "
    + "supplied from Lahore with clear specs and warranty coverage.</p></div>"
    + '<nav class="foot-links" aria-label="Indoor lighting"><h4>Indoor Lighting</h4>'
    + catLinks(["led-bulbs", "ice-panels", "smd-lights"]) + "</nav>"
    + '<nav class="foot-links" aria-label="Outdoor and more"><h4>Outdoor &amp; More</h4>'
    + catLinks(["flood-lights", "fan-rods"])
    + '<a href="#/catalogue">E-Catalogue 2026</a><a href="#/faq">FAQ</a></nav>'
    + '<div class="foot-contact"><h4>Contact Us</h4>'
    + SITE.contacts.map(function (c) {
        return "<div>" + esc(c.name) + ': <b><a href="https://wa.me/' + c.wa
          + '" target="_blank" rel="noopener">' + c.phone + "</a></b></div>";
      }).join("")
    + '<div>Email: <b><a href="mailto:' + SITE.email + '">' + SITE.email + "</a></b></div>"
    + "<div>Address: <b>" + esc(SITE.address) + "</b></div>"
    + "<div>Hours: <b>" + SITE.hours + "</b></div></div>"
    + "</div>"
    + '<div class="foot-base"><span>© 2026 MR Traders. All Rights Reserved.</span>'
    + "<span>LED Bulbs · Ice Panels · SMD Lights · Flood Lights · Fan Rods</span></div>"
    + "</div>";
}

/* ---------- shared sections ---------- */
function catalogueSection() {
  return '<section class="catalogue-band"><div class="wrap catalogue-grid">'
    + '<div class="catalogue-cover"><img src="assets/client/catalogue-cover.svg?v=20261217-45" '
    + 'alt="MR Traders E-Catalogue 2026 cover" loading="lazy"></div>'
    + "<div><p class=\"eyebrow\">E-Catalogue</p>"
    + '<h2 class="sec">MR Traders E-Catalogue 2026</h2>'
    + '<p class="lead">Browse the complete MR Lights range in one place: Signature and Glow SMD '
    + "downlights, high-lumen bulbs, IP66 flood lights, COB light, SMD Moon Light ice panels "
    + "and fan rods, with wattages and warranty details for every model.</p>"
    + '<div class="catalogue-actions">'
    + '<a class="btn btn-green" target="_blank" rel="noopener" href="'
    + waLink("Hello, please send me the MR Traders E-Catalogue 2026.") + '">'
    + WA_ICON + "Get the Catalogue on WhatsApp</a>"
    + '<a class="btn btn-outline" href="#/shop">Browse the Shop</a></div>'
    + '<p class="catalogue-note">We will send the full catalogue file to your WhatsApp right away.</p>'
    + "</div></div></section>";
}
function categoriesSection(detailed) {
  return '<section><div class="wrap center"><p class="eyebrow">Our Range</p>'
    + '<h2 class="sec">Explore Our Main Categories</h2>'
    + '<p class="lead">Five focused ranges, built with high-efficiency SMD chips, '
    + "power factor above 0.90 drivers and aluminium heat management.</p>"
    + '<div class="cat-grid" style="text-align:left">'
    + CATS.map(function (c) {
        var n = prodsInCat(c.id).length;
        return '<a class="cat-card" href="#/shop/' + c.id + '">'
          + '<div class="ph"><img src="' + c.img + '" alt="' + esc(c.name) + '" loading="lazy"></div>'
          + '<div class="body"><span class="eyebrow-sm">' + esc(c.eyebrow) + "</span>"
          + "<h3>" + esc(c.name) + "</h3>"
          + (detailed ? "<p>" + esc(c.blurb) + "</p>" : "")
          + '<p class="count">' + esc(c.range) + " · <span>" + n + (n === 1 ? " product" : " products")
          + "</span></p></div></a>";
      }).join("")
    + "</div></div></section>";
}
var ICONS = {
  chip: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 2v3H6a2 2 0 0 0-2 2v2H2v2h2v2H2v2h2v2a2 2 0 0 0 2 2h3v3h2v-3h2v3h2v-3h3a2 2 0 0 0 2-2v-2h2v-2h-2v-2h2V9h-2V7a2 2 0 0 0-2-2h-3V2h-2v3h-2V2H9zm0 7h6v6H9V9z"/></svg>',
  clock: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 5h-2v6l5.2 3.1 1-1.7-4.2-2.5V7z"/></svg>',
  shield: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l8 3v6c0 5-3.4 9.4-8 11-4.6-1.6-8-6-8-11V5l8-3zm-1.2 13.6l6-6-1.4-1.4-4.6 4.6-2.2-2.2-1.4 1.4 3.6 3.6z"/></svg>',
  bolt: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13 2L4.5 13.5H11L9.5 22 19 10h-6.5L13 2z"/></svg>',
  grid: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4h7v7H4V4zm9 0h7v7h-7V4zM4 13h7v7H4v-7zm9 0h7v7h-7v-7z"/></svg>',
  chat: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 3h16a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H8l-5 4V5a2 2 0 0 1 2-2zm3 5v2h10V8H7zm0 4v2h7v-2H7z"/></svg>',
  home: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l9 8h-3v9h-4v-6H10v6H6v-9H3l9-8z"/></svg>',
  medal: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a6 6 0 0 1 3.5 10.9L17 22l-5-2.6L7 22l1.5-9.1A6 6 0 0 1 12 2zm0 3a3 3 0 1 0 0 6 3 3 0 0 0 0-6z"/></svg>',
  phone: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 10.8a15.6 15.6 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.24 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.6a1 1 0 0 1-.25 1l-2.22 2.2z"/></svg>',
  mail: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zm9 7.4L4.2 7h15.6L12 12.4z"/></svg>',
  pin: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a7 7 0 0 1 7 7c0 5.2-7 13-7 13S5 14.2 5 9a7 7 0 0 1 7-7zm0 9.5A2.5 2.5 0 1 0 12 6.5a2.5 2.5 0 0 0 0 5z"/></svg>'
};
function advantagesSection() {
  var items = [
    [ICONS.chip, "High-Efficiency Drivers",
     "Every MR Lights product uses high-efficiency SMD chips with robust drivers at power factor above 0.90, for maximum brightness with minimal power consumption."],
    [ICONS.clock, "Tested, Long-Life Build",
     "Premium aluminium thermal housings keep the light cool and stable, with a lifespan of 25,000+ hours. Every bulb is tested before dispatch."],
    [ICONS.shield, "Warranty You Can Rely On",
     "The Signature SMD carries a 2-year warranty, and bulbs, ice panels, Glow SMD and COB carry 1 year. Flood lights carry 1 to 2 years by model."]
  ];
  return '<section style="padding-top:0"><div class="wrap center"><p class="eyebrow">Why MR Traders</p>'
    + '<h2 class="sec">Experience Exceptional Lighting Solutions</h2>'
    + '<div class="adv-grid" style="text-align:left">'
    + items.map(function (i) {
        return '<div class="adv-card"><div class="ic">' + i[0] + "</div><h3>" + i[1]
          + "</h3><p>" + i[2] + "</p></div>";
      }).join("")
    + "</div></div></section>";
}
function glowSection() {
  var shades = [
    ["warm", "3000K", "Warm White", "Cozy and relaxing light for living rooms and bedrooms."],
    ["neutral", "4000K", "Balanced White", "Neutral, natural light for kitchens, bathrooms and focus areas."],
    ["day", "6500K", "Bright White", "Crisp, task-focused light for workshops, shops and detailed work."]
  ];
  return '<section class="glow-band"><div class="wrap center"><p class="eyebrow">Light Colour Guide</p>'
    + '<h2 class="sec">Choose Your Glow: 3 Shades of Perfect Light</h2>'
    + '<div class="glow-grid" style="text-align:left">'
    + shades.map(function (s) {
        return '<div class="glow-card ' + s[0] + '"><div class="kelvin">' + s[1]
          + "</div><h3>" + s[2] + "</h3><p>" + s[3] + "</p></div>";
      }).join("")
    + "</div>"
    + '<p class="glow-note">Shade options vary by model. Please confirm availability for your '
    + "chosen product on WhatsApp before ordering.</p>"
    + "</div></section>";
}
function benefitsSection() {
  var items = [
    [ICONS.bolt, "Energy-Efficient", "More light for every watt you pay for."],
    [ICONS.grid, "Wide Product Range", "Bulbs, panels, downlights, flood lights and fan rods."],
    [ICONS.chat, "Easy WhatsApp Ordering", "Ask, confirm and order in one chat."],
    [ICONS.home, "Perfect for Any Setting", "Homes, shops, offices and outdoor spaces."],
    [ICONS.medal, "Trusted Quality", "Tested before dispatch, warranty on every light."]
  ];
  return '<section><div class="wrap center"><p class="eyebrow">The MR Traders Promise</p>'
    + '<h2 class="sec">Illuminate Every Space With Confidence</h2>'
    + '<div class="benefits">'
    + items.map(function (i) {
        return '<div class="benefit"><div class="ic">' + i[0] + "</div><h3>" + i[1]
          + "</h3><p>" + i[2] + "</p></div>";
      }).join("")
    + "</div></div></section>";
}
function solutionsSection() {
  var sols = [
    ["Residential", "Warm, even light for living rooms, bedrooms and kitchens.",
     "assets/client/ice-panel-24-front.svg?v=20261222", "#/shop/ice-panels"],
    ["Commercial", "Bright, reliable lighting for shops, offices and showrooms.",
     "assets/client/signature-7.svg", "#/shop/smd-lights"],
    ["Industrial & Outdoor", "Heavy duty IP66 flood lighting for facades, yards and grounds.",
     "assets/client/flood-200.svg", "#/shop/flood-lights"]
  ];
  return '<section style="padding-top:0"><div class="wrap center"><p class="eyebrow">Lighting Solutions</p>'
    + '<h2 class="sec">Lighting for Every Kind of Space</h2>'
    + '<div class="sol-grid" style="text-align:left">'
    + sols.map(function (s) {
        return '<a class="sol-card" href="' + s[3] + '"><img src="' + s[2] + '" alt="'
          + esc(s[0]) + ' lighting" loading="lazy"><span class="shade"></span>'
          + '<span class="body"><h3>' + s[0] + "</h3><p>" + s[1] + "</p>"
          + '<span class="go">Explore Collection <span>→</span></span></span></a>';
      }).join("")
    + "</div></div></section>";
}
function trustSection() {
  var stats = [
    ["16", "Products in the range"],
    ["5", "Product categories"],
    ["25,000+", "Hours of lifespan"],
    ["85~265V", "Stable voltage range"]
  ];
  return '<section class="trust-band"><div class="wrap center"><p class="eyebrow">Quality &amp; Assurance</p>'
    + '<h2 class="sec">Built Bright. Built to Last.</h2>'
    + '<p class="lead">High-efficiency SMD chips, power factor above 0.90 drivers and premium '
    + "aluminium housings in every product, tested before dispatch.</p>"
    + '<div class="stats" style="margin-top:40px">'
    + stats.map(function (s) {
        return '<div class="stat"><b>' + s[0] + "</b><span>" + s[1] + "</span></div>";
      }).join("")
    + "</div></div></section>";
}
function faqPreviewSection() {
  return '<section><div class="wrap center"><p class="eyebrow">FAQ</p>'
    + '<h2 class="sec">Frequently Asked Questions</h2>'
    + faqHTML(FAQS.slice(0, 4))
    + '<p style="margin-top:32px"><a class="btn btn-outline" href="#/faq">See All Questions</a></p>'
    + "</div></section>";
}

/* ---------- pages ---------- */
function pageHome() {
  var hero = byId("ice-24");
  return '<div class="hero"><div class="wrap hero-grid">'
    + '<div><p class="kicker">LED Lights in Lahore, Pakistan</p>'
    + "<h1>The Premium SMD Moon Light Ice Panel</h1>"
    + '<p class="sub">Soft, even ceiling light in 12W, 18W and 24W, from MR Traders, '
    + "Lahore's LED lighting supplier for homes, shops and outdoor spaces.</p>"
    + '<div class="hero-ctas">'
    + '<a class="btn btn-teal" href="#/product/' + hero.id + '">View Details</a>'
    + '<a class="btn btn-green" target="_blank" rel="noopener" href="'
    + waLink("Hello, I need the price of SMD Moon Light Ice Panel.") + '">'
    + WA_ICON + "Chat on WhatsApp</a></div>"
    + '<div class="hero-points">'
    + "<span><b>16</b> products</span>"
    + "<span><b>PF &gt; 0.90</b> drivers</span>"
    + "<span><b>25,000+</b> hours lifespan</span>"
    + "</div></div>"
    + '<div class="hero-showcase" id="heroShowcase">'
    + '<div class="showcase-top"><span class="showcase-badge">Real Products</span>'
    + '<span class="showcase-brand">MR Lights Range</span></div>'
    + '<div class="showcase-photo"><img id="heroPhoto" src="assets/client/flood-200.svg" '
    + 'alt="MR Flood Light real product photo"><span class="showcase-stock" id="heroBadge">In Stock</span></div>'
    + '<div class="hero-spec"><div class="hero-spec-main"><b id="heroModelName">MR Flood Light</b>'
    + '<span id="heroModelSpec">50W / 100W / 150W / 200W · IP66 · In Stock</span></div>'
    + '<div class="hero-spec-buy"><span class="price">Price on WhatsApp</span>'
    + '<a class="btn btn-green hero-add" id="heroWa" target="_blank" rel="noopener" href="'
    + waLink("Hello, I need the price of MR Flood Light.") + '">Chat on WhatsApp</a></div></div>'
    + '<div class="showcase-tabs" role="group" aria-label="Choose a product to view">'
    + [["0", "MR Flood Light"], ["1", "MR LED Bulb"], ["2", "Signature SMD"]].map(function (m) {
        return '<button class="showcase-tab" type="button" data-hero="' + m[0]
          + '" aria-pressed="' + (m[0] === "0") + '">' + m[1] + "</button>";
      }).join("")
    + "</div></div>"
    + "</div></div>"
    + catalogueSection()
    + categoriesSection(false)
    + advantagesSection()
    + glowSection()
    + benefitsSection()
    + solutionsSection()
    + '<section style="padding-top:0"><div class="wrap center"><p class="eyebrow">Shop MR Traders</p>'
    + '<h2 class="sec">Explore the Full Range</h2>'
    + '<p class="lead">Every product with its real photo. Hover any card to flip the image, '
    + "and chat on WhatsApp for your quote.</p>"
    + '<div class="prod-grid" style="text-align:left">'
    + PRODUCTS.map(prodCard).join("")
    + "</div></div></section>"
    + categoriesSection(true)
    + trustSection()
    + faqPreviewSection();
}
function pageShop(catId) {
  var active = catId && catById(catId) ? catId : "all";
  var list = active === "all" ? PRODUCTS : prodsInCat(active);
  var title = active === "all" ? "Shop All Products" : catById(active).name;
  var sub = active === "all"
    ? "The complete MR Traders range. Prices depend on quantity and project, so tap Chat on WhatsApp on any product for your quote."
    : catById(active).blurb + " Tap Chat on WhatsApp on any product for your quote.";
  return '<div class="page-hero"><div class="wrap">'
    + '<p class="crumb"><a href="#/">Home</a> / Shop</p>'
    + '<p class="eyebrow">MR Traders Shop</p><h1>' + esc(title) + "</h1>"
    + '<p class="lead">' + esc(sub) + "</p>"
    + '<div class="filter-row" role="group" aria-label="Filter products by category">'
    + '<button class="filter-btn" type="button" data-filter="all" aria-pressed="'
    + (active === "all") + '">All Products</button>'
    + CATS.map(function (c) {
        return '<button class="filter-btn" type="button" data-filter="' + c.id
          + '" aria-pressed="' + (active === c.id) + '">' + esc(c.name) + "</button>";
      }).join("")
    + "</div>"
    + '<p class="count-line" id="shopCount">Showing ' + list.length + " of "
    + PRODUCTS.length + " products</p>"
    + "</div></div>"
    + '<section style="padding-top:26px"><div class="wrap">'
    + '<div class="prod-grid" id="shopGrid" style="margin-top:0">'
    + list.map(prodCard).join("") + "</div>"
    + '<div class="quote-note"><div><h3>Need a bulk or dealer quote?</h3>'
    + "<p>We do not publish retail prices because pricing depends on quantity and project size. "
    + "Send us your product list on WhatsApp and we will reply with your best quote.</p></div>"
    + '<a class="btn btn-green" target="_blank" rel="noopener" href="'
    + waLink("Hello, I need a bulk quote from MR Traders.") + '">'
    + WA_ICON + "Get Your Personalized Quote</a></div>"
    + "</div></section>";
}
function pageProduct(id) {
  var p = byId(id);
  if (!p) return pageShop("all");
  var cat = catById(p.cat);
  var related = prodsInCat(p.cat).filter(function (x) { return x.id !== p.id; });
  if (related.length < 4) {
    related = related.concat(PRODUCTS.filter(function (x) {
      return x.cat !== p.cat && related.indexOf(x) === -1;
    }).slice(0, 4 - related.length));
  }
  return '<div class="page-hero"><div class="wrap">'
    + '<p class="crumb"><a href="#/">Home</a> / <a href="#/shop">Shop</a> / '
    + '<a href="#/shop/' + cat.id + '">' + esc(cat.name) + "</a></p>"
    + '<div class="pd-grid">'
    + '<div class="pd-visual"><span class="badge' + (p.badge === "New" ? " green" : "")
    + '">' + esc(p.badge) + "</span>"
    + '<div class="ph"><div class="flip-inner">'
    + '<img class="flip-front" src="' + p.img + '" alt="' + esc(p.name) + '">'
    + '<img class="flip-back" src="' + p.box + '" alt="' + esc(p.name) + ' back view">'
    + "</div></div>"
    + '<p class="flip-hint">Hover to flip the image</p></div>'
    + '<div class="pd-info"><p class="eyebrow">' + esc(cat.name) + "</p>"
    + "<h1>" + esc(p.name) + "</h1>"
    + '<p class="desc">' + esc(p.desc) + "</p>"
    + '<table class="spec-table"><tbody>'
    + p.specs.map(function (s) {
        return "<tr><td>" + esc(s[0]) + "</td><td>" + esc(s[1]) + "</td></tr>";
      }).join("")
    + "</tbody></table>"
    + '<div class="pd-actions">'
    + '<a class="btn btn-green" target="_blank" rel="noopener" href="'
    + waLink("Hello, I need the price of " + p.name + ".") + '">'
    + WA_ICON + "Get a Quote on WhatsApp</a>"
    + '<a class="btn btn-outline" href="#/shop/' + cat.id + '">More ' + esc(cat.name) + "</a>"
    + "</div>"
    + '<p class="pd-note">Pricing depends on quantity and project size, so we quote every '
    + "order personally on WhatsApp. Message us with your quantity and city for a fast reply.</p>"
    + "</div></div></div></div>"
    + '<section><div class="wrap center"><p class="eyebrow">Keep Exploring</p>'
    + '<h2 class="sec">You May Also Like</h2>'
    + '<div class="prod-grid" style="text-align:left">'
    + related.slice(0, 4).map(prodCard).join("")
    + "</div></div></section>";
}
function pageAbout() {
  return '<div class="page-hero"><div class="wrap"><p class="crumb"><a href="#/">Home</a> / About</p>'
    + '<p class="eyebrow">About MR Traders</p><h1>LED Lighting, Built on Quality</h1>'
    + '<p class="lead">MR Traders supplies premium commercial and residential LED lighting '
    + "from Lahore, Pakistan, for homes, shops, offices and outdoor spaces.</p></div></div>"
    + '<section><div class="wrap about-grid"><div>'
    + '<h2 class="sec">Factory &amp; Trading Solutions</h2>'
    + '<p class="lead">We specialise in high quality LED bulbs, downlights and outdoor lighting. '
    + "All MR Lights products are designed with high-efficiency SMD chips, robust power drivers "
    + "with power factor above 0.90, and premium aluminium thermal housings, for maximum "
    + "brightness, minimal power consumption and a long lifespan.</p>"
    + '<ul class="tick-list">'
    + "<li><span class=\"tick\">✓</span>25,000+ hours lifespan, tested before dispatch</li>"
    + "<li><span class=\"tick\">✓</span>Stable performance across 85~265V</li>"
    + "<li><span class=\"tick\">✓</span>Warranty on every light, up to 2 years on Signature SMD</li>"
    + "<li><span class=\"tick\">✓</span>Factory and wholesale enquiries welcome</li>"
    + "</ul>"
    + '<p style="margin-top:32px"><a class="btn btn-teal" href="#/shop">Explore the Range</a></p>'
    + "</div>"
    + '<div class="about-visual"><img src="assets/client/flood-200.svg" '
    + 'alt="MR Traders heavy duty flood light" loading="lazy"></div>'
    + "</div></section>"
    + advantagesSection()
    + trustSection();
}
function pageCatalogue() {
  return '<div class="page-hero"><div class="wrap"><p class="crumb"><a href="#/">Home</a> / Catalogue</p>'
    + '<p class="eyebrow">E-Catalogue</p><h1>MR Traders E-Catalogue 2026</h1>'
    + '<p class="lead">The complete product lineup in one file, ready to share with your '
    + "team, dealer or project buyer.</p></div></div>"
    + catalogueSection()
    + '<section><div class="wrap center"><p class="eyebrow">Inside the Catalogue</p>'
    + '<h2 class="sec">Complete Product Lineup</h2>'
    + '<div class="cat-grid" style="text-align:left">'
    + CATS.map(function (c) {
        return '<a class="cat-card" href="#/shop/' + c.id + '">'
          + '<div class="ph"><img src="' + c.img + '" alt="' + esc(c.name) + '" loading="lazy"></div>'
          + '<div class="body"><span class="eyebrow-sm">' + esc(c.eyebrow) + "</span>"
          + "<h3>" + esc(c.name) + "</h3><p>" + esc(c.blurb) + "</p>"
          + '<p class="count">' + esc(c.range) + "</p></div></a>";
      }).join("")
    + "</div></div></section>";
}
function pageFaq() {
  return '<div class="page-hero"><div class="wrap center">'
    + '<p class="crumb"><a href="#/">Home</a> / FAQ</p>'
    + '<p class="eyebrow">FAQ</p><h1>Frequently Asked Questions</h1>'
    + '<p class="lead">Everything buyers usually ask before ordering. '
    + "Still unsure? Message us on WhatsApp and we will guide you.</p></div></div>"
    + '<section style="padding-top:10px"><div class="wrap center">'
    + faqHTML(FAQS)
    + '<p style="margin-top:36px"><a class="btn btn-green" target="_blank" rel="noopener" href="'
    + waLink("Hello, I have a question about MR Traders products.") + '">'
    + WA_ICON + "Ask on WhatsApp</a></p>"
    + "</div></section>";
}
function pageContact() {
  var steps = [
    ["Browse the Products", "Pick the lights you need from the shop, with wattage and quantity in mind."],
    ["Tap the Green Button", "Chat on WhatsApp opens with the product name already written for you."],
    ["Share Your Details", "Tell us quantity and delivery city, and we reply with your personalized quote."]
  ];
  return '<div class="page-hero"><div class="wrap"><p class="crumb"><a href="#/">Home</a> / Contact</p>'
    + '<p class="eyebrow">Contact Us</p><h1>Get Your Personalized Quote</h1>'
    + '<p class="lead">Fill the form and send it on WhatsApp to <b>' + SITE.phone
    + "</b>, or reach us directly using the details below. Opening hours: " + SITE.hours + ".</p>"
    + '<div class="steps">'
    + steps.map(function (s, i) {
        return '<div class="step"><div class="num">' + (i + 1) + "</div><h3>" + s[0]
          + "</h3><p>" + s[1] + "</p></div>";
      }).join("")
    + "</div></div></div>"
    + '<section style="padding-top:20px"><div class="wrap contact-grid">'
    + '<div class="panel"><h3>Send Us a Message</h3>'
    + '<p class="sub">Your message opens in WhatsApp, ready to send to MR Traders.</p>'
    + '<form id="quoteForm" novalidate><div class="form-grid">'
    + '<div><label for="fName">Name *</label><input id="fName" autocomplete="name" placeholder="Your name"></div>'
    + '<div><label for="fPhone">Phone / WhatsApp *</label><input id="fPhone" autocomplete="tel" inputmode="tel" placeholder="Your number"></div>'
    + '<div class="full"><label for="fCity">City</label><input id="fCity" autocomplete="address-level2" placeholder="e.g. Lahore"></div>'
    + '<div class="full"><label for="fNotes">Message</label>'
    + '<textarea id="fNotes" rows="5" placeholder="Product, quantity, delivery city…"></textarea></div>'
    + "</div>"
    + '<div class="form-actions"><button class="btn btn-green" type="button" id="waQuote">'
    + WA_ICON + "Send on WhatsApp</button></div>"
    + '<div class="status" id="quoteStatus" aria-live="polite"></div>'
    + "</form></div>"
    + '<div class="panel"><h3>Visit or Call Us</h3>'
    + '<p class="sub">Factory and wholesale enquiries are welcome during opening hours.</p>'
    + '<div class="contact-lines">'
    + SITE.contacts.map(function (c) {
        return "<div><span class=\"ic\">" + ICONS.phone + "</span><div><b>" + esc(c.name)
          + '</b><span><a href="https://wa.me/' + c.wa + '" target="_blank" rel="noopener">'
          + c.phone + "</a> (call and WhatsApp)</span></div></div>";
      }).join("")
    + "<div><span class=\"ic\">" + ICONS.mail + "</span><div><b>Email</b><span>"
    + '<a href="mailto:' + SITE.email + '">' + SITE.email + "</a></span></div></div>"
    + "<div><span class=\"ic\">" + ICONS.pin + "</span><div><b>Address</b><span>"
    + esc(SITE.address) + "</span></div></div>"
    + "<div><span class=\"ic\">" + ICONS.clock + "</span><div><b>Opening Hours</b><span>"
    + SITE.hours + "</span></div></div>"
    + "</div>"
    + '<iframe class="contact-map" title="MR Traders location map" loading="lazy" '
    + 'referrerpolicy="no-referrer-when-downgrade" '
    + 'src="https://www.google.com/maps?q=31.558173,74.380785&z=15&output=embed"></iframe>'
    + '<p style="margin-top:14px"><a class="btn btn-outline" target="_blank" rel="noopener" '
    + 'href="https://www.google.com/maps?q=Canal+Road,+Naya+Pull,+Tajpura,+Lahore">'
    + "Open in Google Maps</a></p>"
    + "</div></div></section>";
}

/* ---------- router ---------- */
var PAGE_META = {
  "": "MR Traders | LED Lights in Lahore, Pakistan",
  "shop": "Shop | MR Traders LED Lights in Lahore, Pakistan",
  "about": "About | MR Traders LED Lights in Lahore, Pakistan",
  "catalogue": "E-Catalogue 2026 | MR Traders LED Lights",
  "faq": "FAQ | MR Traders LED Lights in Lahore, Pakistan",
  "contact": "Contact | MR Traders LED Lights in Lahore, Pakistan"
};
/* Older links from the previous design land on the matching new page. */
var LEGACY = {
  "products": "#/shop", "specifications": "#/about", "why-us": "#/about",
  "catalogs": "#/catalogue", "applications": "#/shop", "warranty": "#/faq",
  "clients": "#/about", "oem": "#/contact", "certifications": "#/about",
  "careers": "#/contact", "go-green": "#/about", "projects": "#/about",
  "blog": "#/faq", "press": "#/about", "compare": "#/shop"
};

/* ---------- 3D-feel motion: subtle tilt on fine pointers only ---------- */
function motionOK() {
  return !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    && window.matchMedia("(hover: hover) and (pointer: fine)").matches;
}
function addTilt(node, max, lift) {
  if (!node || node.dataset.tiltBound) return;
  node.dataset.tiltBound = "1";
  var raf = null;
  node.addEventListener("pointermove", function (e) {
    if (e.pointerType && e.pointerType !== "mouse") return;
    var r = node.getBoundingClientRect();
    if (!r.width || !r.height) return;
    var x = (e.clientX - r.left) / r.width;
    var y = (e.clientY - r.top) / r.height;
    node.style.setProperty("--mx", (x * 100) + "%");
    node.style.setProperty("--my", (y * 100) + "%");
    if (raf) cancelAnimationFrame(raf);
    raf = requestAnimationFrame(function () {
      node.style.transform = "perspective(1100px) rotateX(" + ((0.5 - y) * max).toFixed(2)
        + "deg) rotateY(" + ((x - 0.5) * max).toFixed(2) + "deg) translateY(-" + lift + "px)";
    });
  });
  node.addEventListener("pointerleave", function () {
    if (raf) cancelAnimationFrame(raf);
    node.style.transform = "";
  });
}
function initTilt(scope) {
  if (!motionOK() || !scope || !scope.querySelectorAll) return;
  var hero = scope.querySelector ? scope.querySelector("#heroShowcase") : null;
  if (hero) addTilt(hero, 7, 4);
  scope.querySelectorAll(".prod,.cat-card").forEach(function (n) { addTilt(n, 6, 9); });
  scope.querySelectorAll(".adv-card,.sol-card,.glow-card,.benefit,.stat").forEach(function (n) { addTilt(n, 3.5, 6); });
}
/* ---------- full animated: headline words + count-up numbers ---------- */
function reducedMotionPref() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function splitHeadlines() {
  if (reducedMotionPref()) return;
  document.querySelectorAll(".hero h1,.page-hero h1").forEach(function (h) {
    if (h.dataset.split) return;
    h.dataset.split = "1";
    var words = h.textContent.trim().split(/\s+/);
    h.innerHTML = words.map(function (w, i) {
      return '<span class="w" style="animation-delay:' + (i * 90) + 'ms">' + esc(w) + "</span>";
    }).join(" ");
  });
}
function countUp(node) {
  var finalText = node.textContent.trim();
  var m = finalText.match(/^(PF > )?([\d,]+(?:\.\d+)?)(\+?)$/);
  if (!m || reducedMotionPref()) return;
  var prefix = m[1] || "", suffix = m[3] || "";
  var target = parseFloat(m[2].replace(/,/g, ""));
  var decimals = (m[2].split(".")[1] || "").length;
  var grouped = m[2].indexOf(",") > -1;
  var start = null, dur = 1400;
  function fmt(v) {
    var s = v.toFixed(decimals);
    if (grouped) s = Number(s).toLocaleString("en-US");
    return prefix + s + suffix;
  }
  function step(ts) {
    if (!node.isConnected) return;
    if (!start) start = ts;
    var t = Math.min((ts - start) / dur, 1);
    var eased = 1 - Math.pow(1 - t, 3);
    node.textContent = t >= 1 ? finalText : fmt(target * eased);
    if (t < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}
function initCountUps() {
  var nodes = document.querySelectorAll(".stat b,.hero-points b");
  if (!nodes.length) return;
  if (reducedMotionPref() || !("IntersectionObserver" in window)) return;
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (e.isIntersecting) { countUp(e.target); io.unobserve(e.target); }
    });
  }, { threshold: 0.35 });
  nodes.forEach(function (n) { io.observe(n); });
}

function render() {
  var hash = location.hash.replace(/^#\/?/, "");
  var parts = hash.split("/").filter(Boolean);
  var top = parts[0] || "";
  if (LEGACY[top]) { location.replace(LEGACY[top]); return; }
  var html, title;
  if (top === "shop") {
    html = pageShop(parts[1]);
    title = parts[1] && catById(parts[1])
      ? catById(parts[1]).name + " | MR Traders LED Lights"
      : PAGE_META.shop;
  } else if (top === "product" && parts[1]) {
    html = pageProduct(parts[1]);
    var p = byId(parts[1]);
    title = p ? p.name + " | MR Traders LED Lights" : PAGE_META.shop;
    top = "shop";
  } else if (top === "about") { html = pageAbout(); title = PAGE_META.about; }
  else if (top === "catalogue") { html = pageCatalogue(); title = PAGE_META.catalogue; }
  else if (top === "faq") { html = pageFaq(); title = PAGE_META.faq; }
  else if (top === "contact") { html = pageContact(); title = PAGE_META.contact; }
  else { html = pageHome(); title = PAGE_META[""]; top = ""; }
  document.title = title;
  var og = document.querySelector('meta[property="og:title"]');
  if (og) og.setAttribute("content", title);
  renderChrome(top);
  el("app").innerHTML = html;
  window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  var appEl = el("app");
  appEl.classList.remove("page-enter");
  void appEl.offsetWidth;
  appEl.classList.add("page-enter");
  initPage();
  initTilt(document);
  splitHeadlines();
  initCountUps();
  try {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target);
          setTimeout(function () { e.target.classList.remove("reveal", "in");
            e.target.style.transitionDelay = ""; }, 1500); }
      });
    }, { threshold: 0.08 });
    document.querySelectorAll("section,.prod,.cat-card,.adv-card,.benefit,.sol-card,.stat,.step,.glow-card,.panel,.quote-note,.catalogue-cover")
      .forEach(function (n) {
        n.classList.add("reveal");
        var sib = n.parentElement ? Array.prototype.indexOf.call(n.parentElement.children, n) : 0;
        n.style.transitionDelay = (Math.min(sib, 7) * 85) + "ms";
        io.observe(n);
      });
  } catch (e) {}
}
function initPage() {
  /* real product showcase (home hero): tabs + gentle auto-rotate */
  var showcase = el("heroShowcase");
  if (showcase) {
    var HERO_PRODUCTS = [
      { name: "MR Flood Light", spec: "50W / 100W / 150W / 200W · IP66 · In Stock",
        img: "assets/client/flood-200.svg", badge: "In Stock" },
      { name: "MR LED Bulb", spec: "13W / 20W / 30W / 40W / 50W · E27/B22 · In Stock",
        img: "assets/client/bulb-50.svg", badge: "In Stock" },
      { name: "Signature SMD", spec: "7W · 595 lumens · 2 Year Warranty",
        img: "assets/client/signature-7.svg", badge: "2-Year Warranty" }
    ];
    HERO_PRODUCTS.forEach(function (p) { var i = new Image(); i.src = p.img; });
    var heroIdx = 0, heroTimer = null, heroPaused = false;
    var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var showHero = function (idx) {
      heroIdx = idx;
      var p = HERO_PRODUCTS[idx];
      document.querySelectorAll("[data-hero]").forEach(function (b) {
        b.setAttribute("aria-pressed", b.getAttribute("data-hero") === String(idx) ? "true" : "false");
      });
      var photo = el("heroPhoto");
      var swap = function () {
        if (!photo || !photo.isConnected) return;
        photo.src = p.img;
        photo.alt = p.name + " real product photo";
        el("heroModelName").textContent = p.name;
        el("heroModelSpec").textContent = p.spec;
        var hb = el("heroBadge");
        hb.textContent = p.badge;
        hb.style.animation = "none"; void hb.offsetWidth; hb.style.animation = "";
        el("heroWa").href = waLink("Hello, I need the price of " + p.name + ".");
        photo.classList.remove("switching");
      };
      if (reducedMotion || !photo) { swap(); return; }
      photo.classList.add("switching");
      setTimeout(swap, 300);
    };
    var startAuto = function () {
      if (reducedMotion || heroTimer) return;
      heroTimer = setInterval(function () {
        if (!showcase.isConnected) { clearInterval(heroTimer); heroTimer = null; return; }
        if (!heroPaused && !document.hidden) showHero((heroIdx + 1) % HERO_PRODUCTS.length);
      }, 4200);
    };
    document.querySelectorAll("[data-hero]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        showHero(+btn.getAttribute("data-hero"));
        if (heroTimer) { clearInterval(heroTimer); heroTimer = null; }
        startAuto();
      });
    });
    showcase.addEventListener("mouseenter", function () { heroPaused = true; });
    showcase.addEventListener("mouseleave", function () { heroPaused = false; });
    showcase.addEventListener("focusin", function () { heroPaused = true; });
    showcase.addEventListener("focusout", function () { heroPaused = false; });
    startAuto();
  }
  /* shop category filter */
  document.querySelectorAll("[data-filter]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var id = btn.getAttribute("data-filter");
      document.querySelectorAll("[data-filter]").forEach(function (b) {
        b.setAttribute("aria-pressed", b === btn ? "true" : "false");
      });
      var list = id === "all" ? PRODUCTS : prodsInCat(id);
      el("shopGrid").innerHTML = list.map(prodCard).join("");
      el("shopGrid").querySelectorAll(".prod").forEach(function (n, i) {
        n.classList.add("card-pop");
        n.style.animationDelay = (i % 8) * 65 + "ms";
      });
      initTilt(el("shopGrid"));
      el("shopCount").textContent = "Showing " + list.length + " of "
        + PRODUCTS.length + " products";
      var target = id === "all" ? "#/shop" : "#/shop/" + id;
      if (location.hash !== target) {
        history.replaceState(null, "", target);
      }
    });
  });
  /* contact form to WhatsApp */
  var waBtn = el("waQuote");
  if (waBtn) {
    waBtn.addEventListener("click", function () {
      var st = el("quoteStatus");
      var name = el("fName").value.trim(), phone = el("fPhone").value.trim();
      if (!name || !phone) {
        st.textContent = "Please add your name and phone so MR Traders can reply.";
        st.className = "status err";
        return;
      }
      var lines = ["MR Traders — Quote Request", "--------------------------",
        "Name: " + name, "Phone: " + phone,
        "City: " + (el("fCity").value.trim() || "-"),
        "Message: " + (el("fNotes").value.trim() || "-")];
      window.open(waLink(lines.join("\n")), "_blank", "noopener");
      st.textContent = "Opening WhatsApp with your message ready to send.";
      st.className = "status ok";
    });
  }
}
window.addEventListener("hashchange", render);

/* ---------- back to top ---------- */
(function () {
  var btn = el("toTop");
  if (!btn) return;
  window.addEventListener("scroll", function () {
    btn.classList.toggle("show", window.scrollY > 600);
  }, { passive: true });
  btn.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
})();

/* ---------- Ask MR Traders assistant ---------- */
(function () {
  var ANSWERS = [
    ["Prices", "Prices depend on quantity and project, so we quote on WhatsApp. Please message "
      + SITE.contactName + " on " + SITE.phone + " with the product and quantity."],
    ["Products", "We supply LED bulbs 13W to 50W, SMD Moon Light ice panels 12W to 24W, "
      + "Signature and Glow SMD 7W, COB light 5W, IP66 flood lights 50W to 200W, "
      + "and fan rods 15 to 120 inch. See the Shop page for full details."],
    ["Warranty", "Signature SMD carries a 2-year warranty. Bulbs, ice panels, Glow SMD and "
      + "COB carry 1 year. Flood lights carry 1 to 2 years depending on the model."],
    ["Catalogue", "Tap Catalogue in the menu and press the green button. "
      + "We will send the MR Traders E-Catalogue 2026 to your WhatsApp."],
    ["Bulk / dealer order", "Factory and wholesale enquiries are welcome. Send your product "
      + "list and quantities on WhatsApp: " + SITE.phone + "."],
    ["Contact", SITE.contactName + ": " + SITE.phone + "\nEmail: " + SITE.email
      + "\nAddress: " + SITE.address + "\nHours: " + SITE.hours]
  ];
  function bubble(text, me) {
    var b = document.createElement("div");
    b.className = "chat-msg" + (me ? " me" : "");
    b.textContent = text;
    el("chatBody").appendChild(b);
    el("chatBody").scrollTop = el("chatBody").scrollHeight;
  }
  function openChat() {
    var p = el("chatPanel");
    p.hidden = false;
    el("chatFloat").setAttribute("aria-expanded", "true");
    if (!el("chatBody").children.length) {
      bubble("Hello! I am the MR Traders assistant. Ask me about products, warranty, "
        + "the catalogue or bulk orders.");
      el("chatQuick").innerHTML = ANSWERS.map(function (a, i) {
        return '<button type="button" data-chat-q="' + i + '">' + a[0] + "</button>";
      }).join("")
        + '<a href="' + waLink("Hello, I need MR Traders product details.")
        + '" target="_blank" rel="noopener">Chat on WhatsApp</a>';
    }
  }
  function sendChat() {
    var inp = el("chatText"), text = inp.value.trim();
    if (!text) return;
    bubble(text, true);
    inp.value = "";
    var low = text.toLowerCase(), found = null;
    var keys = [["price", "Prices"], ["rate", "Prices"], ["cost", "Prices"],
      ["product", "Products"], ["bulb", "Products"], ["panel", "Products"],
      ["flood", "Products"], ["fan rod", "Products"],
      ["warranty", "Warranty"], ["guarantee", "Warranty"],
      ["catalog", "Catalogue"], ["bulk", "Bulk / dealer order"],
      ["dealer", "Bulk / dealer order"], ["wholesale", "Bulk / dealer order"],
      ["contact", "Contact"], ["number", "Contact"], ["address", "Contact"],
      ["lahore", "Contact"], ["hours", "Contact"], ["timing", "Contact"]];
    for (var i = 0; i < keys.length; i++) {
      if (low.indexOf(keys[i][0]) > -1) {
        found = ANSWERS.filter(function (a) { return a[0] === keys[i][1]; })[0];
        break;
      }
    }
    setTimeout(function () {
      bubble(found ? found[1]
        : "I will confirm this on WhatsApp. Please message " + SITE.contactName
          + " (" + SITE.phone + ") using the green button below.");
    }, 250);
  }
  document.addEventListener("keydown", function (e) {
    if (e.key === "Enter" && document.activeElement
      && document.activeElement.id === "chatText") sendChat();
  });
  document.addEventListener("click", function (e) {
    if (e.target.closest && e.target.closest("#chatFloat")) {
      var p = el("chatPanel");
      if (p.hidden) openChat();
      else { p.hidden = true; el("chatFloat").setAttribute("aria-expanded", "false"); }
      return;
    }
    if (e.target.closest && e.target.closest("#chatClose")) {
      el("chatPanel").hidden = true;
      el("chatFloat").setAttribute("aria-expanded", "false");
      return;
    }
    if (e.target.closest && e.target.closest("#chatSend")) { sendChat(); return; }
    var q = e.target.closest ? e.target.closest("[data-chat-q]") : null;
    if (q) {
      var a = ANSWERS[+q.getAttribute("data-chat-q")];
      bubble(a[0], true);
      setTimeout(function () { bubble(a[1]); }, 250);
    }
  });
})();

render();
