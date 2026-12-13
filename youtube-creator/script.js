// Apna business email yahan likhiye
const BUSINESS_EMAIL = "business@example.com";

// Mobile menu
const menuBtn = document.querySelector(".menu-btn");
const nav = document.querySelector(".nav nav");
menuBtn.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", open);
});
nav.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => nav.classList.remove("open")));

// Counting animation for stats (125000 -> 125K)
function short(n) {
  if (n >= 1e6) return (n / 1e6).toFixed(1).replace(/\.0$/, "") + "M";
  if (n >= 1e3) return Math.round(n / 1e3) + "K";
  return String(n);
}
document.querySelectorAll("[data-count]").forEach((el) => {
  const target = Number(el.dataset.count);
  const start = Date.now();
  const timer = setInterval(() => {
    const p = Math.min((Date.now() - start) / 1200, 1);
    el.textContent = short(Math.floor(target * p));
    if (p >= 1) clearInterval(timer);
  }, 30);
});

// Use the real YouTube thumbnail when a video ID is set
document.querySelectorAll(".video").forEach((v) => {
  const id = v.dataset.id;
  if (id) v.querySelector(".thumb").style.backgroundImage = `url(https://i.ytimg.com/vi/${id}/hqdefault.jpg)`;
});

// Video player popup
const modal = document.getElementById("player");
const frame = modal.querySelector(".frame");
document.querySelectorAll(".video").forEach((v) =>
  v.addEventListener("click", () => {
    const id = v.dataset.id;
    frame.innerHTML = id
      ? `<iframe src="https://www.youtube-nocookie.com/embed/${id}?autoplay=1" allow="autoplay; encrypted-media" allowfullscreen title="YouTube video"></iframe>`
      : "<p>Is video ke liye index.html me <code>data-id</code> me YouTube video ID daaliye.</p>";
    modal.hidden = false;
  })
);
function closeModal() { modal.hidden = true; frame.innerHTML = ""; }
modal.querySelector(".close").addEventListener("click", closeModal);
modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeModal(); });

// Collab form -> email
document.getElementById("collab-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const d = new FormData(e.target);
  const subject = encodeURIComponent(`Collaboration: ${d.get("brand")}`);
  const body = encodeURIComponent(`${d.get("message")}\n\nContact: ${d.get("email")}`);
  window.location.href = `mailto:${BUSINESS_EMAIL}?subject=${subject}&body=${body}`;
});

document.getElementById("year").textContent = new Date().getFullYear();
