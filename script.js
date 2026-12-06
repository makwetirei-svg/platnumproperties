// =====================================================================
//  EDIT HERE: areas and rental listings
//  Every listing's `area` must match one of the area names exactly.
// =====================================================================
const areas = [
  { name: "Banana 1", sides: "East & West", note: "Houses and apartments to rent across Banana 1 East and Banana 1 West." },
  { name: "Banana 2", sides: "East & West", note: "Houses and apartments to rent across Banana 2 East and Banana 2 West." },
  { name: "Banana 3", sides: "East & West", note: "Houses and apartments to rent across Banana 3 East and Banana 3 West." },
];

// Sample rentals: monthly rent in Zambian Kwacha (ZMW). Replace with real data.
const properties = [
  { id: 1, title: "Furnished 3-Bedroom House", area: "Banana 1", category: "house", furnished: true,
    price: 15000, beds: 3, baths: 2, size: "180 m²",
    img: "https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=900&q=70",
    desc: "Fully furnished family home with garden, secure parking and backup power. Ready to move in." },
  { id: 2, title: "Executive 2-Bed Apartment", area: "Banana 2", category: "apartment", furnished: true,
    price: 12000, beds: 2, baths: 2, size: "110 m²",
    img: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=900&q=70",
    desc: "Fitted kitchen, Wi-Fi ready, balcony and 24-hour security. Walking distance to shops." },
  { id: 3, title: "Unfurnished 4-Bedroom Family Home", area: "Banana 3", category: "house", furnished: false,
    price: 14000, beds: 4, baths: 3, size: "260 m²",
    img: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=70",
    desc: "Spacious home on a large plot, ideal for families bringing their own furniture." },
  { id: 4, title: "Short-Stay Studio", area: "Banana 2", category: "apartment", furnished: true,
    price: 7500, beds: 1, baths: 1, size: "40 m²",
    img: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=900&q=70",
    desc: "Furnished studio with weekly cleaning, available month-to-month while you settle in." },
  { id: 5, title: "Room in Shared House", area: "Banana 3", category: "room", furnished: true,
    price: 3500, beds: 1, baths: 1, size: "Shared",
    img: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=70",
    desc: "Private furnished bedroom in a shared house with communal kitchen and lounge. Utilities included." },
  { id: 6, title: "Garden Cottage", area: "Banana 1", category: "house", furnished: false,
    price: 6500, beds: 1, baths: 1, size: "65 m²",
    img: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=900&q=70",
    desc: "Self-contained cottage with its own entrance. Suits a single professional or couple." },
];

// =====================================================================

const $ = id => document.getElementById(id);
const grid = $("propertyGrid");
const fmt = n => "K " + n.toLocaleString("en-ZM");

let state = { category: "all", area: "all", furnished: "all" };

// Fill area dropdowns
for (const sel of [$("s-area"), $("c-area")]) {
  areas.forEach(a => sel.insertAdjacentHTML("beforeend", `<option value="${a.name}">${a.name}</option>`));
}

// Area cards
function renderAreas() {
  $("areaGrid").innerHTML = areas.map(a => {
    const n = properties.filter(p => p.area === a.name).length;
    return `
      <button class="area-card" data-area="${a.name}">
        <h3>${a.name}</h3>
        ${a.sides ? `<span class="area-sides">${a.sides}</span>` : ""}
        <p>${a.note}</p>
        <span class="area-count">${n} ${n === 1 ? "home" : "homes"} to rent →</span>
      </button>`;
  }).join("");
}

function cardHTML(p) {
  return `
    <article class="card" data-id="${p.id}" tabindex="0">
      <div class="card-img">
        <img src="${p.img}" alt="${p.title}" loading="lazy" onerror="this.remove()">
        <span class="badge ${p.furnished ? "" : "rent"}">${p.furnished ? "Furnished" : "Unfurnished"}</span>
      </div>
      <div class="card-body">
        <div class="price">${fmt(p.price)} <small>/ month</small></div>
        <h3>${p.title}</h3>
        <div class="loc">📍 ${p.area}, Kalumbila</div>
        <div class="meta"><span>🛏 ${p.beds} bed</span><span>🛁 ${p.baths} bath</span><span>📐 ${p.size}</span></div>
      </div>
    </article>`;
}

function render() {
  const list = properties.filter(p =>
    (state.category === "all" || p.category === state.category) &&
    (state.area === "all" || p.area === state.area) &&
    (state.furnished === "all" || p.furnished === (state.furnished === "yes"))
  );
  grid.innerHTML = list.map(cardHTML).join("");
  $("emptyMsg").hidden = list.length > 0;

  const af = $("activeFilter");
  af.hidden = state.area === "all";
  if (!af.hidden) af.innerHTML = `Showing homes in <strong>${state.area}</strong> · <button class="link" id="clearArea">Show all areas</button>`;
}

