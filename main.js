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
  { t: "Football home kit", c: "jerseys", img: "" }, { t: "Football home kit", c: "jerseys", img: "" }, { t: "Football home kit", c: "jerseys", img: "" },
  { t: "Football home kit", c: "hoodies", img: "" }, { t: "Football home kit", c: "sweatshirts", img: "" }, { t: "Football home kit", c: "jackets", img: "" },
  { t: "Football home kit", c: "jerseys", img: "" }, { t: "Football home kit", c: "hoodies", img: "" }, { t: "Football home kit", c: "jackets", img: "" }
];
let shown = [], cur = 0;
function renderGallery(filter = "all") {
  shown = designs.filter(d => filter === "all" || d.c === filter);
  document.getElementById("gallery-grid").innerHTML = shown.map((d, i) =>
    `<div class="col-6 col-md-4"><button class="mock ${i % 2 ? "alt" : ""}" data-i="${i}" aria-label="Open ${d.t}">${d.img ? `<img src="${d.img}" alt="${d.t}">` : "[Mock-up]"}</button><div class="cap">${d.t}</div></div>`).join("");
}
function openModal(i) {
  cur = (i + shown.length) % shown.length; const d = shown[cur];
  document.getElementById("modal-title").textContent = d.t;
  document.getElementById("modal-img").innerHTML = d.img ? `<img src="${d.img}" class="img-fluid" alt="${d.t}">` : `<div class="mock alt" style="cursor:default">[Mock-up]</div>`;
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
