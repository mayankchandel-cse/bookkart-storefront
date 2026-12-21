"use strict";
/* BookKart — storefront + service booking. Vanilla JS, localStorage state. */

/* ---------------- catalogue data ---------------- */
const CATEGORIES = [
  { name: "Electronics", blurb: "Audio, wearables & more", color: "#2563eb",
    icon: '<rect x="7" y="3" width="10" height="18" rx="2"/><path d="M11 18h2"/>' },
  { name: "Home & Kitchen", blurb: "Appliances for every home", color: "#c2541f",
    icon: '<path d="M4 11 12 4l8 7"/><path d="M6 10v10h12V10"/><path d="M10 20v-5h4v5"/>' },
  { name: "Fashion", blurb: "Everyday styles, honest prices", color: "#9333a6",
    icon: '<path d="M8 4 3 8l3 3 2-1v10h8V10l2 1 3-3-5-4a4 4 0 0 1-8 0Z"/>' },
  { name: "Beauty & Care", blurb: "Skin, hair & grooming", color: "#d6457a",
    icon: '<path d="M12 3c3 4 6 7.2 6 10.5A6 6 0 0 1 6 13.5C6 10.2 9 7 12 3Z"/>' },
  { name: "Fitness", blurb: "Train at home, stay consistent", color: "#0e7c6b",
    icon: '<path d="M6.5 6.5v11M17.5 6.5v11M3.5 9v6M20.5 9v6M6.5 12h11"/>' },
];

const PRODUCTS = [
  { id:"p1", name:"AuraSound Pro Wireless Earbuds with 45h Case", cat:"Electronics", price:2499, mrp:4999, rating:4.5, reviews:12847, stock:142, tag:"Bestseller", hue:["#1d4ed8","#38bdf8"], glyph:"AS",
    desc:"Bluetooth 5.3 earbuds with 11mm drivers, ENC clear-call mics and a 45-hour charging case. IPX5 sweat resistance, 10-minute quick charge for 3 hours of playback, and low-latency gaming mode.",
    specs:{Battery:"45 hours with case",Driver:"11mm dynamic",Bluetooth:"5.3, 15m range",Warranty:"1 year"}} ,
  { id:"p2", name:"PulseFit AMOLED Smartwatch — BT Calling, SpO2", cat:"Electronics", price:3999, mrp:8999, rating:4.4, reviews:8932, stock:87, tag:"56% off", hue:["#312e81","#7c6cf0"], glyph:"PF",
    desc:"1.43-inch AMOLED always-on display, Bluetooth calling, SpO2 and heart-rate tracking, 120+ sport modes and 7-day battery. Metal body with 5ATM water resistance.",
    specs:{Display:'1.43" AMOLED',Battery:"Up to 7 days",Sensors:"HR, SpO2, sleep",Warranty:"1 year"}} ,
  { id:"p3", name:"VoltCore 20000mAh 22.5W Fast Power Bank", cat:"Electronics", price:1299, mrp:2999, rating:4.6, reviews:21456, stock:320, tag:"Bestseller", hue:["#0f766e","#2dd4bf"], glyph:"VC",
    desc:"22.5W two-way fast charging with Type-C PD, charges three devices at once and refills itself in about 4 hours. Smart IC protection against overcharge and short circuits.",
    specs:{Capacity:"20000mAh",Output:"22.5W PD + QC",Ports:"2× USB, 1× Type-C",Warranty:"6 months"}} ,
  { id:"p4", name:"EchoNest Smart Speaker with Voice Assistant", cat:"Electronics", price:3499, mrp:5999, rating:4.3, reviews:5621, stock:64, tag:"", hue:["#7c2d12","#f59e0b"], glyph:"EN",
    desc:"Room-filling 360° sound, voice control for music, timers and smart-home devices, and multi-room pairing. Works with Hindi and English voice commands.",
    specs:{Output:"15W, 360°",Connectivity:"Wi-Fi, Bluetooth",Assistant:"Hindi + English",Warranty:"1 year"}} ,
  { id:"p5", name:"TurboBlend 750W Mixer Grinder, 3 Jars", cat:"Home & Kitchen", price:3299, mrp:6495, rating:4.5, reviews:15230, stock:98, tag:"Bestseller", hue:["#9a3412","#fb923c"], glyph:"TB",
    desc:"750W copper motor with 3 stainless jars for chutneys, masalas and juices. 3-speed control with pulse, overload protection and a 2-year motor warranty — built for Indian kitchens.",
    specs:{Motor:"750W copper",Jars:"3 stainless steel",Speeds:"3 + pulse",Warranty:"2 years (motor)"}} ,
  { id:"p6", name:"AirCrisp 5.5L Digital Air Fryer, 8 Presets", cat:"Home & Kitchen", price:5499, mrp:11995, rating:4.4, reviews:7845, stock:53, tag:"54% off", hue:["#831843","#f472b6"], glyph:"AC",
    desc:"Cook samosas, fries and tandoori with up to 85% less oil. 5.5L family-size basket, 8 one-touch presets, digital display and auto shut-off with cool-touch handle.",
    specs:{Capacity:"5.5 litres",Presets:"8 programs",Power:"1500W",Warranty:"1 year"}} ,
  { id:"p7", name:"SteelCraft Tri-Ply Kadhai with Glass Lid, 2.5L", cat:"Home & Kitchen", price:1599, mrp:3200, rating:4.7, reviews:4210, stock:176, tag:"", hue:["#374151","#9ca3af"], glyph:"SC",
    desc:"Tri-ply stainless steel with an aluminium core for even heating — no hot spots, less oil. Induction and gas compatible, riveted stay-cool handles, tempered glass lid included.",
    specs:{Capacity:"2.5 litres",Material:"Tri-ply steel",Compatible:"Gas + induction",Warranty:"5 years"}} ,
  { id:"p8", name:"LumaGlow Rechargeable LED Table Lamp", cat:"Home & Kitchen", price:899, mrp:1999, rating:4.2, reviews:3108, stock:240, tag:"", hue:["#a16207","#facc15"], glyph:"LG",
    desc:"Three colour temperatures, stepless dimming and a 4000mAh battery that lasts up to 24 hours on low. Flexible gooseneck, touch controls and USB-C charging — a study-desk essential.",
    specs:{Battery:"4000mAh, up to 24h",Modes:"3 colour temps",Charging:"USB-C",Warranty:"6 months"}} ,
  { id:"p9", name:"UrbanThread Cotton Crew-Neck T-Shirt, Pack of 3", cat:"Fashion", price:999, mrp:2397, rating:4.3, reviews:18934, stock:410, tag:"Value pack", hue:["#065f46","#34d399"], glyph:"UT",
    desc:"240 GSM combed cotton tees in black, white and olive. Pre-shrunk, bio-washed for softness, with reinforced stitching that survives weekly washes. Sizes S to XXL.",
    specs:{Fabric:"100% combed cotton",Fit:"Regular",Pack:"3 colours",Sizes:"S – XXL"}} ,
  { id:"p10", name:"StrideX Running Shoes — Breathable Knit", cat:"Fashion", price:2199, mrp:4999, rating:4.4, reviews:6720, stock:129, tag:"", hue:["#1e3a8a","#60a5fa"], glyph:"SX",
    desc:"Featherlight knit upper with responsive EVA cushioning and a grippy rubber outsole. Built for daily 5K runs and all-day comfort on your feet. UK sizes 6–11.",
    specs:{Upper:"Breathable knit",Sole:"EVA + rubber",Weight:"260g (UK 9)",Sizes:"UK 6 – 11"}} ,
  { id:"p11", name:"DenimCo Slim-Fit Stretch Jeans", cat:"Fashion", price:1499, mrp:3499, rating:4.2, reviews:5432, stock:203, tag:"", hue:["#172554","#3b82f6"], glyph:"DC",
    desc:"Mid-rise slim jeans in 98% cotton with 2% elastane for easy movement. Fade-resistant indigo wash, five-pocket styling and a fit that works from office Fridays to weekends.",
    specs:{Fabric:"98% cotton, 2% elastane",Fit:"Slim, mid-rise",Wash:"Indigo, fade-resistant",Sizes:"28 – 38"}} ,
  { id:"p12", name:"GlowKart Vitamin C Face Serum, 30ml", cat:"Beauty & Care", price:549, mrp:1099, rating:4.4, reviews:26781, stock:365, tag:"Bestseller", hue:["#9d174d","#fb7185"], glyph:"GK",
    desc:"15% vitamin C with hyaluronic acid and vitamin E for visibly brighter, even-toned skin in 4 weeks. Lightweight, non-sticky, dermatologically tested for all skin types.",
    specs:{"Key actives":"15% Vit C, HA, Vit E",Volume:"30ml","Skin type":"All types","Shelf life":"24 months"}} ,
  { id:"p13", name:"TrimPro Rechargeable Beard Trimmer, 90min Runtime", cat:"Beauty & Care", price:1199, mrp:2499, rating:4.5, reviews:11240, stock:154, tag:"", hue:["#111827","#6b7280"], glyph:"TP",
    desc:"Self-sharpening stainless blades, 20 length settings from 0.5–10mm and a 90-minute cordless runtime. Fully washable head, USB charging and travel lock.",
    specs:{Runtime:"90 minutes",Settings:"20 lengths",Blade:"Self-sharpening steel",Warranty:"1 year"}} ,
  { id:"p14", name:"HerbRoot Ayurvedic Hair Oil with Bhringraj, 200ml", cat:"Beauty & Care", price:399, mrp:699, rating:4.3, reviews:9876, stock:290, tag:"", hue:["#365314","#84cc16"], glyph:"HR",
    desc:"Cold-pressed coconut and sesame oils infused with bhringraj, amla and brahmi to reduce hair fall and nourish the scalp. No mineral oil, no parabens, no artificial fragrance.",
    specs:{Volume:"200ml","Key herbs":"Bhringraj, amla, brahmi","Free from":"Mineral oil, parabens","Shelf life":"24 months"}} ,
  { id:"p15", name:"FlexBand Resistance Bands Set of 5 with Handles", cat:"Fitness", price:799, mrp:1799, rating:4.6, reviews:13452, stock:278, tag:"Value pack", hue:["#7f1d1d","#ef4444"], glyph:"FB",
    desc:"Five stackable bands from 10–50 lbs with cushioned handles, ankle straps and a door anchor. A full-body home gym that fits in a drawer, with a printed workout guide.",
    specs:{Resistance:"10–50 lbs, stackable",Includes:"Handles, straps, anchor",Material:"Natural latex",Guide:"Printed chart included"}} ,
  { id:"p16", name:"CoreMat Anti-Skid Yoga Mat, 6mm Extra Thick", cat:"Fitness", price:699, mrp:1499, rating:4.5, reviews:8765, stock:197, tag:"", hue:["#4c1d95","#a78bfa"], glyph:"CM",
    desc:"6mm cushioning that is kind to knees and elbows, with a textured anti-skid surface on both sides. Sweat-resistant, easy to wipe clean, carry strap included.",
    specs:{Thickness:"6mm",Size:"183 × 61 cm",Material:"TPE, latex-free",Includes:"Carry strap"}} ,
];

