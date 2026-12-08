// ---- Edit these three lines when the owner shares the real details ----
const VISTA = { whatsapp: "919540297055", phone: "+919540297055", phone: "+919711076713" instagram: "https://www.instagram.com/vista_athleisure" };
// ------------------------------------------------------------------------

const waLink = t => "https://wa.me/" + VISTA.whatsapp + "?text=" + encodeURIComponent(t);

// Fill in every WhatsApp, call and Instagram link on the page
function wireLinks(root = document) {
    root.querySelectorAll("[data-tel2]").forEach(a => a.href = "tel:" + VISTA.phone2.replace(/\s/g, ""));
  root.querySelectorAll("[data-phone2-text]").forEach(e => e.textContent = VISTA.phone2);
  root.querySelectorAll("[data-wa]").forEach(a => {
    a.href = waLink(a.dataset.wa || "Hi Vista, I'd like to order custom team wear.");
    a.target = "_blank";
    a.rel = "noopener";
  });
  root.querySelectorAll("[data-tel]").forEach(a => a.href = "tel:" + VISTA.phone.replace(/\s/g, ""));
  root.querySelectorAll("[data-ig]").forEach(a => { a.href = VISTA.instagram; a.target = "_blank"; a.rel = "noopener"; });
  root.querySelectorAll("[data-phone-text]").forEach(e => e.textContent = VISTA.phone);
  root.querySelectorAll("[data-ig-text]").forEach(e => e.textContent = "@" + VISTA.instagram.split("/").pop());
}

// Highlight the menu link for the page you're on
function markActiveLink() {
  const file = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll("#nav .nav-link").forEach(a => {
    if (a.getAttribute("href") === file) a.classList.add("active");
  });
}

// Close the phone menu after tapping a link
function closeMenuOnClick() {
  const nav = document.getElementById("nav");
  if (!nav || !window.bootstrap) return;
  document.querySelectorAll("#nav .nav-link").forEach(l =>
    l.addEventListener("click", () => bootstrap.Collapse.getOrCreateInstance(nav, { toggle: false }).hide())
  );
}

// ---- Gallery (gallery.html only) ----
// Add or change designs here. Use "" for back if there is no back view.
const designs = [
  { t: "Football jersey · White", c: "jerseys", img: "img/jersey-white-front.jpg", back: "img/jersey-white-back.jpg" },
  { t: "Football jersey · Navy", c: "jerseys", img: "img/jersey-navy-front.jpg", back: "img/jersey-navy-back.jpg" },
  { t: "Football jersey · Sage green", c: "jerseys", img: "img/jersey-sage-front.jpg", back: "img/jersey-sage-back.jpg" },
  { t: "Football jersey · Maroon", c: "jerseys", img: "img/jersey-maroon-front.jpg", back: "img/jersey-maroon-back.jpg" },
  { t: "Football jersey · Light blue", c: "jerseys", img: "img/jersey-lightblue-front.jpg", back: "img/jersey-lightblue-back.jpg" },
  { t: "Goalkeeper kit · Black and red web print", c: "jerseys", img: "img/keeper-web-front.jpg", back: "img/keeper-web-back.jpg" },
  { t: "Goalkeeper kit · Black and red", c: "jerseys", img: "img/keeper-black-red-front.jpg", back: "img/keeper-black-red-back.jpg" },
  { t: "Goalkeeper kit · Black and burgundy", c: "jerseys", img: "img/keeper-blank-front.jpg", back: "img/keeper-blank-back.jpg" },
  { t: "Varsity jacket · Black and burgundy", c: "jackets", img: "img/jacket-varsity.jpg", back: "" }
];

let shown = [], cur = 0;

function renderGallery(filter = "all") {
  const grid = document.getElementById("gallery-grid");
  if (!grid) return;
  shown = designs.filter(d => filter === "all" || d.c === filter);
  grid.innerHTML = shown.map((d, i) =>
    `<div class="col-6 col-md-4"><button class="mock" data-i="${i}" aria-label="Open ${d.t}"><img src="${d.img}" alt="${d.t}"></button><div class="cap">${d.t}</div></div>`
  ).join("");
}

function viewHTML(d) {
  if (!d.back) return `<img src="${d.img}" class="d-block mx-auto img-fluid" alt="${d.t}">`;
  return `<div id="view" class="carousel slide" data-bs-interval="false">
    <div class="carousel-inner">
      <div class="carousel-item active"><img src="${d.img}" class="d-block mx-auto img-fluid" alt="${d.t} front"><div class="text-center fw-bold mt-2">Front</div></div>
      <div class="carousel-item"><img src="${d.back}" class="d-block mx-auto img-fluid" alt="${d.t} back"><div class="text-center fw-bold mt-2">Back</div></div>
    </div>
    <button class="carousel-control-prev" type="button" data-bs-target="#view" data-bs-slide="prev"><span class="carousel-control-prev-icon"></span><span class="visually-hidden">Previous</span></button>
    <button class="carousel-control-next" type="button" data-bs-target="#view" data-bs-slide="next"><span class="carousel-control-next-icon"></span><span class="visually-hidden">Next</span></button>
  </div>`;
}

function openModal(i) {
  const modalEl = document.getElementById("designModal");
  if (!modalEl || !shown.length) return;
  cur = (i + shown.length) % shown.length;
  const d = shown[cur];
  document.getElementById("modal-title").textContent = d.t;
  document.getElementById("modal-img").innerHTML = viewHTML(d);
  const a = document.getElementById("modal-wa");
  a.href = waLink("Hi Vista, I'm interested in this design: " + d.t);
  a.target = "_blank";
  a.rel = "noopener";
  bootstrap.Modal.getOrCreateInstance(modalEl).show();
}

function wireGallery() {
  const grid = document.getElementById("gallery-grid");
  if (!grid) return;
  renderGallery();
  document.querySelectorAll(".filters .btn").forEach(b => b.addEventListener("click", () => {
    document.querySelectorAll(".filters .btn").forEach(x => x.classList.remove("on"));
    b.classList.add("on");
    renderGallery(b.dataset.f);
  }));
  grid.addEventListener("click", e => {
    const m = e.target.closest(".mock");
    if (m) openModal(+m.dataset.i);
  });
  document.getElementById("prev").onclick = () => openModal(cur - 1);
  document.getElementById("next").onclick = () => openModal(cur + 1);
}

// ---- How It Works timeline (how-it-works.html only) ----
function setupTimeline() {
  const tl = document.getElementById("timeline");
  if (!tl) return;
  const fill = document.getElementById("timeline-fill");
  const steps = [...tl.querySelectorAll(".t-step")];
  const update = () => {
    const r = tl.getBoundingClientRect(), mid = window.innerHeight * 0.55;
    fill.style.height = Math.min(Math.max(mid - r.top, 0), r.height) + "px";
    steps.forEach(s => s.classList.toggle("active", s.getBoundingClientRect().top < mid));
  };
  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update);
  update();
}

document.addEventListener("DOMContentLoaded", () => {
  wireLinks();
  markActiveLink();
  closeMenuOnClick();
  wireGallery();
  setupTimeline();
});