function syncControls() {
  $("s-cat").value = state.category;
  $("s-area").value = state.area;
  $("s-furn").value = state.furnished;
  document.querySelectorAll(".chip").forEach(c => c.classList.toggle("active", c.dataset.filter === state.furnished));
}

// Filter chips (All / Furnished / Unfurnished)
document.querySelectorAll(".chip").forEach(chip =>
  chip.addEventListener("click", () => { state.furnished = chip.dataset.filter; syncControls(); render(); }));

// Hero search
$("searchForm").addEventListener("submit", e => {
  e.preventDefault();
  state = { category: $("s-cat").value, area: $("s-area").value, furnished: $("s-furn").value };
  syncControls(); render();
  $("properties").scrollIntoView();
});

// Area card -> filter listings
$("areaGrid").addEventListener("click", e => {
  const card = e.target.closest(".area-card");
  if (!card) return;
  state = { category: "all", area: card.dataset.area, furnished: "all" };
  syncControls(); render();
  $("properties").scrollIntoView();
});
$("activeFilter").addEventListener("click", e => {
  if (e.target.id === "clearArea") { state.area = "all"; syncControls(); render(); }
});

// Property modal
const modal = $("modal");
function openModal(id) {
  const p = properties.find(x => x.id === Number(id));
  if (!p) return;
  $("modalBody").innerHTML = `
    <div class="card-img"><img src="${p.img}" alt="${p.title}" onerror="this.remove()"></div>
    <div class="modal-content">
      <div class="price">${fmt(p.price)} <small>/ month</small></div>
      <h2 id="modalTitle">${p.title}</h2>
      <div class="loc">📍 ${p.area}, Kalumbila · ${p.size} · ${p.furnished ? "Furnished" : "Unfurnished"}</div>
      <p>${p.desc}</p>
      <a href="#contact" class="btn btn-gold" data-enquire="${p.id}">Book a video viewing</a>
    </div>`;
  modal.hidden = false;
  document.body.style.overflow = "hidden";
}
function closeModal() { modal.hidden = true; document.body.style.overflow = ""; }

grid.addEventListener("click", e => { const c = e.target.closest(".card"); if (c) openModal(c.dataset.id); });
grid.addEventListener("keydown", e => { if (e.key === "Enter") { const c = e.target.closest(".card"); if (c) openModal(c.dataset.id); } });
modal.addEventListener("click", e => {
  if (e.target === modal || e.target.classList.contains("modal-close")) return closeModal();
  const enq = e.target.closest("[data-enquire]");
  if (enq) {
    const p = properties.find(x => x.id === Number(enq.dataset.enquire));
    $("c-area").value = p.area;
    $("c-interest").value = p.furnished ? "A furnished home" : "An unfurnished home";
    $("c-msg").value = `I'd like a video viewing of "${p.title}" in ${p.area}.`;
    closeModal();
  }
});
document.addEventListener("keydown", e => { if (e.key === "Escape" && !modal.hidden) closeModal(); });

// =====================================================================
//  CONTACT FORM → EMAIL (via Web3Forms, https://web3forms.com)
//  1. Go to web3forms.com, enter the company email address, and they
//     email you an "access key".
//  2. Paste that key below. Every enquiry will then be emailed to that
//     address, with "Reply" going straight to the person who enquired.
// =====================================================================
const WEB3FORMS_ACCESS_KEY = "365bc156-beee-427b-9d35-007629c1caae";

$("contactForm").addEventListener("submit", async e => {
  e.preventDefault();
  const form = e.target;
  const note = $("formNote");
  const button = form.querySelector('button[type="submit"]');
  const name = $("c-name").value.trim();
  const email = $("c-email").value.trim();

  if (!name || !/^\S+@\S+\.\S+$/.test(email)) {
    note.textContent = "Please enter your name and a valid email address.";
    note.className = "form-note err";
    return;
  }
  if (WEB3FORMS_ACCESS_KEY.startsWith("PASTE_")) {
    note.textContent = "Email sending isn't set up yet: add the Web3Forms access key in script.js.";
    note.className = "form-note err";
    return;
  }

  const data = {
    access_key: WEB3FORMS_ACCESS_KEY,
    subject: `New rental enquiry from ${name}`,
    from_name: "Platinum Properties website",
    replyto: email,
    "Name": name,
    "Email": email,
    "Phone / WhatsApp": $("c-phone").value.trim() || "Not given",
    "Looking for": $("c-interest").value,
    "Move-in date": $("c-date").value || "Not given",
    "Preferred area": $("c-area").value,
    "Message": $("c-msg").value.trim() || "(no message)",
    botcheck: form.botcheck.checked,
  };

  button.disabled = true;
  button.textContent = "Sending…";
  note.textContent = "";
  try {
    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(data),
    });
    const result = await res.json();
    if (!result.success) throw new Error(result.message);
    note.textContent = `Thank you, ${name}. Your request has been sent and we'll reply within one business day.`;
    note.className = "form-note ok";
    form.reset();
  } catch (err) {
    note.textContent = "Sorry, your message couldn't be sent. Please try again, or call or WhatsApp us.";
    note.className = "form-note err";
    console.error("Contact form error:", err);
  } finally {
    button.disabled = false;
    button.textContent = "Send my request";
  }
});