const SERVICES = [
  { id:"s1", name:"Home Deep Cleaning", cat:"Cleaning", price:2499, mrp:3999, rating:4.8, reviews:3241, duration:"4–5 hours", hue:["#0e7490","#22d3ee"], glyph:"HC",
    desc:"Kitchen degreasing, bathroom descaling, floor scrubbing, window and fan cleaning by a trained 2-person team with eco-friendly chemicals and machines.",
    includes:["Kitchen & chimney degreasing","Bathroom descaling","Machine floor scrubbing","Windows, fans & fixtures"] },
  { id:"s2", name:"Salon at Home — Haircut & Grooming", cat:"Salon", price:799, mrp:1299, rating:4.7, reviews:5108, duration:"60–90 mins", hue:["#9d174d","#f9a8d4"], glyph:"SH",
    desc:"Certified stylist at your doorstep with single-use kits: haircut, beard styling, de-tan and cleanup. Salon hygiene, zero travel, transparent per-service pricing.",
    includes:["Haircut by certified stylist","Beard trim & styling","De-tan / cleanup","Single-use hygiene kit"] },
  { id:"s3", name:"AC Service & Repair", cat:"Appliance Repair", price:599, mrp:999, rating:4.6, reviews:2890, duration:"60 mins", hue:["#1d4ed8","#93c5fd"], glyph:"AC",
    desc:"Foam-jet deep service for split and window ACs: filter and coil cleaning, drain flush, gas-pressure check and cooling test. 30-day service warranty included.",
    includes:["Foam-jet coil cleaning","Filter & drain flush","Gas pressure check","30-day warranty"] },
  { id:"s4", name:"Plumbing — Leak & Fitting Repair", cat:"Home Repair", price:449, mrp:749, rating:4.7, reviews:1965, duration:"45–60 mins", hue:["#155e75","#38bdf8"], glyph:"PL",
    desc:"Verified plumbers for leaks, blockages, tap and flush repairs and new fittings. Upfront inspection fee adjusted in the final bill, spare parts at MRP.",
    includes:["Leak & blockage repair","Tap, flush & fitting work","Genuine spares at MRP","30-day workmanship warranty"] },
  { id:"s5", name:"Electrician — Wiring & Fixtures", cat:"Home Repair", price:399, mrp:649, rating:4.6, reviews:2214, duration:"45 mins", hue:["#a16207","#fde047"], glyph:"EL",
    desc:"Licensed electricians for switchboards, lights, fans, MCB trips and inverter wiring. Safety-checked tools, transparent rate card, no hidden charges.",
    includes:["Switch, light & fan work","MCB / fuse troubleshooting","Inverter & wiring checks","Safety-tested tools"] },
  { id:"s6", name:"Pest Control — Cockroach & Ants", cat:"Pest Control", price:1299, mrp:2199, rating:4.5, reviews:1432, duration:"60–90 mins", hue:["#365314","#a3e635"], glyph:"PC",
    desc:"Odourless gel and spray treatment for cockroaches, ants and spiders, safe for kids and pets after 2 hours. Includes a 90-day protection warranty with free re-service.",
    includes:["Gel + spray treatment","Kitchen & bathroom focus","Kid & pet safe (2h)","90-day warranty"] },
];

const REVIEW_POOL = [
  { name:"Priya Sharma", city:"Delhi", stars:5, when:"2 weeks ago", text:"Exactly as described and delivery was two days early. Quality feels a step above what I expected at this price." },
  { name:"Rahul Verma", city:"Lucknow", stars:5, when:"1 month ago", text:"Been using it daily for a month now, zero complaints. Packaging was solid and the product feels built to last." },
  { name:"Ananya Iyer", city:"Bengaluru", stars:4, when:"3 weeks ago", text:"Very happy overall. Took one star off because I wish there were more colour options, but performance is great." },
  { name:"Vikram Singh", city:"Jaipur", stars:5, when:"5 days ago", text:"Second time ordering from BookKart and again a smooth experience. Genuine product, proper bill, quick support." },
  { name:"Sneha Patil", city:"Pune", stars:4, when:"2 months ago", text:"Good value for money. Does the job well and looks premium. Would recommend waiting for a sale to grab it cheaper." },
  { name:"Arjun Mehta", city:"Ahmedabad", stars:5, when:"1 week ago", text:"Compared across three sites before buying — best price here with the promo code. Works flawlessly so far." },
];

const PROMO = { code:"BOOKKART10", pct:10, cap:500 };
const FREE_SHIP_ABOVE = 999, DELIVERY_FEE = 79, GST_RATE = 0.18;

/* ---------------- state ---------------- */
const store = {
  read(key, fallback){ try{ const v = localStorage.getItem("bookkart_"+key); return v ? JSON.parse(v) : fallback; }catch(e){ return fallback; } },
  write(key, value){ try{ localStorage.setItem("bookkart_"+key, JSON.stringify(value)); }catch(e){} },
};
let cart = store.read("cart", []);                 // [{id, qty}]
let wishlist = store.read("wishlist", []);         // [id]
let userOrders = store.read("orders", []);
let userBookings = store.read("bookings", []);
let productState = store.read("productState", {}); // id -> {active, stock}
let orderStatus = store.read("orderStatus", {});   // orderId -> status
let bookingStatus = store.read("bookingStatus", {});
let appliedPromo = store.read("promo", null);

function productById(id){ return PRODUCTS.find(p => p.id === id); }
function serviceById(id){ return SERVICES.find(s => s.id === id); }
function isActive(p){ const s = productState[p.id]; return !s || s.active !== false; }
function stockOf(p){ const s = productState[p.id]; return s && typeof s.stock === "number" ? s.stock : p.stock; }
function saveCart(){ store.write("cart", cart); updateBadges(); }
function cartCount(){ return cart.reduce((n,l) => n + l.qty, 0); }

/* seeded admin data (relative dates so it always looks current) */
function daysAgo(n){ const d = new Date(); d.setDate(d.getDate()-n); return d.toISOString(); }
const SEED_ORDERS = [
  { id:"BK-2026-8412", customer:"Priya Sharma", city:"Delhi", items:"AuraSound Pro Earbuds ×1, GlowKart Serum ×2", total:3597, payment:"UPI", status:"Delivered", date:daysAgo(6) },
  { id:"BK-2026-8427", customer:"Rahul Verma", city:"Lucknow", items:"TurboBlend Mixer Grinder ×1", total:3299, payment:"Card", status:"Delivered", date:daysAgo(5) },
  { id:"BK-2026-8451", customer:"Ananya Iyer", city:"Bengaluru", items:"PulseFit Smartwatch ×1, FlexBand Set ×1", total:4798, payment:"UPI", status:"Shipped", date:daysAgo(3) },
  { id:"BK-2026-8468", customer:"Vikram Singh", city:"Jaipur", items:"StrideX Running Shoes ×1", total:2199, payment:"COD", status:"Shipped", date:daysAgo(2) },
  { id:"BK-2026-8483", customer:"Sneha Patil", city:"Pune", items:"AirCrisp Air Fryer ×1, SteelCraft Kadhai ×1", total:7098, payment:"Card", status:"Processing", date:daysAgo(1) },
  { id:"BK-2026-8496", customer:"Arjun Mehta", city:"Ahmedabad", items:"VoltCore Power Bank ×2, LumaGlow Lamp ×1", total:3497, payment:"UPI", status:"Processing", date:daysAgo(0) },
];
const SEED_BOOKINGS = [
  { id:"BKS-2026-311", service:"Home Deep Cleaning", customer:"Kavita Rao", city:"Hyderabad", date:daysAgo(-1), slot:"10:00 AM", price:2499, status:"Confirmed" },
  { id:"BKS-2026-318", service:"AC Service & Repair", customer:"Mohammed Faiz", city:"Chennai", date:daysAgo(-1), slot:"12:00 PM", price:599, status:"Confirmed" },
  { id:"BKS-2026-302", service:"Salon at Home — Haircut & Grooming", customer:"Rohan Kapoor", city:"Mumbai", date:daysAgo(1), slot:"4:00 PM", price:799, status:"Completed" },
  { id:"BKS-2026-295", service:"Pest Control — Cockroach & Ants", customer:"Deepa Nair", city:"Kochi", date:daysAgo(2), slot:"9:00 AM", price:1299, status:"Completed" },
];
function allOrders(){ return [...userOrders, ...SEED_ORDERS].map(o => ({...o, status: orderStatus[o.id] || o.status})); }
function allBookings(){ return [...userBookings, ...SEED_BOOKINGS].map(b => ({...b, status: bookingStatus[b.id] || b.status})); }

/* ---------------- helpers ---------------- */
const inr = n => "₹" + Math.round(n).toLocaleString("en-IN");
const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function fmtDate(iso){ return new Date(iso).toLocaleDateString("en-IN",{day:"numeric",month:"short",year:"numeric"}); }
function stars(r){
  const full = Math.round(r);
  return '<span class="stars" aria-label="Rated '+r+' out of 5">' +
    "★".repeat(full) + '<span class="dim">' + "★".repeat(5-full) + "</span></span>";
}
function offPct(p){ return Math.round((1 - p.price/p.mrp) * 100); }

