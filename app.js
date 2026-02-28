// ===== helpers =====
const $ = (q, p=document) => p.querySelector(q);
const $$ = (q, p=document) => [...p.querySelectorAll(q)];

const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// ===== scroll progress =====
const progress = $("#progress");
function updateProgress(){
  const h = document.documentElement;
  const sc = h.scrollTop || document.body.scrollTop;
  const max = (h.scrollHeight - h.clientHeight) || 1;
  progress.style.width = `${(sc / max) * 100}%`;
}
window.addEventListener("scroll", updateProgress, {passive:true});
updateProgress();

// ===== mobile menu =====
const burger = $("#burger");
const mobile = $("#mobile");
burger?.addEventListener("click", () => mobile.classList.toggle("show"));
$("#mStart")?.addEventListener("click", () => {
  mobile.classList.remove("show");
  document.querySelector("#pricing")?.scrollIntoView({behavior:"smooth"});
});

// ===== smooth scroll buttons =====
$("#scrollToPricing")?.addEventListener("click", () => $("#pricing")?.scrollIntoView({behavior:"smooth"}));
$("#scrollToShowcase")?.addEventListener("click", () => $("#showcase")?.scrollIntoView({behavior:"smooth"}));

// ===== typing effect =====
const typingEl = $("#typing");
const lines = [
  "1 sahifada premium mahsulot taassuroti.",
  "Glass UI + Gradient + Motion animatsiyalar.",
  "Kutubxonasiz. Tez. Zamonaviy. Ta’sirli."
];
let li = 0, ci = 0, deleting = false;

function typeLoop(){
  if (!typingEl) return;

  const text = lines[li];
  if (!deleting){
    ci++;
    typingEl.textContent = text.slice(0, ci);
    if (ci >= text.length){
      deleting = true;
      setTimeout(typeLoop, 900);
      return;
    }
  } else {
    ci--;
    typingEl.textContent = text.slice(0, ci);
    if (ci <= 0){
      deleting = false;
      li = (li + 1) % lines.length;
    }
  }
  const speed = deleting ? 22 : 28;
  setTimeout(typeLoop, speed);
}
if (!prefersReduced) typeLoop();
else if (typingEl) typingEl.textContent = lines[0];

// ===== reveal on scroll =====
const io = new IntersectionObserver((entries)=>{
  entries.forEach(e=>{
    if (e.isIntersecting) e.target.classList.add("show");
  });
},{threshold: .12});

$$(".reveal").forEach(el=> io.observe(el));

// ===== counters =====
const counters = $$(".num[data-count]");
const counterIO = new IntersectionObserver((entries)=>{
  entries.forEach(e=>{
    if (!e.isIntersecting) return;
    const el = e.target;
    const target = Number(el.dataset.count || 0);
    let n = 0;
    const step = Math.max(1, Math.round(target / 70));
    const t = setInterval(()=>{
      n += step;
      if (n >= target){
        el.textContent = String(target);
        clearInterval(t);
      } else el.textContent = String(n);
    }, 18);
    counterIO.unobserve(el);
  });
},{threshold:.6});
counters.forEach(el=> counterIO.observe(el));

// ===== spotlight (mouse move) =====
const spot = $("#spot");
spot?.addEventListener("mousemove", (e)=>{
  const r = spot.getBoundingClientRect();
  const x = ((e.clientX - r.left) / r.width) * 100;
  const y = ((e.clientY - r.top) / r.height) * 100;
  spot.style.setProperty("--sx", `${x}%`);
  spot.style.setProperty("--sy", `${y}%`);
});

// ===== glow cards mouse position =====
$$(".glow").forEach(card=>{
  card.addEventListener("mousemove", (e)=>{
    const r = card.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width) * 100;
    const y = ((e.clientY - r.top) / r.height) * 100;
    card.style.setProperty("--mx", `${x}%`);
    card.style.setProperty("--my", `${y}%`);
  });
});

// ===== tilt (hero frame) =====
const tilt = $("#tilt");
if (tilt && !prefersReduced){
  tilt.addEventListener("mousemove", (e)=>{
    const r = tilt.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    const rx = (py - 0.5) * -10;
    const ry = (px - 0.5) * 12;
    tilt.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg)`;
  });
  tilt.addEventListener("mouseleave", ()=>{
    tilt.style.transform = `rotateX(0deg) rotateY(0deg)`;
  });
}

// ===== modal =====
const modal = $("#modal");
const openers = ["#openModal", "#openModal2"].map(id=> $(id)).filter(Boolean);
openers.forEach(btn => btn.addEventListener("click", ()=> modal?.classList.add("show")));

$("#closeModal")?.addEventListener("click", ()=> modal?.classList.remove("show"));
$("#closeModal2")?.addEventListener("click", ()=> modal?.classList.remove("show"));

window.addEventListener("keydown", (e)=>{
  if (e.key === "Escape") modal?.classList.remove("show");
});

// little pulse action
$("#pulse")?.addEventListener("click", ()=>{
  const card = $(".modal-card");
  if (!card) return;
  card.animate([
    { transform: "scale(1)" },
    { transform: "scale(1.03)" },
    { transform: "scale(1)" },
  ], { duration: 520, easing: "cubic-bezier(.2,.8,.2,1)" });
});