// ---- Edit these three lines when the owner shares the real details ----
const VISTA = { whatsapp: "91XXXXXXXXXX", phone: "+91XXXXXXXXXX", instagram: "https://www.instagram.com/vista_athleisure" };
// ------------------------------------------------------------------------
const waLink = t => "https://wa.me/" + VISTA.whatsapp + "?text=" + encodeURIComponent(t);
function wireLinks(root = document) {
  root.querySelectorAll("[data-wa]").forEach(a => { a.href = waLink(a.dataset.wa || "Hi Vista, I'd like to order custom team wear."); a.target = "_blank"; a.rel = "noopener"; });
  root.querySelectorAll("[data-tel]").forEach(a => a.href = "tel:" + VISTA.phone.replace(/\s/g, ""));
  root.querySelectorAll("[data-ig]").forEach(a => { a.href = VISTA.instagram; a.target = "_blank"; a.rel = "noopener"; });
  root.querySelectorAll("[data-phone-text], [data-wa-text]").forEach(e => e.textContent = VISTA.phone);
  root.querySelectorAll("[data-ig-text]").forEach(e => e.textContent = "@" + VISTA.instagram.split("/").pop());
}
// Gallery list: put an image file name in img:"" (e.g. "jersey1.jpg") once the mock-ups are ready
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
  shown = designs.filter(d => filter === "all" || d.c === filter);
  document.getElementById("gallery-grid").innerHTML = shown.map((d, i) =>
    `<div class="col-6 col-md-4"><button class="mock ${i % 2 ? "alt" : ""}" data-i="${i}" aria-label="Open ${d.t}">${d.img ? `<img src="${d.img}" alt="${d.t}">` : "[Mock-up]"}</button><div class="cap">${d.t}</div></div>`).join("");
}
function viewHTML(d) {
  if (!d.img) return `<div class="mock alt" style="cursor:default">[Mock-up]</div>`;
  if (!d.back) return `<img src="${d.img}" class="d-block mx-auto img-fluid" alt="${d.t}">`;
  const v = [["Front", d.img], ["Back", d.back]];
  return `<div id="view" class="carousel slide" data-bs-interval="false">
    <div class="carousel-inner">${v.map((x, i) => `<div class="carousel-item ${i ? "" : "active"}"><img src="${x[1]}" class="d-block mx-auto" alt="${d.t} ${x[0].toLowerCase()}"><div class="text-center fw-bold mt-2">${x[0]}</div></div>`).join("")}</div>
    <button class="carousel-control-prev" type="button" data-bs-target="#view" data-bs-slide="prev"><span class="carousel-control-prev-icon"></span><span class="visually-hidden">Previous</span></button>
    <button class="carousel-control-next" type="button" data-bs-target="#view" data-bs-slide="next"><span class="carousel-control-next-icon"></span><span class="visually-hidden">Next</span></button>
  </div><p class="text-center small mt-2 mb-0">Swipe or use the arrows to see the back</p>`;
}
function openModal(i) {
  cur = (i + shown.length) % shown.length; const d = shown[cur];
  document.getElementById("modal-title").textContent = d.t;
   document.getElementById("modal-img").innerHTML = viewHTML(d);
  const a = document.getElementById("modal-wa"); a.dataset.wa = "Hi Vista, I'm interested in this design: " + d.t; wireLinks(a.parentElement);
  bootstrap.Modal.getOrCreateInstance(document.getElementById("designModal")).show();
}
document.addEventListener("DOMContentLoaded", () => {
  renderGallery();
  document.querySelectorAll(".filters .btn").forEach(b => b.addEventListener("click", () => {
    document.querySelectorAll(".filters .btn").forEach(x => x.classList.remove("on")); b.classList.add("on"); renderGallery(b.dataset.f);
  }));
  document.addEventListener("click", e => { const m = e.target.closest(".mock"); if (m && m.dataset.i !== undefined) openModal(+m.dataset.i); });
  document.getElementById("prev").onclick = () => openModal(cur - 1);
  document.getElementById("next").onclick = () => openModal(cur + 1);
  // close the phone menu after tapping a menu link
  document.querySelectorAll("#nav .nav-link").forEach(l => l.addEventListener("click", () => bootstrap.Collapse.getOrCreateInstance(document.getElementById("nav"), { toggle: false }).hide()));
  wireLinks();
});
// ===== ADDITION: How It Works timeline fills as you scroll =====
document.addEventListener("DOMContentLoaded", () => {
  const tl = document.getElementById("timeline"); if (!tl) return;
  const fill = document.getElementById("timeline-fill"), steps = [...tl.querySelectorAll(".t-step")];
  const update = () => {
    const r = tl.getBoundingClientRect(), mid = window.innerHeight * 0.55;
    fill.style.height = Math.min(Math.max(mid - r.top, 0), r.height) + "px";
    steps.forEach(s => s.classList.toggle("active", s.getBoundingClientRect().top < mid));
  };
  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update);
  update();
});
 
=====================================================================
OPTIONAL 1 - add a FAQ link to the menu
In index.html find the Contact menu item:
  <li class="nav-item"><a class="nav-link" href="#contact">Contact</a></li>
and paste this line just ABOVE it:
  <li class="nav-item"><a class="nav-link" href="#faq">FAQ</a></li>
 
OPTIONAL 2 - add a logo-style badge above the main headline
In index.html find:
  <div class="hero-text"><h1>
and change it to:
  <div class="hero-text"><span class="badge-logo">ORDERS FROM 10 PIECES</span><h1>
 