/* CSS/SVG product visual — generated, works fully offline */
function visual(item, label){
  const [a,b] = item.hue;
  const uid = item.id + Math.random().toString(36).slice(2,7);
  return `<svg viewBox="0 0 400 300" role="img" aria-label="${esc(label || item.name)}" preserveAspectRatio="xMidYMid slice">
    <defs><linearGradient id="g${uid}" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs>
    <rect width="400" height="300" fill="url(#g${uid})"/>
    <circle cx="338" cy="34" r="96" fill="rgba(255,255,255,.14)"/>
    <circle cx="36" cy="278" r="78" fill="rgba(255,255,255,.12)"/>
    <circle cx="200" cy="150" r="86" fill="rgba(255,255,255,.16)"/>
    <circle cx="200" cy="150" r="86" fill="none" stroke="rgba(255,255,255,.45)" stroke-width="2" stroke-dasharray="5 7"/>
    <text x="200" y="176" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="64" font-weight="800" fill="#ffffff" letter-spacing="2">${item.glyph}</text>
    <text x="200" y="262" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="15" font-weight="600" fill="rgba(255,255,255,.88)" letter-spacing="3">${esc((item.cat||"").toUpperCase())}</text>
  </svg>`;
}

function toast(html){
  const t = document.createElement("div");
  t.className = "toast"; t.innerHTML = html;
  document.getElementById("toastWrap").appendChild(t);
  setTimeout(() => t.remove(), 3400);
}
function updateBadges(){
  const c = document.getElementById("cartCount");
  c.textContent = cartCount(); c.hidden = cartCount() === 0;
  const w = document.getElementById("wishlistCount");
  w.textContent = wishlist.length; w.hidden = wishlist.length === 0;
}
function addToCart(id, qty){
  qty = qty || 1;
  const p = productById(id);
  if(!p || !isActive(p) || stockOf(p) <= 0){ toast("Sorry, this item is currently unavailable."); return false; }
  const line = cart.find(l => l.id === id);
  const next = (line ? line.qty : 0) + qty;
  if(next > stockOf(p)){ toast("Only <b>" + stockOf(p) + "</b> in stock for this item."); return false; }
  if(line) line.qty = next; else cart.push({ id, qty });
  saveCart();
  toast("Added to cart — <b>" + esc(p.name.split("—")[0].trim()) + "</b>");
  return true;
}
function toggleWish(id){
  const i = wishlist.indexOf(id);
  if(i >= 0){ wishlist.splice(i,1); toast("Removed from wishlist."); }
  else { wishlist.push(id); toast("Saved to your wishlist."); }
  store.write("wishlist", wishlist); updateBadges();
  document.querySelectorAll('[data-wish="'+id+'"]').forEach(b => b.classList.toggle("on", wishlist.includes(id)));
}
function cartTotals(){
  const subtotal = cart.reduce((s,l) => s + productById(l.id).price * l.qty, 0);
  const mrpTotal = cart.reduce((s,l) => s + productById(l.id).mrp * l.qty, 0);
  const discount = appliedPromo ? Math.min(Math.round(subtotal * PROMO.pct/100), PROMO.cap) : 0;
  const taxable = subtotal - discount;
  const delivery = cart.length === 0 || taxable >= FREE_SHIP_ABOVE ? 0 : DELIVERY_FEE;
  const gstIncluded = Math.round(taxable - taxable/(1+GST_RATE));
  return { subtotal, mrpTotal, savings: mrpTotal - subtotal + discount, discount, delivery, gstIncluded, total: taxable + delivery };
}

/* ---------------- shared components ---------------- */
function productCard(p){
  const stock = stockOf(p), active = isActive(p);
  return `<article class="product-card">
    ${p.tag ? `<span class="tag${p.tag.includes("%") ? " sale" : ""}">${esc(p.tag)}</span>` : ""}
    <button class="wish-btn${wishlist.includes(p.id) ? " on" : ""}" data-wish="${p.id}" type="button" aria-label="Toggle wishlist for ${esc(p.name)}">
      <svg viewBox="0 0 24 24"><path d="M12 20.5C7 16.5 3.5 13.3 3.5 9.6 3.5 7 5.5 5 8 5c1.6 0 3.1.8 4 2.1C12.9 5.8 14.4 5 16 5c2.5 0 4.5 2 4.5 4.6 0 3.7-3.5 6.9-8.5 10.9Z"/></svg>
    </button>
    <div class="visual" data-open="${p.id}" role="link" tabindex="0" aria-label="View ${esc(p.name)}">${visual(p)}</div>
    <div class="card-body">
      <span class="card-cat">${esc(p.cat)}</span>
      <h3 class="card-title" data-open="${p.id}">${esc(p.name)}</h3>
      <div class="rating">${stars(p.rating)}<strong>${p.rating}</strong><span>(${p.reviews.toLocaleString("en-IN")} reviews)</span></div>
      <div class="price-row"><span class="price">${inr(p.price)}</span><span class="mrp">${inr(p.mrp)}</span><span class="off">${offPct(p)}% off</span></div>
      ${!active ? '<span class="stock-note">Currently unavailable</span>'
        : stock <= 0 ? '<span class="stock-note">Out of stock</span>'
        : stock < 60 ? `<span class="stock-note">Only ${stock} left in stock</span>`
        : '<span class="stock-note ok">In stock, ships in 24 hrs</span>'}
      <div class="card-actions">
        <button class="btn ghost small" data-add="${p.id}" type="button" ${(!active || stock<=0) ? "disabled" : ""}>Add to Cart</button>
        <button class="btn small" data-buy="${p.id}" type="button" ${(!active || stock<=0) ? "disabled" : ""}>Buy Now</button>
      </div>
    </div>
  </article>`;
}
function serviceCard(s){
  return `<article class="service-card">
    <div class="visual">${visual(s)}</div>
    <div class="card-body">
      <span class="card-cat">${esc(s.cat)}</span>
      <h3 class="card-title">${esc(s.name)}</h3>
      <div class="rating">${stars(s.rating)}<strong>${s.rating}</strong><span>(${s.reviews.toLocaleString("en-IN")} bookings)</span></div>
      <p style="color:var(--muted);font-size:14.5px">${esc(s.desc)}</p>
      <div class="service-meta"><span>Duration: <strong>${esc(s.duration)}</strong></span><span>Verified professionals</span></div>
      <div class="price-row"><span class="price">${inr(s.price)}</span><span class="mrp">${inr(s.mrp)}</span><span class="off">${offPct(s)}% off</span></div>
      <div class="card-actions"><button class="btn small" data-book="${s.id}" type="button">Book this service</button></div>
    </div>
  </article>`;
}
function bindCards(root){
  root.querySelectorAll("[data-open]").forEach(el => {
    el.addEventListener("click", () => location.hash = "#/product/" + el.dataset.open);
    el.addEventListener("keydown", e => { if(e.key === "Enter") location.hash = "#/product/" + el.dataset.open; });
  });
  root.querySelectorAll("[data-add]").forEach(b => b.addEventListener("click", () => addToCart(b.dataset.add)));
  root.querySelectorAll("[data-buy]").forEach(b => b.addEventListener("click", () => { if(addToCart(b.dataset.buy)) location.hash = "#/checkout"; }));
  root.querySelectorAll("[data-wish]").forEach(b => b.addEventListener("click", () => toggleWish(b.dataset.wish)));
  root.querySelectorAll("[data-book]").forEach(b => b.addEventListener("click", () => location.hash = "#/book/" + b.dataset.book));
}

/* ---------------- views ---------------- */
const app = document.getElementById("app");

function viewHome(){
  const featured = PRODUCTS.filter(p => isActive(p)).slice().sort((a,b) => b.reviews - a.reviews).slice(0,4);
  const bestsellers = PRODUCTS.filter(p => isActive(p)).slice().sort((a,b) => b.rating - a.rating || b.reviews - a.reviews).slice(0,4);
  const heroA = productById("p1"), heroB = productById("p2");
  app.innerHTML = `
  <section class="hero"><div class="hero-inner">
    <div>
      <p class="eyebrow">Shop products · Book services</p>
      <h1>Everything your home needs, one tap away.</h1>
      <p class="lead">Genuine products at honest Indian prices, plus verified professionals for cleaning, salon, repairs and more — booked in under two minutes.</p>
      <div class="hero-ctas">
        <a class="btn white" href="#/shop">Shop bestsellers</a>
        <a class="btn outline-w" href="#/services">Book a home service</a>
      </div>
      <div class="hero-stats">
        <div><strong>4.6 / 5</strong><span>from 1.9 lakh reviews</span></div>
        <div><strong>28,000+</strong><span>pin codes served</span></div>
        <div><strong>7-day</strong><span>easy returns</span></div>
      </div>
    </div>
    <div class="hero-visual" aria-hidden="true">
      <div class="hero-card a"><div class="visual">${visual(heroA)}</div><h4>AuraSound Pro Earbuds</h4><p class="price">${inr(heroA.price)} <span class="mrp">${inr(heroA.mrp)}</span></p></div>
      <div class="hero-chip">Extra 10% off · BOOKKART10</div>
      <div class="hero-card b"><div class="visual">${visual(heroB)}</div><h4>${esc(heroB.name.split(" —")[0])}</h4><p class="price">${inr(heroB.price)} <span class="mrp">${inr(heroB.mrp)}</span></p></div>
    </div>
  </div></section>

  <section class="wrap section">
    <div class="section-head"><div><p class="eyebrow">Browse</p><h2>Shop by category</h2></div>
    <a class="link-btn" href="#/shop">View all products →</a></div>
    <div class="cat-grid">
      ${CATEGORIES.map(c => `<button class="cat-tile" type="button" data-cat="${esc(c.name)}">
        <span class="cat-icon" style="background:${c.color}"><svg viewBox="0 0 24 24">${c.icon}</svg></span>
        <h3>${esc(c.name)}</h3><p>${esc(c.blurb)}</p>
        <p style="margin-top:8px"><strong>${PRODUCTS.filter(p=>p.cat===c.name).length} products</strong></p>
      </button>`).join("")}
    </div>
  </section>

  <section class="wrap section">
    <div class="section-head"><div><p class="eyebrow">Loved by India</p><h2>Featured products</h2><p>Most-reviewed picks from verified sellers.</p></div>
    <a class="link-btn" href="#/shop?sort=rating">Top rated →</a></div>
    <div class="product-grid">${featured.map(productCard).join("")}</div>
  </section>

  <section class="wrap"><div class="offers">
    <div class="offer"><p class="offer-kicker">Promo code</p><h3>Extra 10% off, up to ₹500</h3><p>Apply <strong>BOOKKART10</strong> in your cart on any order. No minimum spend, works on sale prices too.</p></div>
    <div class="offer"><p class="offer-kicker">Free delivery</p><h3>Free shipping above ₹999</h3><p>Orders above ₹999 ship free across India. Below that, a flat ₹79 — no surprises at checkout.</p></div>
    <div class="offer"><p class="offer-kicker">Home services</p><h3>Professionals from ₹399</h3><p>Cleaning, salon, AC and repair experts with background checks and a 30-day service warranty.</p></div>
  </div></section>

  <section class="wrap section">
    <div class="section-head"><div><p class="eyebrow">At your doorstep</p><h2>Popular home services</h2><p>Pick a slot that suits you — pay after the job is done.</p></div>
    <a class="link-btn" href="#/services">All services →</a></div>
    <div class="service-grid">${SERVICES.slice(0,3).map(serviceCard).join("")}</div>
  </section>

  <section class="wrap section">
    <div class="section-head"><div><p class="eyebrow">Trending now</p><h2>Bestsellers this week</h2></div>
    <a class="link-btn" href="#/shop">Shop everything →</a></div>
    <div class="product-grid">${bestsellers.map(productCard).join("")}</div>
    <div class="trust">
      <div><h3>Genuine products</h3><p>Every seller is quality-checked and every order ships with a GST invoice.</p></div>
      <div><h3>Secure payments</h3><p>UPI, cards, net banking and cash on delivery — pay the way you like.</p></div>
      <div><h3>7-day returns</h3><p>Changed your mind? Doorstep pickup and refunds within 5 business days.</p></div>
      <div><h3>Real human support</h3><p>Chat or call 7 days a week, 8 AM to 10 PM IST. Average wait under 2 minutes.</p></div>
    </div>
  </section>`;
  app.querySelectorAll("[data-cat]").forEach(b => b.addEventListener("click", () =>
    location.hash = "#/shop?cat=" + encodeURIComponent(b.dataset.cat)));
  bindCards(app);
}

