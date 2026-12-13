// Footer year (works on every page)
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

// Search + category filter (only on the home page)
const posts = document.querySelectorAll(".post");
const search = document.getElementById("search");
let category = "all";

function applyFilters() {
  const q = (search?.value || "").trim().toLowerCase();
  let shown = 0;
  posts.forEach((p) => {
    const matchCat = category === "all" || p.dataset.cat === category;
    const matchText = p.textContent.toLowerCase().includes(q);
    p.hidden = !(matchCat && matchText);
    if (!p.hidden) shown++;
  });
  const empty = document.getElementById("empty");
  if (empty) empty.hidden = shown > 0;
}

if (search) search.addEventListener("input", applyFilters);
document.querySelectorAll(".chip").forEach((chip) =>
  chip.addEventListener("click", () => {
    document.querySelectorAll(".chip").forEach((c) => c.classList.remove("active"));
    chip.classList.add("active");
    category = chip.dataset.filter;
    applyFilters();
  })
);

// Newsletter demo (real list ke liye Buttondown / Mailchimp ka form lagayein)
const sub = document.getElementById("subscribe");
if (sub) sub.addEventListener("submit", (e) => {
  e.preventDefault();
  sub.hidden = true;
  document.getElementById("thanks").hidden = false;
});