// Header on scroll + mobile menu
const header = document.querySelector(".site-header");
window.addEventListener("scroll", () => header.classList.toggle("scrolled", window.scrollY > 40));
const toggle = document.querySelector(".nav-toggle");
const nav = document.querySelector(".main-nav");
toggle.addEventListener("click", () => toggle.setAttribute("aria-expanded", nav.classList.toggle("open")));
nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => nav.classList.remove("open")));

// Logo (header and footer): smooth scroll back to the top of the page
document.querySelectorAll("a.logo").forEach(logo => logo.addEventListener("click", e => {
  e.preventDefault();
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  history.replaceState(null, "", location.pathname + location.search);
  nav.classList.remove("open");
  toggle.setAttribute("aria-expanded", "false");
}));

// Animated stats
const io = new IntersectionObserver(entries => entries.forEach(entry => {
  if (!entry.isIntersecting) return;
  const el = entry.target, target = +el.dataset.count;
  let n = 0; const step = Math.max(1, Math.ceil(target / 60));
  const t = setInterval(() => {
    n = Math.min(target, n + step);
    el.textContent = n.toLocaleString() + (n === target && target >= 100 ? "+" : "");
    if (n === target) clearInterval(t);
  }, 20);
  io.unobserve(el);
}), { threshold: .5 });
document.querySelectorAll("[data-count]").forEach(c => io.observe(c));

// Pop-up effect on the hero location line: each part pops in one after another
(function popInHeroPlace() {
  const el = $("heroPlace");
  if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const parts = el.textContent.split("·").map(s => s.trim());
  el.setAttribute("aria-label", el.textContent);
  el.innerHTML = parts
    .map(p => `<span class="pop" aria-hidden="true">${p}</span>`)
    .join(`<span class="pop dot" aria-hidden="true">·</span>`);
  // Starts after the hero heading has finished floating in (~1.25s)
  const START_DELAY = 1400;
  el.querySelectorAll(".pop").forEach((span, i) => {
    setTimeout(() => span.classList.add("in"), START_DELAY + i * 180);
  });
})();

// Hero heading floats in from the left on page load
(function floatInHeroTitle() {
  const el = $("heroTitle");
  if (!el) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { el.classList.add("in"); return; }
  requestAnimationFrame(() => setTimeout(() => el.classList.add("in"), 150));
})();

// Hero headline slider: rotates the headlines, with dots to pick one
(function heroSlider() {
  const slides = [...document.querySelectorAll("#heroTitle .hero-slide")];
  const dots = $("heroDots");
  if (slides.length < 2 || !dots) return;

  const INTERVAL = 5000;           // time each headline stays on screen (ms)
  const FIRST_DELAY = 6000;        // first change, after the intro animations
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let current = 0, timer = null, paused = false;

  dots.innerHTML = slides.map((_, i) =>
    `<button type="button" aria-label="Headline ${i + 1}"${i === 0 ? ' class="active" aria-current="true"' : ""}></button>`).join("");
  const dotBtns = [...dots.children];

  function go(next) {
    if (next === current) return;
    const prev = slides[current];
    prev.classList.remove("active");
    prev.classList.add("leaving");
    prev.setAttribute("aria-hidden", "true");
    setTimeout(() => prev.classList.remove("leaving"), 900);

    slides[next].classList.add("active");
    slides[next].removeAttribute("aria-hidden");
    dotBtns[current].classList.remove("active");
    dotBtns[current].removeAttribute("aria-current");
    dotBtns[next].classList.add("active");
    dotBtns[next].setAttribute("aria-current", "true");
    current = next;
  }

  function start(delay = INTERVAL) {
    clearTimeout(timer);
    if (reduce) return;            // no auto-rotation for reduced-motion users; dots still work
    timer = setTimeout(function tick() {
      if (!paused && !document.hidden) go((current + 1) % slides.length);
      timer = setTimeout(tick, INTERVAL);
    }, delay);
  }

  dotBtns.forEach((btn, i) => btn.addEventListener("click", () => { go(i); start(); }));

  // Pause while the visitor is hovering over or focused on the headline area
  const hero = document.querySelector(".hero-inner");
  hero.addEventListener("mouseenter", () => paused = true);
  hero.addEventListener("mouseleave", () => paused = false);

  // Swipe left/right on phones
  let x0 = null;
  $("heroTitle").addEventListener("touchstart", e => x0 = e.touches[0].clientX, { passive: true });
  $("heroTitle").addEventListener("touchend", e => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 40) { go((current + (dx < 0 ? 1 : slides.length - 1)) % slides.length); start(); }
    x0 = null;
  });

  start(FIRST_DELAY);
})();

$("year").textContent = new Date().getFullYear();
renderAreas();
render();