let shopState = { q:"", cat:"All", sort:"popular" };
function viewShop(params){
  if(params.get("cat")) shopState.cat = params.get("cat");
  if(params.get("q") !== null) shopState.q = params.get("q") || "";
  if(params.get("sort")) shopState.sort = params.get("sort");
  app.innerHTML = `
  <div class="wrap">
    <div class="page-head"><p class="eyebrow">Storefront</p><h1>Shop all products</h1>
    <p>Genuine products, GST invoice on every order, free delivery above ${inr(FREE_SHIP_ABOVE)}.</p></div>
    <div class="toolbar">
      <div class="pills" id="catPills">
        ${["All", ...CATEGORIES.map(c=>c.name)].map(c =>
          `<button class="pill${shopState.cat===c?" on":""}" type="button" data-pill="${esc(c)}">${esc(c)}</button>`).join("")}
      </div>
      <div class="spacer"></div>
      <label class="search-box">
        <svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
        <input id="shopSearch" type="search" placeholder="Search earbuds, serum…" value="${esc(shopState.q)}" aria-label="Search within shop">
      </label>
      <select class="select" id="sortSelect" aria-label="Sort products">
        <option value="popular">Sort: Most popular</option>
        <option value="price-low">Price: Low to High</option>
        <option value="price-high">Price: High to Low</option>
        <option value="rating">Rating: High to Low</option>
        <option value="discount">Discount: High to Low</option>
      </select>
    </div>
    <p class="results-count" id="resultsCount"></p>
    <div id="shopResults"></div>
  </div>`;
  const sortSel = document.getElementById("sortSelect");
  sortSel.value = shopState.sort;
  function render(){
    let list = PRODUCTS.filter(p =>
      (shopState.cat === "All" || p.cat === shopState.cat) &&
      (p.name + " " + p.cat + " " + p.desc).toLowerCase().includes(shopState.q.trim().toLowerCase()));
    const by = {
      "popular": (a,b) => b.reviews - a.reviews,
      "price-low": (a,b) => a.price - b.price,
      "price-high": (a,b) => b.price - a.price,
      "rating": (a,b) => b.rating - a.rating || b.reviews - a.reviews,
      "discount": (a,b) => offPct(b) - offPct(a),
    };
    list.sort(by[shopState.sort] || by.popular);
    document.getElementById("resultsCount").textContent =
      list.length + (list.length === 1 ? " product" : " products") +
      (shopState.cat !== "All" ? " in " + shopState.cat : "") +
      (shopState.q ? ' matching "' + shopState.q + '"' : "");
    const box = document.getElementById("shopResults");
    if(list.length === 0){
      box.innerHTML = `<div class="empty"><h3>No products found</h3>
        <p>We could not find anything for that search. Try a different keyword or browse a category.</p>
        <button class="btn" id="clearFilters" type="button">Clear search & filters</button></div>`;
      document.getElementById("clearFilters").addEventListener("click", () => {
        shopState = { q:"", cat:"All", sort:"popular" }; viewShop(new URLSearchParams());
      });
      return;
    }
    box.innerHTML = `<div class="product-grid" style="padding-bottom:72px">${list.map(productCard).join("")}</div>`;
    bindCards(box);
  }
  app.querySelectorAll("[data-pill]").forEach(b => b.addEventListener("click", () => {
    shopState.cat = b.dataset.pill;
    app.querySelectorAll("[data-pill]").forEach(x => x.classList.toggle("on", x === b));
    render();
  }));
  document.getElementById("shopSearch").addEventListener("input", e => { shopState.q = e.target.value; render(); });
  sortSel.addEventListener("change", () => { shopState.sort = sortSel.value; render(); });
  render();
}

function viewProduct(id){
  const p = productById(id);
  if(!p){ app.innerHTML = `<div class="wrap"><div class="empty" style="margin-top:48px"><h3>Product not found</h3><p>This product may have been removed from the catalogue.</p><a class="btn" href="#/shop">Back to shop</a></div></div>`; return; }
  const stock = stockOf(p), active = isActive(p);
  const seed = p.id.charCodeAt(1) % REVIEW_POOL.length;
  const reviews = [0,1,2].map(i => REVIEW_POOL[(seed+i) % REVIEW_POOL.length]);
  const related = PRODUCTS.filter(x => x.cat === p.cat && x.id !== p.id && isActive(x)).slice(0,4);
  let qty = 1;
  app.innerHTML = `
  <div class="wrap">
    <p class="breadcrumb"><a href="#/">Home</a> / <a href="#/shop">Shop</a> /
      <a href="#/shop?cat=${encodeURIComponent(p.cat)}">${esc(p.cat)}</a> / <span>${esc(p.name)}</span></p>
    <div class="detail">
      <div class="detail-visual">${p.tag ? `<span class="tag${p.tag.includes("%")?" sale":""}">${esc(p.tag)}</span>` : ""}${visual(p)}</div>
      <div class="detail-info">
        <span class="card-cat">${esc(p.cat)}</span>
        <h1>${esc(p.name)}</h1>
        <div class="rating">${stars(p.rating)}<strong>${p.rating}</strong><span>${p.reviews.toLocaleString("en-IN")} verified reviews</span></div>
        <div class="price-row" style="margin-top:14px"><span class="price">${inr(p.price)}</span>
          <span class="mrp">${inr(p.mrp)}</span><span class="off">${offPct(p)}% off</span></div>
        <p class="tax-note">Inclusive of all taxes (GST invoice provided) · Free delivery above ${inr(FREE_SHIP_ABOVE)}</p>
        <p class="detail-desc">${esc(p.desc)}</p>
        ${!active ? '<p class="stock-note">This product is currently unavailable.</p>'
          : stock <= 0 ? '<p class="stock-note">Out of stock — check back soon.</p>'
          : stock < 60 ? `<p class="stock-note">Hurry, only ${stock} left in stock.</p>`
          : '<p class="stock-note ok">In stock and ready to ship within 24 hours.</p>'}
        <div class="spec-list">${Object.entries(p.specs).map(([k,v]) => `<div><span>${esc(k)}</span>${esc(v)}</div>`).join("")}</div>
        <div class="qty-row">
          <span style="font-weight:600">Quantity</span>
          <span class="qty"><button type="button" id="qtyMinus" aria-label="Decrease quantity">−</button>
          <span id="qtyVal">1</span><button type="button" id="qtyPlus" aria-label="Increase quantity">+</button></span>
          <button class="link-btn" type="button" id="detailWish">${wishlist.includes(p.id) ? "Saved to wishlist" : "Add to wishlist"}</button>
        </div>
        <div class="detail-ctas">
          <button class="btn ghost" id="detailAdd" type="button" ${(!active||stock<=0)?"disabled":""}>Add to Cart</button>
          <button class="btn" id="detailBuy" type="button" ${(!active||stock<=0)?"disabled":""}>Buy Now</button>
        </div>
        <div class="perks"><div>Free delivery over ${inr(FREE_SHIP_ABOVE)}</div><div>7-day easy returns</div><div>Cash on Delivery available</div></div>
      </div>
    </div>
    <section class="reviews">
      <div class="section-head"><div><p class="eyebrow">Customer reviews</p><h2>Rated ${p.rating} / 5 by ${p.reviews.toLocaleString("en-IN")} buyers</h2></div></div>
      ${reviews.map(r => `<div class="review">
        <div class="review-head"><strong>${esc(r.name)} · ${esc(r.city)} <span class="verified">Verified purchase</span></strong>
        <span class="when">${esc(r.when)}</span></div>
        ${stars(r.stars)}<p style="margin-top:8px;color:#3d4a45">${esc(r.text)}</p></div>`).join("")}
    </section>
    ${related.length ? `<section class="section" style="padding-bottom:72px">
      <div class="section-head"><div><p class="eyebrow">Keep exploring</p><h2>You may also like</h2></div></div>
      <div class="product-grid">${related.map(productCard).join("")}</div></section>` : ""}
  </div>`;
  const qtyVal = document.getElementById("qtyVal");
  document.getElementById("qtyMinus").addEventListener("click", () => { qty = Math.max(1, qty-1); qtyVal.textContent = qty; });
  document.getElementById("qtyPlus").addEventListener("click", () => {
    if(qty >= Math.max(stock,1)){ toast("Only <b>" + stock + "</b> in stock."); return; }
    qty++; qtyVal.textContent = qty;
  });
  document.getElementById("detailAdd").addEventListener("click", () => addToCart(p.id, qty));
  document.getElementById("detailBuy").addEventListener("click", () => { if(addToCart(p.id, qty)) location.hash = "#/checkout"; });
  document.getElementById("detailWish").addEventListener("click", e => {
    toggleWish(p.id);
    e.target.textContent = wishlist.includes(p.id) ? "Saved to wishlist" : "Add to wishlist";
  });
  bindCards(app);
}

