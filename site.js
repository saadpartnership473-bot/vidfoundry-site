// ===== EDIT THESE (Saad) =====
const WHATSAPP = "923032771804";  // digits only, country code first (03032771804)
const EMAIL = "";               // e.g. "hello@vidfoundry.com"
// =============================

const waUrl = msg => WHATSAPP
  ? `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`
  : "#contact";

document.querySelectorAll("[data-wa]").forEach(a => {
  a.href = waUrl(a.dataset.wa);
  if (WHATSAPP) { a.target = "_blank"; a.rel = "noopener"; }
});
document.querySelectorAll("[data-email]").forEach(a => {
  if (EMAIL) { a.href = "mailto:" + EMAIL; a.textContent = EMAIL; } else a.closest("li,p,span")?.remove();
});
document.querySelectorAll("[data-wa-text]").forEach(el => {
  el.textContent = WHATSAPP ? "+92 303 2771804" : "";
});

// mobile menu
const menu = document.querySelector(".menu"), links = document.querySelector(".links");
menu?.addEventListener("click", () => links.classList.toggle("open"));
links?.querySelectorAll("a").forEach(a => a.addEventListener("click", () => links.classList.remove("open")));

// founder photo fallback to initials
document.querySelectorAll("img.avatar").forEach(img => img.addEventListener("error", () => {
  const d = document.createElement("div"); d.className = "avatar"; d.textContent = "S"; img.replaceWith(d);
}));

// scroll reveal
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .12 });
document.querySelectorAll(".reveal").forEach(el => io.observe(el));

// countdown: <div class="count" data-until="2026-12-31T20:00:00+05:00">
document.querySelectorAll("[data-until]").forEach(box => {
  const end = new Date(box.dataset.until).getTime();
  const tick = () => {
    let s = Math.max(0, Math.floor((end - Date.now()) / 1000));
    const v = [Math.floor(s / 86400), Math.floor(s % 86400 / 3600), Math.floor(s % 3600 / 60), s % 60];
    box.querySelectorAll("b").forEach((b, i) => b.textContent = String(v[i]).padStart(2, "0"));
  };
  tick(); setInterval(tick, 1000);
});

// lucky draw form -> WhatsApp message (no backend yet)
document.querySelector("#draw-form")?.addEventListener("submit", e => {
  e.preventDefault();
  const f = new FormData(e.target);
  const name = f.get("name").trim(), email = f.get("email").trim(), ch = f.get("channel").trim();
  if (!name || !email) return;
  const msg = `Hi Saad, I want to join the Royal VidFoundry lucky draw.\nName: ${name}\nEmail: ${email}\nChannel: ${ch || "-"}`;
  const out = document.querySelector("#draw-done");
  if (WHATSAPP) window.open(waUrl(msg), "_blank", "noopener");
  out.hidden = false;
  out.textContent = WHATSAPP ? "WhatsApp opened, press Send to confirm your entry." : "Entries open as soon as our WhatsApp line is live. Check back soon!";
});

document.querySelectorAll("[data-year]").forEach(el => el.textContent = new Date().getFullYear());

// line icons: <div class="ic" data-i="voice"></div>
const ICONS = {
  script:'<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/>',
  voice:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
  film:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 4v16M17 4v16M3 9h4M3 15h4M17 9h4M17 15h4"/>',
  captions:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M7 15h4M13 15h4M7 11h10"/>',
  edit:'<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M14 6l4 4"/>',
  queue:'<path d="M4 6h16M4 12h16M4 18h10"/>',
  seo:'<circle cx="11" cy="11" r="6"/><path d="M20 20l-4.5-4.5"/>',
  zero:'<circle cx="12" cy="12" r="9"/><path d="M9 15l6-6"/>',
  retry:'<path d="M20 12a8 8 0 1 1-2.3-5.7L20 8"/><path d="M20 3v5h-5"/>',
  globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
  library:'<path d="M4 4h4v16H4zM10 4h4v16h-4zM16 5l3.5-.8 2.3 15.6-3.5.8z"/>',
  layout:'<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 10h18M10 10v11"/>',
  chat:'<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/>',
  wrench:'<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.5-.5-.5-2.5z"/>',
  star:'<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>'
};
document.querySelectorAll("[data-i]").forEach(el => el.innerHTML = `<svg viewBox="0 0 24 24">${ICONS[el.dataset.i] || ""}</svg>`);

// live build demo
const demo = document.querySelector(".demo");
if (demo) {
  const steps = [...demo.querySelectorAll(".ds")], typed = demo.querySelector(".typed"),
    lines = [...demo.querySelectorAll(".sline")], wave = demo.querySelector(".wave"),
    clips = [...demo.querySelectorAll(".clip")], bar = demo.querySelector(".bar i"),
    pct = demo.querySelector(".pct"), ready = demo.querySelector(".ready"), title = demo.dataset.title;
  for (let i = 0; i < 40; i++) wave.appendChild(document.createElement("span"));
  const bars = [...wave.children], wait = ms => new Promise(r => setTimeout(r, ms));
  const mark = n => steps.forEach((s, i) => { s.classList.toggle("ok", i < n); s.classList.toggle("on", i === n); });
  let running = false;
  async function run() {
    if (running) return; running = true;
    while (true) {
      typed.textContent = ""; lines.forEach(l => l.classList.remove("in")); clips.forEach(c => c.classList.remove("in"));
      bars.forEach(b => b.style.height = "4px"); bar.style.width = "0"; pct.textContent = "0%"; ready.classList.remove("in");
      mark(0);
      for (const ch of title) { typed.textContent += ch; await wait(45); }
      await wait(400); mark(1);
      for (const l of lines) { l.classList.add("in"); await wait(650); }
      mark(2);
      for (let t = 0; t < 14; t++) { bars.forEach(b => b.style.height = (4 + Math.random() * 28) + "px"); await wait(140); }
      mark(3);
      for (const c of clips) { c.classList.add("in"); await wait(380); }
      mark(4);
      for (let p = 0; p <= 100; p += 4) { bar.style.width = p + "%"; pct.textContent = p + "%"; await wait(70); }
      mark(5); ready.classList.add("in");
      await wait(3500);
    }
  }
  new IntersectionObserver(es => es[0].isIntersecting && run(), { threshold: .3 }).observe(demo);
}