function summaryHtml(t, showPromo){
  const away = FREE_SHIP_ABOVE - (t.subtotal - t.discount);
  return `
    <div class="free-ship">
      <p>${t.delivery === 0 ? "<strong>You unlocked FREE delivery.</strong>"
        : "Add <strong>" + inr(away) + "</strong> more for free delivery."}</p>
      <div class="progress"><i style="width:${Math.min(100, (t.subtotal - t.discount)/FREE_SHIP_ABOVE*100)}%"></i></div>
    </div>
    <div class="summary-row"><span>Subtotal (${cartCount()} item${cartCount()===1?"":"s"})</span><span>${inr(t.subtotal)}</span></div>
    ${t.discount ? `<div class="summary-row discount"><span>Promo ${PROMO.code} (10% off)</span><span>− ${inr(t.discount)}</span></div>` : ""}
    <div class="summary-row"><span>Delivery</span><span>${t.delivery === 0 ? "<strong style='color:var(--accent-dark)'>FREE</strong>" : inr(t.delivery)}</span></div>
    <div class="summary-row muted"><span>of which GST (18%, included in prices)</span><span>${inr(t.gstIncluded)}</span></div>
    <div class="summary-total"><span>Total payable</span><span>${inr(t.total)}</span></div>
    <p class="summary-row muted" style="padding-top:8px"><span>Your total savings on this order</span><span style="color:var(--accent-dark);font-weight:700">${inr(t.savings)}</span></p>
    ${showPromo ? (appliedPromo
      ? `<div class="applied-promo"><span>${PROMO.code} applied — you save ${inr(t.discount)}</span>
         <button class="remove-btn" id="removePromo" type="button">Remove</button></div>`
      : `<div class="promo-row"><input id="promoInput" placeholder="Promo code (try BOOKKART10)" aria-label="Promo code">
         <button class="btn ghost" id="applyPromo" type="button">Apply</button></div>
         <p class="promo-msg" id="promoMsg"></p>`) : ""}`;
}
function bindPromo(rerender){
  const apply = document.getElementById("applyPromo");
  if(apply) apply.addEventListener("click", () => {
    const code = document.getElementById("promoInput").value.trim().toUpperCase();
    const msg = document.getElementById("promoMsg");
    if(code === PROMO.code){
      appliedPromo = code; store.write("promo", appliedPromo);
      toast("Promo applied — <b>10% off</b> your order.");
      rerender();
    } else {
      msg.textContent = code ? '"' + code + '" is not a valid code. Try BOOKKART10.' : "Enter a promo code first.";
      msg.className = "promo-msg err";
    }
  });
  const remove = document.getElementById("removePromo");
  if(remove) remove.addEventListener("click", () => {
    appliedPromo = null; store.write("promo", null); toast("Promo code removed."); rerender();
  });
}

function viewCart(){
  if(cart.length === 0){
    app.innerHTML = `<div class="wrap"><div class="page-head"><p class="eyebrow">Your cart</p><h1>Shopping cart</h1></div>
      <div class="empty" style="margin-top:28px"><h3>Your cart is empty</h3>
      <p>Browse bestsellers and add something you like — free delivery kicks in above ${inr(FREE_SHIP_ABOVE)}.</p>
      <a class="btn" href="#/shop">Start shopping</a></div></div>`;
    return;
  }
  const t = cartTotals();
  app.innerHTML = `
  <div class="wrap">
    <div class="page-head"><p class="eyebrow">Your cart</p><h1>Shopping cart</h1>
    <p>${cartCount()} item${cartCount()===1?"":"s"} · prices include GST · 7-day easy returns</p></div>
    <div class="split" style="margin-top:28px">
      <div class="panel"><h2>Items</h2>
        ${cart.map(l => { const p = productById(l.id); return `
        <div class="cart-line">
          <div class="visual" data-open="${p.id}" style="cursor:pointer">${visual(p)}</div>
          <div>
            <h3 data-open="${p.id}">${esc(p.name)}</h3>
            <p class="unit">${inr(p.price)} each · <span class="mrp">${inr(p.mrp)}</span> <span class="off">${offPct(p)}% off</span></p>
            <div class="line-controls">
              <span class="qty"><button type="button" data-dec="${p.id}" aria-label="Decrease quantity">−</button>
              <span>${l.qty}</span><button type="button" data-inc="${p.id}" aria-label="Increase quantity">+</button></span>
              <button class="remove-btn" type="button" data-remove="${p.id}">Remove</button>
              <button class="link-btn" type="button" data-save="${p.id}" style="font-size:14px">Save for later</button>
            </div>
          </div>
          <div class="line-total">${inr(p.price * l.qty)}</div>
        </div>`; }).join("")}
        <p style="margin-top:18px"><a class="link-btn" href="#/shop">← Continue shopping</a></p>
      </div>
      <aside class="panel summary"><h2>Order summary</h2>
        ${summaryHtml(t, true)}
        <a class="btn" href="#/checkout">Proceed to Checkout</a>
        <p class="secure-note">Secure checkout · UPI, cards &amp; Cash on Delivery</p>
      </aside>
    </div>
  </div>`;
  bindCards(app); bindPromo(viewCart);
  app.querySelectorAll("[data-inc]").forEach(b => b.addEventListener("click", () => {
    const line = cart.find(l => l.id === b.dataset.inc), p = productById(b.dataset.inc);
    if(line.qty >= stockOf(p)){ toast("Only <b>" + stockOf(p) + "</b> in stock."); return; }
    line.qty++; saveCart(); viewCart();
  }));
  app.querySelectorAll("[data-dec]").forEach(b => b.addEventListener("click", () => {
    const line = cart.find(l => l.id === b.dataset.dec);
    line.qty--; if(line.qty <= 0) cart = cart.filter(l => l.id !== b.dataset.dec);
    saveCart(); viewCart();
  }));
  app.querySelectorAll("[data-remove]").forEach(b => b.addEventListener("click", () => {
    cart = cart.filter(l => l.id !== b.dataset.remove); saveCart();
    toast("Item removed from cart."); viewCart();
  }));
  app.querySelectorAll("[data-save]").forEach(b => b.addEventListener("click", () => {
    if(!wishlist.includes(b.dataset.save)){ wishlist.push(b.dataset.save); store.write("wishlist", wishlist); }
    cart = cart.filter(l => l.id !== b.dataset.save); saveCart(); updateBadges();
    toast("Saved to your wishlist for later."); viewCart();
  }));
}

/* ---- checkout ---- */
function fieldHtml(id, label, attrs, err, full){
  return `<div class="field${full ? " full" : ""}" data-field="${id}">
    <label for="${id}">${label}</label>
    <input id="${id}" ${attrs}>
    <span class="err-msg">${err}</span></div>`;
}
function validateField(id, ok){
  const wrap = document.querySelector('[data-field="' + id + '"]');
  if(wrap) wrap.classList.toggle("invalid", !ok);
  return ok;
}

function viewCheckout(){
  if(cart.length === 0){
    app.innerHTML = `<div class="wrap"><div class="empty" style="margin-top:56px"><h3>Nothing to check out yet</h3>
      <p>Your cart is empty. Add a product first, then come back here to place your order.</p>
      <a class="btn" href="#/shop">Browse products</a></div></div>`;
    return;
  }
  const t = cartTotals();
  app.innerHTML = `
  <div class="wrap">
    <div class="page-head"><p class="eyebrow">Checkout</p><h1>Delivery &amp; payment</h1>
    <p>Almost done — confirm where we should deliver your order.</p></div>
    <form id="checkoutForm" novalidate><div class="split" style="margin-top:28px">
      <div class="panel">
        <h2 class="form-section-title">Delivery details</h2>
        <div class="form-grid">
          ${fieldHtml("coName","Full name",'placeholder="e.g. Mayank Chandel" autocomplete="name"',"Please enter your full name.")}
          ${fieldHtml("coPhone","Mobile number",'placeholder="10-digit mobile" inputmode="numeric" maxlength="10" autocomplete="tel"',"Enter a valid 10-digit Indian mobile number.")}
          ${fieldHtml("coAddress","Address (house no, street, area)",'placeholder="Flat 4B, MG Road, near City Mall" autocomplete="street-address"',"Please enter your delivery address.",true)}
          ${fieldHtml("coCity","City",'placeholder="e.g. Chandigarh" autocomplete="address-level2"',"Please enter your city.")}
          ${fieldHtml("coPin","PIN code",'placeholder="6-digit PIN" inputmode="numeric" maxlength="6" autocomplete="postal-code"',"Enter a valid 6-digit PIN code.")}
          <div class="field full"><label for="coNote">Delivery note (optional)</label>
            <input id="coNote" placeholder="e.g. Call on arrival, leave at gate"></div>
        </div>
        <h2 class="form-section-title">Payment method</h2>
        <div class="pay-options" id="payOptions">
          <label class="pay-option on"><input type="radio" name="pay" value="UPI" checked>
            <span><strong>UPI</strong><span>Google Pay, PhonePe, Paytm — instant &amp; free</span></span></label>
          <label class="pay-option"><input type="radio" name="pay" value="Card">
            <span><strong>Credit / Debit Card</strong><span>Visa, Mastercard, RuPay accepted</span></span></label>
          <label class="pay-option"><input type="radio" name="pay" value="COD">
            <span><strong>Cash on Delivery</strong><span>Pay in cash or UPI when your order arrives</span></span></label>
        </div>
        <div class="pay-fields" id="payFields"></div>
      </div>
      <aside class="panel summary"><h2>Order summary</h2>
        ${cart.map(l => { const p = productById(l.id); return `
          <div class="summary-row"><span>${esc(p.name.split("—")[0].trim())} × ${l.qty}</span><span>${inr(p.price*l.qty)}</span></div>`; }).join("")}
        <div style="border-top:1px solid var(--line);margin-top:10px;padding-top:6px">${summaryHtml(t, true)}</div>
        <button class="btn" type="submit" id="placeOrderBtn">Place Order · ${inr(t.total)}</button>
        <p class="secure-note">By placing this order you agree to BookKart's terms. GST invoice included.</p>
        <p style="text-align:center;margin-top:10px"><a class="link-btn" href="#/cart">← Back to cart</a></p>
      </aside>
    </div></form>
  </div>`;
  bindPromo(viewCheckout);

  const payFields = document.getElementById("payFields");
  function renderPayFields(method){
    if(method === "UPI"){
      payFields.innerHTML = `<div class="form-grid">${fieldHtml("upiId","Your UPI ID",'placeholder="yourname@okhdfcbank"',"Enter a valid UPI ID (name@bank).",true)}</div>
        <p class="secure-note" style="text-align:left">A collect request will be sent to your UPI app after you place the order.</p>`;
    } else if(method === "Card"){
      payFields.innerHTML = `<div class="form-grid">
        ${fieldHtml("cardNo","Card number",'placeholder="1234 5678 9012 3456" inputmode="numeric" maxlength="19"',"Enter a valid 16-digit card number.",true)}
        ${fieldHtml("cardExp","Expiry (MM/YY)",'placeholder="08/28" maxlength="5"',"Enter expiry as MM/YY.")}
        ${fieldHtml("cardCvv","CVV",'placeholder="123" inputmode="numeric" maxlength="3" type="password"',"Enter the 3-digit CVV.")}
      </div>`;
      const cardNo = document.getElementById("cardNo");
      cardNo.addEventListener("input", () => {
        cardNo.value = cardNo.value.replace(/\D/g,"").slice(0,16).replace(/(.{4})/g,"$1 ").trim();
      });
    } else {
      payFields.innerHTML = `<p class="secure-note" style="text-align:left">Keep ${inr(cartTotals().total)} ready — our delivery partner accepts cash and UPI at your door.</p>`;
    }
  }
  renderPayFields("UPI");
  document.querySelectorAll('input[name="pay"]').forEach(r => r.addEventListener("change", () => {
    document.querySelectorAll(".pay-option").forEach(o => o.classList.toggle("on", o.contains(r) && r.checked));
    renderPayFields(r.value);
  }));

  document.getElementById("checkoutForm").addEventListener("submit", e => {
    e.preventDefault();
    const val = id => (document.getElementById(id) || {}).value ? document.getElementById(id).value.trim() : "";
    const method = document.querySelector('input[name="pay"]:checked').value;
    let ok = true;
    ok = validateField("coName", val("coName").length >= 3) && ok;
    ok = validateField("coPhone", /^[6-9]\d{9}$/.test(val("coPhone"))) && ok;
    ok = validateField("coAddress", val("coAddress").length >= 10) && ok;
    ok = validateField("coCity", val("coCity").length >= 2) && ok;
    ok = validateField("coPin", /^\d{6}$/.test(val("coPin"))) && ok;
    if(method === "UPI") ok = validateField("upiId", /^[\w.\-]{2,}@[a-zA-Z]{2,}$/.test(val("upiId"))) && ok;
    if(method === "Card"){
      ok = validateField("cardNo", val("cardNo").replace(/\s/g,"").length === 16) && ok;
      ok = validateField("cardExp", /^(0[1-9]|1[0-2])\/\d{2}$/.test(val("cardExp"))) && ok;
      ok = validateField("cardCvv", /^\d{3}$/.test(val("cardCvv"))) && ok;
    }
    if(!ok){
      toast("Please fix the highlighted fields and try again.");
      const bad = document.querySelector(".field.invalid input");
      if(bad) bad.focus();
      return;
    }
    const totals = cartTotals();
    const order = {
      id: "BK-2026-" + Math.floor(1000 + Math.random()*9000),
      customer: val("coName"), city: val("coCity"), phone: val("coPhone"),
      address: val("coAddress") + ", " + val("coCity") + " — " + val("coPin"),
      items: cart.map(l => productById(l.id).name.split("—")[0].trim() + " ×" + l.qty).join(", "),
      total: totals.total, payment: method, status: "Processing",
      date: new Date().toISOString(),
      eta: new Date(Date.now() + 3*864e5).toISOString(),
    };
    userOrders.unshift(order); store.write("orders", userOrders);
    cart = []; appliedPromo = null; store.write("promo", null); saveCart();
    sessionStorage.setItem("bookkart_lastOrder", JSON.stringify(order));
    location.hash = "#/order-confirmed";
  });
}

function viewOrderConfirmed(){
  let order = null;
  try{ order = JSON.parse(sessionStorage.getItem("bookkart_lastOrder")); }catch(e){}
  if(!order) order = userOrders[0];
  if(!order){ location.hash = "#/shop"; return; }
  app.innerHTML = `
  <div class="confirm">
    <div class="confirm-icon"><svg viewBox="0 0 24 24"><path d="m4.5 12.5 5 5 10-11"/></svg></div>
    <h1>Order placed successfully</h1>
    <p>Thank you, ${esc(order.customer.split(" ")[0])}. Your order is confirmed and being packed. We will SMS tracking updates to ${esc(order.phone || "your mobile")}.</p>
    <div class="confirm-card">
      <div class="summary-row"><span>Order ID</span><strong>${esc(order.id)}</strong></div>
      <div class="summary-row"><span>Items</span><strong style="text-align:right;max-width:60%">${esc(order.items)}</strong></div>
      <div class="summary-row"><span>Deliver to</span><strong style="text-align:right;max-width:60%">${esc(order.address || order.city)}</strong></div>
      <div class="summary-row"><span>Payment</span><strong>${esc(order.payment)}${order.payment==="COD" ? " — pay on delivery" : ""}</strong></div>
      <div class="summary-row"><span>Estimated delivery</span><strong>${fmtDate(order.eta || new Date(Date.now()+3*864e5).toISOString())}</strong></div>
      <div class="summary-total"><span>Amount ${order.payment==="COD" ? "to pay" : "paid"}</span><span>${inr(order.total)}</span></div>
    </div>
    <div class="confirm-ctas">
      <a class="btn" href="#/shop">Continue shopping</a>
      <a class="btn ghost" href="#/admin">View in Admin panel</a>
    </div>
  </div>`;
}

/* ---------------- services & booking ---------------- */
function viewServices(){
  app.innerHTML = `
  <div class="wrap">
    <div class="page-head"><p class="eyebrow">Book a service</p><h1>Home services, sorted.</h1>
    <p>Background-verified professionals, upfront pricing and a service warranty on every booking. Pay after the job is done.</p></div>
    <div class="service-grid" style="margin:30px 0 8px">${SERVICES.map(serviceCard).join("")}</div>
    <div class="trust">
      <div><h3>Verified professionals</h3><p>Government ID and skill checks before anyone enters your home.</p></div>
      <div><h3>Upfront pricing</h3><p>The price you see is the price you pay. Spares billed at MRP with a bill.</p></div>
      <div><h3>Service warranty</h3><p>30-day warranty on repairs and cleaning, 90 days on pest control.</p></div>
      <div><h3>Free rescheduling</h3><p>Change your slot up to 2 hours before the visit at no charge.</p></div>
    </div>
  </div>`;
  bindCards(app);
}

const SLOTS = ["9:00 AM","10:00 AM","11:00 AM","12:00 PM","2:00 PM","3:00 PM","4:00 PM","5:00 PM","6:00 PM","7:00 PM"];
function slotBooked(serviceId, dateISO, slot){
  /* deterministic pseudo-availability so the same slot stays booked */
  const key = serviceId + dateISO.slice(0,10) + slot;
  let h = 0; for(let i=0;i<key.length;i++) h = (h*31 + key.charCodeAt(i)) >>> 0;
  return h % 10 < 3;
}

function viewBook(serviceId){
  let selected = serviceById(serviceId) || SERVICES[0];
  const days = Array.from({length:7}, (_,i) => { const d = new Date(); d.setDate(d.getDate()+i); return d; });
  let chosenDate = days[1]; /* default tomorrow */
  let chosenSlot = null;

  app.innerHTML = `
  <div class="wrap">
    <div class="page-head"><p class="eyebrow">Book a service</p><h1>Schedule your visit</h1>
    <p>Choose a service, pick a date and time, and we will send a verified professional to your door.</p></div>
    <div class="booking-steps">
      <span class="step-chip on"><i>1</i>Service</span>
      <span class="step-chip on"><i>2</i>Date &amp; time</span>
      <span class="step-chip on"><i>3</i>Your details</span>
    </div>
    <form id="bookingForm" novalidate><div class="split">
      <div>
        <div class="panel" style="margin-bottom:24px"><h2>1 · Choose a service</h2>
          <div class="pick-grid" id="servicePick">
            ${SERVICES.map(s => `<button type="button" class="pick-card${s.id===selected.id?" on":""}" data-service="${s.id}">
              <h3>${esc(s.name)}</h3><p>${esc(s.duration)} · ★ ${s.rating} (${s.reviews.toLocaleString("en-IN")})</p>
              <span class="price">${inr(s.price)} <span class="mrp">${inr(s.mrp)}</span></span></button>`).join("")}
          </div>
          <div id="serviceIncludes" style="margin-top:18px"></div>
        </div>
        <div class="panel" style="margin-bottom:24px"><h2>2 · Pick a date</h2>
          <div class="date-row" id="dateRow">
            ${days.map((d,i) => `<button type="button" class="date-chip${i===1?" on":""}" data-day="${i}">
              <span>${i===0 ? "Today" : d.toLocaleDateString("en-IN",{weekday:"short"})}</span>
              <strong>${d.getDate()}</strong><small>${d.toLocaleDateString("en-IN",{month:"short"})}</small></button>`).join("")}
          </div>
          <h2 style="margin-top:26px">Pick a time slot</h2>
          <div class="slot-grid" id="slotGrid"></div>
          <p class="promo-msg err" id="slotMsg"></p>
        </div>
        <div class="panel"><h2>3 · Your details</h2>
          <div class="form-grid">
            ${fieldHtml("bkName","Full name",'placeholder="e.g. Mayank Chandel" autocomplete="name"',"Please enter your full name.")}
            ${fieldHtml("bkPhone","Mobile number",'placeholder="10-digit mobile" inputmode="numeric" maxlength="10" autocomplete="tel"',"Enter a valid 10-digit Indian mobile number.")}
            ${fieldHtml("bkAddress","Service address",'placeholder="Flat 4B, MG Road, Chandigarh — 160017"',"Please enter the address where the service is needed.",true)}
            <div class="field full"><label for="bkNote">Notes for the professional (optional)</label>
              <textarea id="bkNote" rows="2" placeholder="e.g. 3BHK, two bathrooms, pet at home"></textarea></div>
          </div>
        </div>
      </div>
      <aside class="panel summary"><h2>Booking summary</h2><div id="bookingSummary"></div>
        <button class="btn" type="submit">Confirm Booking</button>
        <p class="secure-note">Pay after the service · Free rescheduling up to 2 hours before</p>
      </aside>
    </div></form>
  </div>`;

  function renderIncludes(){
    document.getElementById("serviceIncludes").innerHTML =
      `<p style="font-weight:650;margin-bottom:8px">What is included</p>
       <ul style="list-style:none;display:grid;grid-template-columns:1fr 1fr;gap:7px 20px;color:#3d4a45;font-size:14.5px">
       ${selected.includes.map(i => `<li>✓ &nbsp;${esc(i)}</li>`).join("")}</ul>`;
  }
  function renderSlots(){
    const grid = document.getElementById("slotGrid");
    grid.innerHTML = SLOTS.map(slot => {
      const booked = slotBooked(selected.id, chosenDate.toISOString(), slot);
      return `<button type="button" class="slot${chosenSlot===slot?" on":""}" data-slot="${slot}" ${booked?"disabled":""}>
        ${slot}${booked ? "<small>Booked</small>" : ""}</button>`;
    }).join("");
    grid.querySelectorAll("[data-slot]").forEach(b => b.addEventListener("click", () => {
      chosenSlot = b.dataset.slot;
      document.getElementById("slotMsg").textContent = "";
      renderSlots(); renderSummary();
    }));
  }
  function renderSummary(){
    document.getElementById("bookingSummary").innerHTML = `
      <div class="booking-summary-line"><span>Service</span><strong style="text-align:right;max-width:62%">${esc(selected.name)}</strong></div>
      <div class="booking-summary-line"><span>Date</span><strong>${chosenDate.toLocaleDateString("en-IN",{weekday:"short",day:"numeric",month:"short",year:"numeric"})}</strong></div>
      <div class="booking-summary-line"><span>Time</span><strong>${chosenSlot || "Select a slot"}</strong></div>
      <div class="booking-summary-line"><span>Duration</span><strong>${esc(selected.duration)}</strong></div>
      <div class="summary-row" style="margin-top:10px"><span>Service price</span><span>${inr(selected.price)}</span></div>
      <div class="summary-row discount"><span>You save vs MRP</span><span>${inr(selected.mrp - selected.price)}</span></div>
      <div class="summary-row muted"><span>of which GST (18%, included)</span><span>${inr(selected.price - selected.price/(1+GST_RATE))}</span></div>
      <div class="summary-total"><span>Pay after service</span><span>${inr(selected.price)}</span></div>`;
  }
  app.querySelectorAll("[data-service]").forEach(b => b.addEventListener("click", () => {
    selected = serviceById(b.dataset.service); chosenSlot = null;
    app.querySelectorAll("[data-service]").forEach(x => x.classList.toggle("on", x === b));
    renderIncludes(); renderSlots(); renderSummary();
  }));
  app.querySelectorAll("[data-day]").forEach(b => b.addEventListener("click", () => {
    chosenDate = days[Number(b.dataset.day)]; chosenSlot = null;
    app.querySelectorAll("[data-day]").forEach(x => x.classList.toggle("on", x === b));
    renderSlots(); renderSummary();
  }));
  renderIncludes(); renderSlots(); renderSummary();

  document.getElementById("bookingForm").addEventListener("submit", e => {
    e.preventDefault();
    const val = id => document.getElementById(id).value.trim();
    let ok = true;
    ok = validateField("bkName", val("bkName").length >= 3) && ok;
    ok = validateField("bkPhone", /^[6-9]\d{9}$/.test(val("bkPhone"))) && ok;
    ok = validateField("bkAddress", val("bkAddress").length >= 10) && ok;
    if(!chosenSlot){
      document.getElementById("slotMsg").textContent = "Please choose an available time slot.";
      ok = false;
    }
    if(!ok){ toast("Please complete the highlighted fields."); return; }
    const booking = {
      id: "BKS-2026-" + Math.floor(100 + Math.random()*900),
      service: selected.name, customer: val("bkName"), phone: val("bkPhone"),
      city: val("bkAddress"), date: chosenDate.toISOString(), slot: chosenSlot,
      price: selected.price, status: "Confirmed",
    };
    userBookings.unshift(booking); store.write("bookings", userBookings);
    sessionStorage.setItem("bookkart_lastBooking", JSON.stringify(booking));
    location.hash = "#/booking-confirmed";
  });
}

function viewBookingConfirmed(){
  let b = null;
  try{ b = JSON.parse(sessionStorage.getItem("bookkart_lastBooking")); }catch(e){}
  if(!b) b = userBookings[0];
  if(!b){ location.hash = "#/services"; return; }
  app.innerHTML = `
  <div class="confirm">
    <div class="confirm-icon"><svg viewBox="0 0 24 24"><path d="m4.5 12.5 5 5 10-11"/></svg></div>
    <h1>Booking confirmed</h1>
    <p>Your professional is reserved, ${esc(b.customer.split(" ")[0])}. We will share their name, photo and live tracking on ${esc(b.phone || "your mobile")} before the visit.</p>
    <div class="confirm-card">
      <div class="summary-row"><span>Booking ID</span><strong>${esc(b.id)}</strong></div>
      <div class="summary-row"><span>Service</span><strong style="text-align:right;max-width:62%">${esc(b.service)}</strong></div>
      <div class="summary-row"><span>Date &amp; time</span><strong>${new Date(b.date).toLocaleDateString("en-IN",{weekday:"long",day:"numeric",month:"long"})} · ${esc(b.slot)}</strong></div>
      <div class="summary-row"><span>Address</span><strong style="text-align:right;max-width:62%">${esc(b.city)}</strong></div>
      <div class="summary-total"><span>Pay after service</span><span>${inr(b.price)}</span></div>
    </div>
    <div class="confirm-ctas">
      <a class="btn" href="#/services">Book another service</a>
      <a class="btn ghost" href="#/admin">View in Admin panel</a>
    </div>
  </div>`;
}

/* ---------------- admin ---------------- */
function viewAdmin(){
  const orders = allOrders(), bookings = allBookings();
  const revenue = orders.filter(o => o.status !== "Cancelled").reduce((s,o) => s + o.total, 0)
                + bookings.filter(b => b.status !== "Cancelled").reduce((s,b) => s + b.price, 0);
  const activeCount = PRODUCTS.filter(isActive).length;
  const avgOrder = orders.length ? Math.round(orders.reduce((s,o)=>s+o.total,0)/orders.length) : 0;
  const statusClass = s => s.toLowerCase();

  app.innerHTML = `
  <div class="wrap" style="padding-bottom:72px">
    <div class="page-head"><p class="eyebrow">Admin panel</p><h1>Store overview</h1>
    <p>Live view of orders, service bookings and catalogue. New checkouts and bookings appear here instantly.</p></div>
    <div class="stat-grid">
      <div class="stat-card"><span>Total revenue</span><strong>${inr(revenue)}</strong><p><b>▲ 18.4%</b> vs last month</p></div>
      <div class="stat-card"><span>Orders</span><strong>${orders.length}</strong><p>Average order value <b>${inr(avgOrder)}</b></p></div>
      <div class="stat-card"><span>Service bookings</span><strong>${bookings.length}</strong><p><b>${bookings.filter(b=>b.status==="Confirmed").length}</b> upcoming visits</p></div>
      <div class="stat-card"><span>Active products</span><strong>${activeCount} / ${PRODUCTS.length}</strong><p><b>${PRODUCTS.filter(p=>stockOf(p)<60&&isActive(p)).length}</b> running low on stock</p></div>
    </div>

    <section class="admin-section"><h2>Recent orders</h2>
      <div class="table-wrap"><table>
        <thead><tr><th>Order ID</th><th>Customer</th><th>Items</th><th>Date</th><th>Payment</th><th>Total</th><th>Status</th></tr></thead>
        <tbody>${orders.map(o => `<tr>
          <td><strong>${esc(o.id)}</strong></td>
          <td>${esc(o.customer)}<br><span style="color:var(--muted);font-size:13px">${esc(o.city)}</span></td>
          <td style="max-width:280px">${esc(o.items)}</td>
          <td>${fmtDate(o.date)}</td><td>${esc(o.payment)}</td><td><strong>${inr(o.total)}</strong></td>
          <td><span class="status ${statusClass(o.status)}">${esc(o.status)}</span>
            <select class="status-select" data-order-status="${esc(o.id)}" aria-label="Change status of ${esc(o.id)}" style="margin-left:8px">
              ${["Processing","Shipped","Delivered","Cancelled"].map(s => `<option${s===o.status?" selected":""}>${s}</option>`).join("")}
            </select></td></tr>`).join("")}
        </tbody></table></div>
    </section>

    <section class="admin-section"><h2>Service bookings</h2>
      <div class="table-wrap"><table>
        <thead><tr><th>Booking ID</th><th>Service</th><th>Customer</th><th>Date &amp; time</th><th>Amount</th><th>Status</th></tr></thead>
        <tbody>${bookings.map(b => `<tr>
          <td><strong>${esc(b.id)}</strong></td><td>${esc(b.service)}</td>
          <td>${esc(b.customer)}<br><span style="color:var(--muted);font-size:13px">${esc(b.city)}</span></td>
          <td>${fmtDate(b.date)} · ${esc(b.slot)}</td><td><strong>${inr(b.price)}</strong></td>
          <td><span class="status ${statusClass(b.status)}">${esc(b.status)}</span>
            <select class="status-select" data-booking-status="${esc(b.id)}" aria-label="Change status of ${esc(b.id)}" style="margin-left:8px">
              ${["Confirmed","Completed","Cancelled"].map(s => `<option${s===b.status?" selected":""}>${s}</option>`).join("")}
            </select></td></tr>`).join("")}
        </tbody></table></div>
    </section>

    <section class="admin-section"><h2>Products &amp; inventory</h2>
      <div class="table-wrap"><table>
        <thead><tr><th>Product</th><th>Category</th><th>Price</th><th>Rating</th><th>Stock</th><th>Listing</th></tr></thead>
        <tbody>${PRODUCTS.map(p => { const stock = stockOf(p), active = isActive(p); return `<tr>
          <td><div class="admin-prod"><span class="visual">${visual(p)}</span><strong>${esc(p.name)}</strong></div></td>
          <td>${esc(p.cat)}</td><td><strong>${inr(p.price)}</strong><br><span class="mrp">${inr(p.mrp)}</span></td>
          <td>★ ${p.rating} <span style="color:var(--muted)">(${p.reviews.toLocaleString("en-IN")})</span></td>
          <td><span class="stock-ctl"><button type="button" data-stock-dec="${p.id}" aria-label="Reduce stock">−</button>
            <strong style="min-width:34px;text-align:center">${stock}</strong>
            <button type="button" data-stock-inc="${p.id}" aria-label="Increase stock">+</button></span>
            ${stock < 60 ? '<br><span class="stock-note">Low stock</span>' : ""}</td>
          <td><span class="toggle-cell"><button type="button" class="toggle${active?" on":""}" data-toggle="${p.id}"
            role="switch" aria-checked="${active}" aria-label="Toggle listing for ${esc(p.name)}"></button>
            ${active ? "Active" : "Hidden"}</span></td></tr>`; }).join("")}
        </tbody></table></div>
      <p style="color:var(--muted);font-size:13.5px;margin-top:12px">Toggles and stock changes save instantly and reflect on the storefront.</p>
    </section>
  </div>`;

  app.querySelectorAll("[data-order-status]").forEach(sel => sel.addEventListener("change", () => {
    orderStatus[sel.dataset.orderStatus] = sel.value; store.write("orderStatus", orderStatus);
    toast("Order <b>" + esc(sel.dataset.orderStatus) + "</b> marked " + esc(sel.value) + ".");
    viewAdmin();
  }));
  app.querySelectorAll("[data-booking-status]").forEach(sel => sel.addEventListener("change", () => {
    bookingStatus[sel.dataset.bookingStatus] = sel.value; store.write("bookingStatus", bookingStatus);
    toast("Booking <b>" + esc(sel.dataset.bookingStatus) + "</b> marked " + esc(sel.value) + ".");
    viewAdmin();
  }));
  app.querySelectorAll("[data-toggle]").forEach(btn => btn.addEventListener("click", () => {
    const p = productById(btn.dataset.toggle);
    const cur = productState[p.id] || { active:true, stock:p.stock };
    cur.active = !isActive(p);
    if(typeof cur.stock !== "number") cur.stock = p.stock;
    productState[p.id] = cur; store.write("productState", productState);
    toast("<b>" + esc(p.name.split("—")[0].trim()) + "</b> is now " + (cur.active ? "visible" : "hidden") + " on the storefront.");
    viewAdmin();
  }));
  const bump = (id, delta) => {
    const p = productById(id);
    const cur = productState[p.id] || { active:true, stock:p.stock };
    cur.stock = Math.max(0, stockOf(p) + delta);
    productState[p.id] = cur; store.write("productState", productState);
    viewAdmin();
  };
  app.querySelectorAll("[data-stock-inc]").forEach(b => b.addEventListener("click", () => bump(b.dataset.stockInc, 10)));
  app.querySelectorAll("[data-stock-dec]").forEach(b => b.addEventListener("click", () => bump(b.dataset.stockDec, -10)));
}

/* ---------------- info modal, header, router ---------------- */
const INFO = {
  about: ["About BookKart", "<p>BookKart brings everyday products and trusted home services together in one storefront, built for Indian homes. We work with quality-checked sellers and background-verified service professionals across 28,000+ pin codes.</p><p>Every order includes a GST invoice, transparent pricing and support seven days a week.</p>"],
  shipping: ["Shipping & Delivery", "<p>Orders are dispatched within 24 hours and typically delivered in 2–4 business days. Delivery is <strong>free above ₹999</strong>; below that a flat ₹79 applies.</p><p>You will receive SMS and email tracking updates at dispatch, out-for-delivery and delivery.</p>"],
  returns: ["Returns & Refunds", "<p>Most products can be returned within <strong>7 days</strong> of delivery for a full refund. We arrange doorstep pickup at no charge.</p><p>Refunds are processed to the original payment method within 5 business days of the item reaching our warehouse. Cash-on-Delivery orders are refunded via bank transfer or UPI.</p>"],
  support: ["Customer Support", "<p>Reach us 7 days a week, 8 AM – 10 PM IST.</p><p><strong>Email:</strong> support@bookkart.example<br><strong>Phone:</strong> 1800-419-0000 (toll-free)<br><strong>Office:</strong> Sector 62, Noida, Uttar Pradesh</p><p>Average first response time is under 2 minutes on chat.</p>"],
};
function openModal(key){
  const [title, body] = INFO[key];
  document.getElementById("modalTitle").textContent = title;
  document.getElementById("modalBody").innerHTML = body;
  document.getElementById("modalBackdrop").hidden = false;
}
function closeModal(){ document.getElementById("modalBackdrop").hidden = true; }
document.querySelectorAll("[data-info]").forEach(b => b.addEventListener("click", () => openModal(b.dataset.info)));
document.getElementById("modalClose").addEventListener("click", closeModal);
document.getElementById("modalBackdrop").addEventListener("click", e => { if(e.target.id === "modalBackdrop") closeModal(); });
document.addEventListener("keydown", e => { if(e.key === "Escape") closeModal(); });

document.getElementById("copyPromo").addEventListener("click", async () => {
  try{ await navigator.clipboard.writeText(PROMO.code); toast("Code <b>" + PROMO.code + "</b> copied — apply it in your cart."); }
  catch(e){ toast("Use code <b>" + PROMO.code + "</b> in your cart for 10% off."); }
});
document.getElementById("wishlistBtn").addEventListener("click", () => {
  if(wishlist.length === 0){ toast("Your wishlist is empty — tap the heart on any product to save it."); return; }
  shopState = { q:"", cat:"All", sort:"popular" };
  location.hash = "#/shop";
  setTimeout(() => toast("You have <b>" + wishlist.length + "</b> saved item" + (wishlist.length===1?"":"s") + " — look for the filled hearts."), 60);
});
document.getElementById("headerSearchForm").addEventListener("submit", e => {
  e.preventDefault();
  const q = document.getElementById("headerSearch").value.trim();
  shopState.q = q; shopState.cat = "All";
  if(location.hash.startsWith("#/shop")) viewShop(new URLSearchParams());
  else location.hash = "#/shop?q=" + encodeURIComponent(q);
});
document.getElementById("navToggle").addEventListener("click", e => {
  const nav = document.getElementById("mobileNav");
  const open = nav.classList.toggle("open");
  e.currentTarget.setAttribute("aria-expanded", open);
});
document.querySelectorAll("#mobileNav a").forEach(a => a.addEventListener("click", () =>
  document.getElementById("mobileNav").classList.remove("open")));
document.getElementById("newsletterForm").addEventListener("submit", e => {
  e.preventDefault();
  const input = document.getElementById("newsletterEmail");
  const msg = document.getElementById("newsletterMsg");
  if(/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(input.value.trim())){
    msg.textContent = "You are in. Offers and new launches, once a week — no spam.";
    msg.className = "field-msg ok"; input.value = "";
    toast("Subscribed — welcome to the <b>BookKart</b> list.");
  } else {
    msg.textContent = "Please enter a valid email address.";
    msg.className = "field-msg err"; input.focus();
  }
});

function router(){
  const raw = location.hash.replace(/^#/, "") || "/";
  const [path, query] = raw.split("?");
  const params = new URLSearchParams(query || "");
  const parts = path.split("/").filter(Boolean);
  const navKey = parts[0] === "shop" || parts[0] === "product" ? "shop"
    : parts[0] === "services" || parts[0] === "book" || parts[0] === "booking-confirmed" ? "services"
    : parts[0] === "admin" ? "admin" : parts.length === 0 ? "home" : "";
  document.querySelectorAll("[data-nav]").forEach(a => a.classList.toggle("active", a.dataset.nav === navKey));

  if(parts.length === 0) viewHome();
  else if(parts[0] === "shop") viewShop(params);
  else if(parts[0] === "product") viewProduct(parts[1]);
  else if(parts[0] === "cart") viewCart();
  else if(parts[0] === "checkout") viewCheckout();
  else if(parts[0] === "order-confirmed") viewOrderConfirmed();
  else if(parts[0] === "services") viewServices();
  else if(parts[0] === "book") viewBook(parts[1]);
  else if(parts[0] === "booking-confirmed") viewBookingConfirmed();
  else if(parts[0] === "admin") viewAdmin();
  else viewHome();
  window.scrollTo({ top:0 });
  updateBadges();
}
window.addEventListener("hashchange", router);
router();
